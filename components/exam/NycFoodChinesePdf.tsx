import { FileText } from "lucide-react";

// Only the free first test is translated. Keep it separate from the language
// picker, which changes the language of every test and training set.
export function NycFoodChinesePdf() {
  return (
    <a
      href="/downloads/nyc-food-protection-test-1-zh.pdf"
      hrefLang="zh-Hans"
      type="application/pdf"
      className="mt-3 inline-flex items-center gap-2 py-2 text-sm font-medium text-brand-dark underline underline-offset-4 hover:decoration-2"
    >
      <FileText className="h-4 w-4 shrink-0" aria-hidden="true" />
      <span>
        <span lang="zh-Hans">简体中文模拟考试第一套（含答案和解析）</span>
        {" · Test 1 in Simplified Chinese (PDF)"}
      </span>
    </a>
  );
}
