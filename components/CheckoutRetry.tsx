"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useTranslation } from "@/contexts/LanguageContext";
import { useAccountNavigation } from "@/hooks/useAccountNavigation";
import { useClassMemberships, inClassFor } from "@/hooks/useClassMemberships";
import { useIsPremium } from "@/hooks/useIsPremium";
import { usePremiumPrice } from "@/hooks/usePremiumPrice";
import type { Language } from "@/i18n";
import { checkoutContext } from "@/lib/analytics";
import { checkoutExamId } from "@/lib/checkoutSteps";
import { takeCheckoutRetry } from "@/lib/checkoutRetry";
import { guestPaidEmail } from "@/lib/guestPaidHint";
import { isNativeApp } from "@/lib/native-app";
import { startCheckout, type CheckoutOptions } from "@/lib/startCheckout";
import { upgradeCourse } from "@/lib/upgradeCourse";

const RESUME: Record<Language, string> = {
  en: "Resume checkout", es: "Retomar el pago", vi: "Tiếp tục thanh toán", ko: "결제 계속하기", zh: "继续结账",
  de: "Zurück zur Kasse", fr: "Reprendre le paiement", it: "Riprendi il pagamento", pl: "Wróć do płatności",
  nl: "Verder met afrekenen", pt: "Continuar o pagamento", sv: "Fortsätt till kassan", da: "Fortsæt til betaling",
  nb: "Fortsett til betaling", fi: "Jatka maksamista", hu: "Fizetés folytatása", ro: "Continuă plata", el: "Συνέχεια πληρωμής",
};

function measure(opts: CheckoutOptions, action: "shown" | "resume" | "dismiss") {
  const context = checkoutContext(opts.location, opts.itemId);
  try {
    if (context) window.gtag?.("event", "checkout_retry", { ...context, action });
  } catch { /* Measurement never blocks navigation. */ }
}

type Retry = { options: CheckoutOptions; uid: string | undefined; name: string };

function RetryCard({ retry, dismiss }: { retry: Retry; dismiss: () => void }) {
  const { language, t } = useTranslation();
  const price = usePremiumPrice({ exposed: true, examId: retry.options.originExamId });
  const [busy, setBusy] = useState(false);
  const reported = useRef(false);
  useEffect(() => {
    if (!price) return;
    if (!reported.current) measure(retry.options, "shown");
    reported.current = true;
  }, [retry, price]);
  if (!price) return null;
  return (
    <aside aria-label={RESUME[language]} className="mx-auto mt-3 w-full max-w-2xl px-4">
      <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-gray-200 bg-white p-4 dark:border-gray-700 dark:bg-gray-900">
        <div>
          <p className="font-bold text-gray-900 dark:text-gray-50">{retry.name} · Premium</p>
          <p className="text-sm text-gray-600 dark:text-gray-300">{price} · {t("paywall.oneTimePayment")}</p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <button type="button" disabled={busy} onClick={async () => {
            setBusy(true);
            measure(retry.options, "resume");
            try { await startCheckout(retry.options); } finally { setBusy(false); }
          }} className="min-h-11 rounded-full bg-gray-900 px-4 text-sm font-bold text-white disabled:opacity-60 dark:bg-white dark:text-gray-900">
            {RESUME[language]}
          </button>
          <button type="button" disabled={busy} onClick={() => { measure(retry.options, "dismiss"); dismiss(); }}
            className="min-h-11 px-2 text-sm font-semibold text-gray-700 underline dark:text-gray-200">{t("stats.keepPracticing")}</button>
        </div>
      </div>
    </aside>
  );
}

// Only a matching cancellation can offer a retry. Stripe success, wallets,
// gift returns and manually entering a cancellation URL never start a payment.
export function CheckoutRetry() {
  const path = usePathname();
  const params = useSearchParams();
  const router = useRouter();
  const { user, ready } = useAccountNavigation();
  const { isPremium } = useIsPremium();
  const memberships = useClassMemberships();
  const [retry, setRetry] = useState<Retry | null>(null);
  const handled = useRef(false);
  const uid = user?.uid;

  useEffect(() => {
    if (params.get("canceled") !== "true") {
      handled.current = false;
      setRetry(previous => previous?.options.returnPath?.split("?")[0] === path && previous.uid === uid ? previous : null);
      return;
    }
    if (handled.current || !ready || !path || path === "/gift" || params.has("session_id") || params.has("success")) return;
    handled.current = true;
    const remaining = new URLSearchParams(params.toString());
    remaining.delete("canceled");
    // URLSearchParams.size is undefined on Safari before 17.
    const query = remaining.toString();
    const destination = query ? path + "?" + query : path;
    const options = takeCheckoutRetry(destination, !uid);
    const course = options && upgradeCourse(destination);
    const examId = options && checkoutExamId(options.location);
    if (options && course && (examId === course.id || examId === course.familyId) &&
        !course.free && !isNativeApp() && !isPremium && (uid || !guestPaidEmail())) {
      setRetry({ options: { ...options, originExamId: course.id }, uid, name: course.name });
    }
    router.replace(destination, { scroll: false });
  }, [path, params, router, ready, isPremium, uid]);

  if (!retry || !ready || isPremium || uid !== retry.uid || retry.options.returnPath?.split("?")[0] !== path) return null;
  const course = upgradeCourse(path);
  if (!course || inClassFor(memberships, course.id, course.familyId)) return null;
  return <RetryCard retry={retry} dismiss={() => setRetry(null)} />;
}
