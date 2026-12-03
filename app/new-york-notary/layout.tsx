import type { Metadata } from "next";
import { examAppMetadata } from "@/lib/examSeo";

export const metadata: Metadata = examAppMetadata("nynotary");

export default function NynotaryLayout({ children }: { children: React.ReactNode }) {
  return <div data-theme="nynotary" className="flex-1 flex flex-col">{children}</div>;
}
