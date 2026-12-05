import type { Metadata } from "next";
import { examAppMetadata } from "@/lib/examSeo";

export const metadata: Metadata = examAppMetadata("ukefaw");

export default function UkefawLayout({ children }: { children: React.ReactNode }) {
  return <div data-theme="ukefaw" className="flex-1 flex flex-col">{children}</div>;
}
