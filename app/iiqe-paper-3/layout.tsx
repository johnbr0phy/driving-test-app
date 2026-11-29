import type { Metadata } from "next";
import { examAppMetadata } from "@/lib/examSeo";

export const metadata: Metadata = examAppMetadata("hkiiqe3");

export default function IiqePaper3Layout({ children }: { children: React.ReactNode }) {
  return <div data-theme="hkiiqe3" className="flex-1 flex flex-col">{children}</div>;
}
