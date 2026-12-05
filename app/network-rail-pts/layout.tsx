import type { Metadata } from "next";
import { examAppMetadata } from "@/lib/examSeo";

export const metadata: Metadata = examAppMetadata("ukpts");

export default function UkptsLayout({ children }: { children: React.ReactNode }) {
  return <div data-theme="ukpts" className="flex-1 flex flex-col">{children}</div>;
}
