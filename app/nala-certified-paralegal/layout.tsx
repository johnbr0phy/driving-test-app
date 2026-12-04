import type { Metadata } from "next";
import { examAppMetadata } from "@/lib/examSeo";

export const metadata: Metadata = examAppMetadata("nalacp");

export default function NalacpLayout({ children }: { children: React.ReactNode }) {
  return <div data-theme="nalacp" className="flex-1 flex flex-col">{children}</div>;
}
