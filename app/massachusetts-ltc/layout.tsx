import type { Metadata } from "next";
import { examAppMetadata } from "@/lib/examSeo";

export const metadata: Metadata = examAppMetadata("maltc");

export default function MaltcLayout({ children }: { children: React.ReactNode }) {
  return <div data-theme="maltc" className="flex-1 flex flex-col">{children}</div>;
}
