import type { Metadata } from "next";
import { examAppMetadata } from "@/lib/examSeo";

export const metadata: Metadata = examAppMetadata("desbf");

export default function DesbfLayout({ children }: { children: React.ReactNode }) {
  return <div data-theme="desbf" className="flex-1 flex flex-col">{children}</div>;
}
