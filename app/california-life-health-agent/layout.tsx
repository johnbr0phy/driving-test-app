import type { Metadata } from "next";
import { examAppMetadata } from "@/lib/examSeo";

export const metadata: Metadata = examAppMetadata("califeah");

export default function CalifeahLayout({ children }: { children: React.ReactNode }) {
  return <div data-theme="califeah" className="flex-1 flex flex-col">{children}</div>;
}
