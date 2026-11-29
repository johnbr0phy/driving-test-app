import type { Metadata } from "next";
import { examAppMetadata } from "@/lib/examSeo";

export const metadata: Metadata = examAppMetadata("fdnys12");

export default function FdnyS12Layout({ children }: { children: React.ReactNode }) {
  return <div data-theme="fdnys12" className="flex-1 flex flex-col">{children}</div>;
}
