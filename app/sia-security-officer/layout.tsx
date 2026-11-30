import type { Metadata } from "next";
import { examAppMetadata } from "@/lib/examSeo";

export const metadata: Metadata = examAppMetadata("uksiaguard");

export default function UksiaguardLayout({ children }: { children: React.ReactNode }) {
  return <div data-theme="uksiaguard" className="flex-1 flex flex-col">{children}</div>;
}
