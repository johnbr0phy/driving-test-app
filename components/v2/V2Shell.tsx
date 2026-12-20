import { ExamV2Config } from "@/lib/v2/types";
import { DashboardPurchaseProvider } from "./DashboardPurchase";
import { V2Sync } from "./V2Sync";
import { V2UiProvider } from "@/lib/v2/ui";
import type { Language } from "@/i18n";
import { v2ThemeStyle } from "@/lib/v2/darkTheme";
import "./v2.css";

/** Scopes the v2 theme tokens and styles to the exam's pages. Takes only the
 *  theme (plain strings) and the exam's language so a server layout can
 *  render it; the language sets the v2 interface strings (lib/v2/ui). */
export function V2Shell({ theme, language, children }: { theme: ExamV2Config["theme"]; language?: Language; children: React.ReactNode }) {
  return (
    <div className="v2-shell flex flex-1 flex-col bg-gray-50 dark:bg-gray-950" style={v2ThemeStyle(theme)}>
      <V2Sync />
      <V2UiProvider language={language}>
        <DashboardPurchaseProvider>{children}</DashboardPurchaseProvider>
      </V2UiProvider>
    </div>
  );
}
