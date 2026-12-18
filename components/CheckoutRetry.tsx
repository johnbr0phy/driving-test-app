"use client";

import { type ReactNode, useEffect, useRef, useState } from "react";
import { usePathname, useSearchParams } from "next/navigation";
import { PromptCard, promptPrimary } from "@/components/dashboard/PromptCard";
import { Button } from "@/components/ui/button";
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
  en: "Resume checkout", es: "Retomar el pago", vi: "Tiếp tục thanh toán", ko: "결제 계속하기", zh: "继续结账", ja: "購入手続きを再開",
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

function RetryCard({ retry, dismiss, dashboard }: { retry: Retry; dismiss: () => void; dashboard: boolean }) {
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
    <aside aria-label={RESUME[language]} className={dashboard ? "mb-4" : "mx-auto mt-3 w-full max-w-2xl px-4"}>
      <PromptCard
        dataTheme={retry.options.originExamId}
        title={`${retry.name} · Premium`}
        details={
          <p className="mt-1 text-xs sm:text-sm text-gray-600 dark:text-gray-300">
            {price} · {t("paywall.oneTimePayment")}
          </p>
        }
      >
        <Button
          type="button"
          disabled={busy}
          onClick={() => { measure(retry.options, "dismiss"); dismiss(); }}
          className="h-auto min-h-9 whitespace-normal border border-gray-300 bg-white px-2 text-black hover:bg-gray-100 dark:border-gray-700 dark:bg-gray-900 dark:text-white dark:hover:bg-gray-800"
        >
          {t("stats.keepPracticing")}
        </Button>
        <Button
          type="button"
          disabled={busy}
          onClick={async () => {
            setBusy(true);
            measure(retry.options, "resume");
            try { await startCheckout(retry.options); } finally { setBusy(false); }
          }}
          className={`h-auto min-h-9 whitespace-normal px-2 ${promptPrimary}`}
        >
          {RESUME[language]}
        </Button>
      </PromptCard>
    </aside>
  );
}

// Dashboards own their prompt inside the page. Only one component may
// consume the tab's single-use checkout record.
export function NonDashboardCheckoutRetry() {
  const path = usePathname();
  return path.endsWith("/dashboard") ? null : <CheckoutRetry />;
}

// Only a matching cancellation can offer a retry. Stripe success, wallets,
// gift returns and manually entering a cancellation URL never start a payment.
export function CheckoutRetry({ dashboardExamId, children }: { dashboardExamId?: string; children?: ReactNode }) {
  const path = usePathname();
  const params = useSearchParams();
  const { user, ready } = useAccountNavigation();
  const { isPremium } = useIsPremium();
  const memberships = useClassMemberships();
  const [retry, setRetry] = useState<Retry | null>(null);
  const [dismissed, setDismissed] = useState(false);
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
      setDismissed(false);
      setRetry({ options: { ...options, originExamId: course.id }, uid, name: course.name });
    }
    // Removing this client-only flag needs no new page request. Keep the
    // dashboard mounted, including its current progress and this retry.
    window.history.replaceState(null, "", destination + window.location.hash);
  }, [path, params, ready, isPremium, uid]);

  // Reserve the slot during validation and price loading. After "Keep
  // practicing", leave it empty for the rest of this visit.
  if (!ready || dismissed || (params.has("session_id") && params.get("success") === "true")) return null;
  if (retry && !isPremium && uid === retry.uid && retry.options.returnPath?.split("?")[0] === path) {
    const course = upgradeCourse(path);
    if (course && !inClassFor(memberships, course.id, course.familyId)) {
      return <RetryCard retry={retry} dashboard={!!dashboardExamId} dismiss={() => setDismissed(true)} />;
    }
  }
  if (uid || params.get("canceled") === "true" || inClassFor(memberships, dashboardExamId)) return null;
  return children;
}
