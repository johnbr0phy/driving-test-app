import type {
  Appearance, Stripe, StripeCheckout, StripeCheckoutExpressCheckoutElement,
  StripeCheckoutLoadActionsResult, StripeCheckoutSession,
} from "@stripe/stripe-js";
import type { ResolvedTheme } from "@/contexts/ThemeContext";
import type { ApplePayCheckout } from "@/lib/startCheckout";
import { isNativeApp } from "@/lib/native-app";

export function canOfferApplePay(): boolean {
  if (typeof window === "undefined" || !window.isSecureContext || isNativeApp()) return false;
  const applePay = (window as Window & {
    ApplePaySession?: { canMakePayments(): boolean };
  }).ApplePaySession;
  try {
    return applePay?.canMakePayments() === true;
  } catch {
    // Some embedded browsers expose the API but disallow payments.
    return false;
  }
}

// Never replace a shown price with a different wallet amount, even across tabs,
// changed offers or a late Stripe update. Hosted checkout remains available.
function matchesQuote(payment: ApplePayCheckout, session: StripeCheckoutSession): boolean {
  return payment.isCurrentOffer() && session.id === payment.sessionId && session.status.type === "open" &&
    !!payment.quote && session.currency.toLowerCase() === payment.quote.currency &&
    session.total.total.minorUnitsAmount === payment.quote.minorUnitsAmount;
}

interface WalletView {
  load: () => Promise<Stripe | null>;
  /** Whether Stripe would show Apple Pay here, asked without a Checkout Session. */
  available: (stripe: Stripe) => Promise<boolean>;
  prepare: () => Promise<ApplePayCheckout>;
  /** The account's Premium as this tab knows it. */
  alreadyPremium: () => boolean;
  /** Stop a wallet payment for an account that already has Premium. */
  premium: () => void;
  disabled: () => boolean;
  show: (total: string | null) => void;
  error: (message: string) => void;
  busy: (busy: boolean) => void;
  complete: (returnUrl: string) => void;
}

function appearance(theme: ResolvedTheme): Appearance {
  // Stripe chooses its contrasting official wallet style from the background.
  return { theme: theme === "dark" ? "night" : "stripe", variables: { borderRadius: "24px" } };
}

