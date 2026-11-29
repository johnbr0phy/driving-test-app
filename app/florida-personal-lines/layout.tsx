import type { Metadata } from "next";
import { examAppMetadata } from "@/lib/examSeo";

export const metadata: Metadata = examAppMetadata("flpersonal");

export default function FloridaPersonalLinesLayout({ children }: { children: React.ReactNode }) {
  return <div data-theme="flpersonal" className="flex-1 flex flex-col">{children}</div>;
}
