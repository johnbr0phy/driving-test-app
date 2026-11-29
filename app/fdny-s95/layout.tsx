import type { Metadata } from "next";
import { examAppMetadata } from "@/lib/examSeo";

export const metadata: Metadata = examAppMetadata("fdnys95");

export default function FdnyS95Layout({ children }: { children: React.ReactNode }) {
  return <div data-theme="fdnys95" className="flex-1 flex flex-col">{children}</div>;
}
