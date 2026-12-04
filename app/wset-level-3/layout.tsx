import type { Metadata } from "next";
import { examAppMetadata } from "@/lib/examSeo";

export const metadata: Metadata = examAppMetadata("wset3");

export default function Wset3Layout({ children }: { children: React.ReactNode }) {
  return <div data-theme="wset3" className="flex-1 flex flex-col">{children}</div>;
}
