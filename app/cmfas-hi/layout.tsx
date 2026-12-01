import type { Metadata } from "next";
import { examAppMetadata } from "@/lib/examSeo";

export const metadata: Metadata = examAppMetadata("sghi");

export default function SghiLayout({ children }: { children: React.ReactNode }) {
  return <div data-theme="sghi" className="flex-1 flex flex-col">{children}</div>;
}
