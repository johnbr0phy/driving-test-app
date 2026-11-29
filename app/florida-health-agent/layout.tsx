import type { Metadata } from "next";
import { examAppMetadata } from "@/lib/examSeo";

export const metadata: Metadata = examAppMetadata("flhealth");

export default function FloridaHealthAgentLayout({ children }: { children: React.ReactNode }) {
  return <div data-theme="flhealth" className="flex-1 flex flex-col">{children}</div>;
}
