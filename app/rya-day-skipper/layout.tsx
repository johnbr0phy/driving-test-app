import type { Metadata } from "next";
import { examAppMetadata } from "@/lib/examSeo";

export const metadata: Metadata = examAppMetadata("rydayskip");

export default function RydayskipLayout({ children }: { children: React.ReactNode }) {
  return <div data-theme="rydayskip" className="flex-1 flex flex-col">{children}</div>;
}
