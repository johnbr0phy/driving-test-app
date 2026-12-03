import type { Metadata } from "next";
import { examAppMetadata } from "@/lib/examSeo";

export const metadata: Metadata = examAppMetadata("caccw");

export default function CaccwLayout({ children }: { children: React.ReactNode }) {
  return <div data-theme="caccw" className="flex-1 flex flex-col">{children}</div>;
}
