import type { Metadata } from "next";
import { examAppMetadata } from "@/lib/examSeo";

export const metadata: Metadata = examAppMetadata("otr");

export default function OtrLayout({ children }: { children: React.ReactNode }) {
  return <div data-theme="otr" className="flex-1 flex flex-col">{children}</div>;
}
