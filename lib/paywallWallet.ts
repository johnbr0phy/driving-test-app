import type {
  Appearance, Stripe, StripeCheckout, StripeCheckoutExpressCheckoutElement,
  StripeCheckoutLoadActionsResult, StripeCheckoutSession,
} from "@stripe/stripe-js";
import type { ResolvedTheme } from "@/contexts/ThemeContext";
import type { WalletCheckout, WalletMethod } from "@/lib/startCheckout";
import { isNativeApp } from "@/lib/native-app";

function googlePayEnabled() {
  return process.env.NEXT_PUBLIC_PAYWALL_GOOGLE_PAY !== "off";
}

function isAndroid() {
  return typeof navigator !== "undefined" && /\bAndroid\b/i.test(navigator.userAgent);
}

// Quick browser capability check only. Stripe decides whether a usable wallet exists.
export function canOfferWallet(): boolean {
  if (typeof window === "undefined" || !window.isSecureContext || isNativeApp()) return false;
  try {
    if (googlePayEnabled() && (isAndroid() || typeof window.PaymentRequest === "function")) return true;
    const applePay = (window as Window & {
      ApplePaySession?: { canMakePayments(): boolean };
    }).ApplePaySession;
    return applePay?.canMakePayments() === true;
  } catch {
    // Some embedded browsers expose the API but disallow payments.
    return false;
  }
}

export const WALLET_BUTTON_HEIGHT = 48;

/** Match the live layout so the probe can also measure the space to reserve. */
export function walletOptions() {
  // On Android, let Google Pay offer card setup. Stripe still checks browser support.
  const googlePay = !googlePayEnabled() ? "never" : isAndroid() ? "always" : "auto";
  return {
    buttonHeight: WALLET_BUTTON_HEIGHT,
    buttonTheme: undefined, // Inherit the Checkout appearance.
    // Stripe rejects "never" with a row limit, and its frame then never becomes ready.
    layout: { maxColumns: 1, maxRows: 0, overflow: "never" } as const,
    buttonType: { applePay: "plain", googlePay: "plain" } as const,
    paymentMethodOrder: ["apple_pay", "google_pay"],
    paymentMethods: {
      applePay: "auto", googlePay,
      link: "never", paypal: "never", amazonPay: "never", klarna: "never",
    } as const,
  };
}

export function availableWallets(methods?: { applePay?: boolean; googlePay?: boolean } | null): WalletMethod[] {
  const wallets: WalletMethod[] = [];
  if (methods?.applePay) wallets.push("apple_pay");
  if (googlePayEnabled() && methods?.googlePay) wallets.push("google_pay");
  return wallets;
}

// Never replace a shown price with a different wallet amount, even across tabs,
// changed offers or a late Stripe update. Hosted checkout remains available.
function matchesQuote(payment: WalletCheckout, session: StripeCheckoutSession): boolean {
  return payment.isCurrentOffer() && session.id === payment.sessionId && session.status.type === "open" &&
    !!payment.quote && session.currency.toLowerCase() === payment.quote.currency &&
    session.total.total.minorUnitsAmount === payment.quote.minorUnitsAmount;
}

