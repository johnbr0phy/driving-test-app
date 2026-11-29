import type { Metadata } from "next";
import { examAppMetadata } from "@/lib/examSeo";

export const metadata: Metadata = examAppMetadata("sgpgi");

export default function SingaporePgiLayout({ children }: { children: React.ReactNode }) {
  return <div data-theme="sgpgi" className="flex-1 flex flex-col">{children}</div>;
}
