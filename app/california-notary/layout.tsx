import type { Metadata } from "next";
import { examAppMetadata } from "@/lib/examSeo";

export const metadata: Metadata = examAppMetadata("canotary");

export default function CanotaryLayout({ children }: { children: React.ReactNode }) {
  return <div data-theme="canotary" className="flex-1 flex flex-col">{children}</div>;
}
