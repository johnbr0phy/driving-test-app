import type { Metadata } from "next";
import { examAppMetadata } from "@/lib/examSeo";

export const metadata: Metadata = examAppMetadata("hkeaqe");

export default function HkeaqeLayout({ children }: { children: React.ReactNode }) {
  return <div data-theme="hkeaqe" className="flex-1 flex flex-col">{children}</div>;
}
