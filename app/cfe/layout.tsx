import type { Metadata } from "next";
import { examAppMetadata } from "@/lib/examSeo";

export const metadata: Metadata = examAppMetadata("cfe");

export default function CfeLayout({ children }: { children: React.ReactNode }) {
  return <div data-theme="cfe" className="flex-1 flex flex-col">{children}</div>;
}
