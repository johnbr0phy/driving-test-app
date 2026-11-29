import type { Stripe, StripeCheckoutExpressCheckoutElement } from "@stripe/stripe-js";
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

interface WalletView {
  load: () => Promise<Stripe | null>;
  prepare: () => Promise<ApplePayCheckout>;
  disabled: () => boolean;
  show: (total: string | null) => void;
  error: (message: string) => void;
  busy: (busy: boolean) => void;
  complete: (returnUrl: string) => void;
}

/** The Stripe-owned iframe renders the button and presents the system wallet. */
export function mountPaywallApplePay(container: HTMLElement, view: WalletView): () => void {
  let active = true;
  let confirming = false;
  let completed = false;
  let started = false;
  let element: StripeCheckoutExpressCheckoutElement | undefined;

  async function mount() {
    const stripe = await view.load();
    if (!stripe || !active) return;
    const payment = await view.prepare();
    if (!active || !payment.isCurrentBuyer()) return;
    const checkout = stripe.initCheckout({
      clientSecret: payment.clientSecret,
      elementsOptions: { loader: "never" },
    });
    const loaded = await checkout.loadActions();
    if (!active || loaded.type !== "success") return;
    const { actions } = loaded;
    const session = actions.getSession();
    if (session.id !== payment.sessionId || session.status.type !== "open") return;
    element = checkout.createExpressCheckoutElement({
      buttonHeight: 48,
      buttonTheme: { applePay: "black" },
      buttonType: { applePay: "plain" },
      layout: { maxColumns: 1, maxRows: 1 },
      paymentMethodOrder: ["apple_pay"],
      paymentMethods: {
        applePay: "auto", googlePay: "never", link: "never",
        paypal: "never", amazonPay: "never", klarna: "never",
      },
    });
    element.on("ready", ({ availablePaymentMethods }) => {
      if (active) view.show(availablePaymentMethods?.applePay ? actions.getSession().total.total.amount : null);
    });
    element.on("loaderror", () => { if (active) view.show(null); });

    // Checkout-bound Elements first expose customer intent on cancel or confirm.
    // Session preparation and a ready button never count as a checkout start.
    function noteStart() {
      if (started) return;
      started = true;
      payment.onClick();
    }
    element.on("cancel", () => {
      if (active && !confirming && !completed && payment.isCurrentBuyer()) noteStart();
    });
    element.on("confirm", async event => {
      if (confirming || completed) return;
      if (!active || view.disabled() || !payment.isCurrentBuyer()) {
        event.paymentFailed({ reason: "fail" });
        if (active) view.show(null);
        return;
      }
      confirming = true;
      view.busy(true);
      try {
        noteStart();
        const email = event.billingDetails?.email?.trim() || actions.getSession().email;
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
    element.mount(container);
  }

  // Failure to initialise Apple Pay leaves the existing checkout available.
  void mount().catch(() => { if (active) view.show(null); });
  return () => {
    active = false;
    element?.destroy();
    if (confirming || completed) view.busy(false);
  };
}
