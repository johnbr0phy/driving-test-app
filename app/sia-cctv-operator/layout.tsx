import type { Metadata } from "next";
import { examAppMetadata } from "@/lib/examSeo";

export const metadata: Metadata = examAppMetadata("uksiacctv");

export default function UksiacctvLayout({ children }: { children: React.ReactNode }) {
  return <div data-theme="uksiacctv" className="flex-1 flex flex-col">{children}</div>;
}
