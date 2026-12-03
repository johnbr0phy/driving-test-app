import type { Metadata } from "next";
import { examAppMetadata } from "@/lib/examSeo";

export const metadata: Metadata = examAppMetadata("nyccw");

export default function NyccwLayout({ children }: { children: React.ReactNode }) {
  return <div data-theme="nyccw" className="flex-1 flex flex-col">{children}</div>;
}
