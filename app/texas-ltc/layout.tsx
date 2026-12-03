import type { Metadata } from "next";
import { examAppMetadata } from "@/lib/examSeo";

export const metadata: Metadata = examAppMetadata("txltc");

export default function TxltcLayout({ children }: { children: React.ReactNode }) {
  return <div data-theme="txltc" className="flex-1 flex flex-col">{children}</div>;
}
