import type { Metadata } from "next";
import { examAppMetadata } from "@/lib/examSeo";

export const metadata: Metadata = examAppMetadata("armedguard");

export default function ArmedguardLayout({ children }: { children: React.ReactNode }) {
  return <div data-theme="armedguard" className="flex-1 flex flex-col">{children}</div>;
}