/** The Stripe-owned iframe renders the button and presents the system wallet. */
export function mountPaywallApplePay(container: HTMLElement, view: WalletView, theme: ResolvedTheme) {
  let active = true;
  let confirming = false;
  let completed = false;
  let clicked = false;
  let started = false;
  let element: StripeCheckoutExpressCheckoutElement | undefined;
  let checkout: StripeCheckout | undefined;

  async function mount() {
    // Strict Mode can tear down its first effect before this microtask starts.
    await Promise.resolve();
    if (!active) return;
    const stripe = await view.load();
    if (!active) return;
    if (!stripe) {
      view.show(null);
      return;
    }
    // ApplePaySession.canMakePayments() is true on Apple devices with no card.
    // Ask Stripe first so those browsers never create a Checkout Session.
    if (!(await view.available(stripe))) {
      if (active) view.show(null);
      return;
    }
    if (!active) return;
    const payment = await view.prepare();
    if (!active) return;
    if (!payment.quote || !payment.isCurrentBuyer() || !payment.isCurrentOffer()) {
      view.show(null);
      return;
    }
    checkout = stripe.initCheckout({
      clientSecret: payment.clientSecret,
      elementsOptions: { loader: "never", appearance: appearance(theme) },
    });
    let actions: Extract<StripeCheckoutLoadActionsResult, { type: "success" }>["actions"] | undefined;
    let available = false;
    function showIfReady() {
      if (!active || !available || !actions) return;
      const session = actions.getSession();
      view.show(payment.isCurrentBuyer() && matchesQuote(payment, session) ? session.total.total.amount : null);
    }
    element = checkout.createExpressCheckoutElement({
      buttonHeight: 48,
      buttonTheme: undefined, // Inherit the live Checkout appearance.
      buttonType: { applePay: "plain" },
      layout: { maxColumns: 1, maxRows: 1 },
      paymentMethodOrder: ["apple_pay"],
      paymentMethods: {
        applePay: "auto", googlePay: "never", link: "never",
        paypal: "never", amazonPay: "never", klarna: "never",
      },
    });
    element.on("ready", ({ availablePaymentMethods }) => {
      available = availablePaymentMethods?.applePay === true;
      if (available) showIfReady();
      else if (active) view.show(null);
    });
    element.on("loaderror", () => {
      available = false;
      if (active) view.show(null);
    });

    // Checkout-bound Elements first expose customer intent on cancel or confirm.
    // Session preparation and a ready button never count as a click; a
    // cancelled sheet is a click only, and only an approved payment starts checkout.
    function noteClick() {
      if (clicked) return;
      clicked = true;
      payment.onClick();
    }
    function noteStart() {
      noteClick();
      if (started) return;
      started = true;
      payment.onConfirm();
    }
    element.on("cancel", () => {
      if (active && available && actions && !confirming && !completed && payment.isCurrentBuyer()) noteClick();
    });
    element.on("confirm", async event => {
      if (confirming || completed) return;
      if (!active || !available || !actions || view.disabled() || !payment.isCurrentBuyer()) {
        event.paymentFailed({ reason: "fail" });
        if (active) view.show(null);
        return;
      }
      confirming = true;
      view.busy(true);
      try {
        noteClick();
        // The session was checked when it was made. Premium bought since, in
        // another tab or on another device, must not be charged again.
        if (view.alreadyPremium() || await payment.alreadyPremium()) {
          event.paymentFailed({ reason: "fail" });
          if (active) view.premium();
          return;
        }
        const session = actions.getSession();
        if (!active || !payment.isCurrentBuyer() || !matchesQuote(payment, session)) {
          event.paymentFailed({ reason: "fail" });
          if (active) view.show(null);
          return;
        }
        noteStart();
        const email = event.billingDetails?.email?.trim() || session.email;
        if (payment.isGuest && !email) {
          event.paymentFailed({ reason: "invalid_payment_data" });
          payment.onError?.();
          if (active) view.show(null);
          return;
        }
        const result = await actions.confirm({
          expressCheckoutConfirmEvent: event, redirect: "if_required",
          ...(payment.isGuest && email ? { email } : {}),
        });
        if (result.type === "error") {
          event.paymentFailed({ reason: "fail" });
          payment.onError?.();
          if (active) view.error(result.error.message);
        } else {
          completed = true;
          // The existing return page verifies the session and claims guest access.
          if (payment.isCurrentBuyer()) view.complete(payment.returnUrl);
          else if (active) view.show(null);
        }
      } catch {
        event.paymentFailed({ reason: "fail" });
        payment.onError?.();
        if (active) view.show(null);
      } finally {
        confirming = false;
        if (active && !completed) view.busy(false);
      }
    });
    // Clover can start its iframe before the Checkout controller finishes loading.
    element.mount(container);
    const loaded = await checkout.loadActions();
    if (!active) return;
    if (loaded.type !== "success") {
      view.show(null);
      return;
    }
    const session = loaded.actions.getSession();
    if (session.id !== payment.sessionId || session.status.type !== "open" || !payment.isCurrentBuyer()) {
      view.show(null);
      return;
    }
    actions = loaded.actions;
    showIfReady();
  }

  // Failure to initialise Apple Pay leaves the existing checkout available.
  void mount().catch(() => { if (active) view.show(null); });
  return {
    setTheme(next: ResolvedTheme) {
      if (!active || theme === next) return;
      theme = next;
      checkout?.changeAppearance(appearance(theme));
    },
    destroy() {
      active = false;
      element?.destroy();
      if (confirming || completed) view.busy(false);
    },
  };
}
