import type { Metadata } from "next";
import { examAppMetadata } from "@/lib/examSeo";

export const metadata: Metadata = examAppMetadata("faafoi");

export default function FaafoiLayout({ children }: { children: React.ReactNode }) {
  return <div data-theme="faafoi" className="flex-1 flex flex-col">{children}</div>;
}
