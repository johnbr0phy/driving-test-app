import type { Metadata } from "next";
import { examAppMetadata } from "@/lib/examSeo";

export const metadata: Metadata = examAppMetadata("ai200");

export default function Ai200Layout({ children }: { children: React.ReactNode }) {
  return <div data-theme="ai200" className="flex-1 flex flex-col">{children}</div>;
}