interface WalletView {
  load: () => Promise<Stripe | null>;
  /** Whether Stripe would show a supported wallet here, without a Checkout Session. */
  available: (stripe: Stripe) => Promise<boolean>;
  prepare: () => Promise<WalletCheckout>;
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
export function mountPaywallWallet(container: HTMLElement, view: WalletView, theme: ResolvedTheme) {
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
    // Only prepare a session if Stripe can offer a wallet here.
    if (!(await view.available(stripe))) {
      if (active) view.show(null);
      return;
    }
    if (!active) return;
    // Stripe accepts a pending secret. Start loading the iframe while the
    // server creates this buyer's session, keeping it inert until validated.
    const prepared = view.prepare().then(payment => {
      if (!active || !payment.quote || !payment.isCurrentBuyer() || !payment.isCurrentOffer()) {
        throw new Error("Wallet offer unavailable");
      }
      return payment;
    });
    const clientSecret = prepared.then(payment => payment.clientSecret);
    // Stripe may throw during init or be destroyed before consuming the promise.
    // The original rejection is handled by mount's catch below.
    void clientSecret.catch(() => {});
    checkout = stripe.initCheckout({
      clientSecret,
      elementsOptions: { loader: "never", appearance: appearance(theme) },
    });
    let actions: Extract<StripeCheckoutLoadActionsResult, { type: "success" }>["actions"] | undefined;
    let wallets: WalletMethod[] = [];
    function showIfReady() {
      if (!active || !wallets.length || !actions) return;
      const session = actions.getSession();
      view.show(payment.isCurrentBuyer() && matchesQuote(payment, session) ? session.total.total.amount : null);
    }
    element = checkout.createExpressCheckoutElement(walletOptions());
    element.on("ready", ({ availablePaymentMethods }) => {
      wallets = availableWallets(availablePaymentMethods);
      if (wallets.length) showIfReady();
      else if (active) view.show(null);
    });
    element.on("loaderror", () => {
      wallets = [];
      if (active) view.show(null);
    });

    // Checkout-bound Elements first expose customer intent on cancel or confirm.
    // Session preparation and a ready button never count as a click; a
    // cancelled sheet is a click only, and only an approved payment starts checkout.
    function noteClick(method?: WalletMethod) {
      if (clicked) return;
      clicked = true;
      payment.onClick(method);
    }
    function noteStart(method: WalletMethod) {
      noteClick(method);
      if (started) return;
      started = true;
      payment.onConfirm(method);
    }
    element.on("cancel", () => {
      if (active && wallets.length && actions && !confirming && !completed && payment.isCurrentBuyer()) {
        // Stripe's cancel event doesn't identify which wallet was opened.
        noteClick(wallets.length === 1 ? wallets[0] : undefined);
      }
    });
    element.on("confirm", async event => {
      if (confirming || completed) return;
      const method = wallets.find(wallet => wallet === event.expressPaymentType);
      if (!active || !method || !actions || view.disabled() || !payment.isCurrentBuyer()) {
        event.paymentFailed({ reason: "fail" });
        if (active) view.show(null);
        return;
      }
      confirming = true;
      view.busy(true);
      try {
        noteClick(method);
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
        noteStart(method);
        const email = event.billingDetails?.email?.trim() || session.email;
        if (payment.isGuest && !email) {
          event.paymentFailed({ reason: "invalid_payment_data" });
          payment.onError(method);
          if (active) view.show(null);
          return;
        }
        const result = await actions.confirm({
          expressCheckoutConfirmEvent: event, redirect: "if_required",
          ...(payment.isGuest && email ? { email } : {}),
        });
        if (result.type === "error") {
          event.paymentFailed({ reason: "fail" });
          payment.onError(method);
          if (active) view.error(result.error.message);
        } else {
          completed = true;
          // Once charged, a later offer change must not interrupt this buyer's
          // return page, which verifies the session and claims guest access.
          if (payment.isCurrentBuyer()) view.complete(payment.returnUrl);
          else if (active) view.show(null);
        }
      } catch {
        event.paymentFailed({ reason: "fail" });
        payment.onError(method);
        if (active) view.show(null);
      } finally {
        confirming = false;
        if (active && !completed) view.busy(false);
      }
    });
    element.mount(container);
    const [payment, loaded] = await Promise.all([prepared, checkout.loadActions()]);
    if (!active) return;
    if (loaded.type !== "success") {
      view.show(null);
      return;
    }
    const session = loaded.actions.getSession();
    if (!matchesQuote(payment, session) || !payment.isCurrentBuyer()) {
      view.show(null);
      return;
    }
    actions = loaded.actions;
    showIfReady();
  }

  // A failed wallet setup leaves the hosted checkout available.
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
