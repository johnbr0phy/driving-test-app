import type { Metadata } from "next";
import { examAppMetadata } from "@/lib/examSeo";

export const metadata: Metadata = examAppMetadata("cia1");

export default function Cia1Layout({ children }: { children: React.ReactNode }) {
  return <div data-theme="cia1" className="flex-1 flex flex-col">{children}</div>;
}
