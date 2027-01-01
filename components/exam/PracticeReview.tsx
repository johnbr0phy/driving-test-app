import Link from "next/link";
import type { TestLanguage } from "@/i18n";
import { REVIEW_PILL, REVIEWS_PATH } from "@/components/reviewPill";

const copy: Record<TestLanguage, [string, string]> = {
  en: ["Reviewed for 2027", "Updated for 2027"],
  es: ["Revisado para 2027", "Actualizado para 2027"],
  fr: ["Vérifié pour 2027", "Mis à jour pour 2027"],
  vi: ["Đã kiểm tra cho năm 2027", "Đã cập nhật cho năm 2027"],
  ko: ["2027년 대비 검토 완료", "2027년 대비 업데이트 완료"],
  zh: ["已按2027年要求审核", "已按2027年要求更新"],
  de: ["Für 2027 geprüft", "Für 2027 aktualisiert"],
  it: ["Verificato per il 2027", "Aggiornato per il 2027"],
  pl: ["Sprawdzono na 2027 rok", "Zaktualizowano na 2027 rok"],
  nl: ["Gecontroleerd voor 2027", "Bijgewerkt voor 2027"],
  pt: ["Revisto para 2027", "Atualizado para 2027"],
  sv: ["Granskat inför 2027", "Uppdaterat inför 2027"],
  da: ["Gennemgået for 2027", "Opdateret til 2027"],
  ja: ["2027年向けに確認済み", "2027年向けに更新済み"],
  nb: ["Gjennomgått for 2027", "Oppdatert for 2027"],
  fi: ["Tarkistettu vuodelle 2027", "Päivitetty vuodelle 2027"],
  hu: ["2027-re ellenőrizve", "2027-re frissítve"],
  ro: ["Verificat pentru 2027", "Actualizat pentru 2027"],
  el: ["Ελέγχθηκε για το 2027", "Ενημερώθηκε για το 2027"],
  ru: ["Проверено на 2027 год", "Обновлено на 2027 год"],
  ar: ["تم التحقق لعام 2027", "تم التحديث لعام 2027"],
  bn: ["২০২৭ সালের জন্য যাচাই করা হয়েছে", "২০২৭ সালের জন্য হালনাগাদ করা হয়েছে"],
};

const labels: Record<string, string> = JSON.parse(process.env.PRACTICE_REVIEWS_2027 ?? "{}");

export function PracticeReview({ examId, lang = "en" }: { examId?: string; lang?: TestLanguage }) {
  const status = labels[examId + ":" + lang];
  if (status !== "reviewed" && status !== "updated") return null;
  return (
    <p lang={lang} className="col-span-full mb-3">
      <Link href={REVIEWS_PATH} prefetch={false} className={REVIEW_PILL}>
        <span aria-hidden="true">✓ </span>{copy[lang][status === "updated" ? 1 : 0]}<span aria-hidden="true"> ›</span>
      </Link>
    </p>
  );
}
