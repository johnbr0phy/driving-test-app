import type { Metadata } from "next";
import { examAppMetadata } from "@/lib/examSeo";

export const metadata: Metadata = examAppMetadata("nyctlc");

export default function NycTlcLayout({ children }: { children: React.ReactNode }) {
  return <div data-theme="nyctlc" className="flex-1 flex flex-col">{children}</div>;
}
