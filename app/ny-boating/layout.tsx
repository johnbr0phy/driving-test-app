import type { Metadata } from "next";
import { examAppMetadata } from "@/lib/examSeo";

export const metadata: Metadata = examAppMetadata("nyboating");

export default function NyboatingLayout({ children }: { children: React.ReactNode }) {
  return <div data-theme="nyboating" className="flex-1 flex flex-col">{children}</div>;
}
