import { ExamV2Config } from "@/lib/v2/types";
import { DashboardPurchaseProvider } from "./DashboardPurchase";
import { V2Sync } from "./V2Sync";
import { V2UiProvider } from "@/lib/v2/ui";
import { v2Translations } from "@/lib/v2/languages";
import { V2Language } from "./V2Language";
import type { TestLanguage } from "@/i18n";
import { v2ThemeStyle } from "@/lib/v2/darkTheme";
import "./v2.css";

/** The server layout passes only serializable fields from the exam. */
export function V2Shell({ examId, theme, language, children }: { examId: string; theme: ExamV2Config["theme"]; language?: TestLanguage; children: React.ReactNode }) {
  const content = <DashboardPurchaseProvider>{children}</DashboardPurchaseProvider>;
  return (
    <div className="v2-shell flex flex-1 flex-col bg-gray-50 dark:bg-gray-950" style={v2ThemeStyle(theme)}>
      <V2Sync />
      {v2Translations(examId).length > 0
        ? <V2Language examId={examId}>{content}</V2Language>
        : <V2UiProvider language={language}>{content}</V2UiProvider>}
    </div>
  );
}
