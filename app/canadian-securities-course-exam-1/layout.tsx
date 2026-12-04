import type { Metadata } from "next";
import { examAppMetadata } from "@/lib/examSeo";

export const metadata: Metadata = examAppMetadata("cacsc1");

export default function Cacsc1Layout({ children }: { children: React.ReactNode }) {
  return <div data-theme="cacsc1" className="flex-1 flex flex-col">{children}</div>;
}
