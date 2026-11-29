import type { Metadata } from "next";
import { examAppMetadata } from "@/lib/examSeo";

export const metadata: Metadata = examAppMetadata("sgcomgi");

export default function SingaporeComgiLayout({ children }: { children: React.ReactNode }) {
  return <div data-theme="sgcomgi" className="flex-1 flex flex-col">{children}</div>;
}
