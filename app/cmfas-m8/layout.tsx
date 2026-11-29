import type { Metadata } from "next";
import { examAppMetadata } from "@/lib/examSeo";

export const metadata: Metadata = examAppMetadata("sgm8");

export default function CmfasM8Layout({ children }: { children: React.ReactNode }) {
  return <div data-theme="sgm8" className="flex-1 flex flex-col">{children}</div>;
}
