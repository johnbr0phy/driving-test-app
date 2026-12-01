import type { Metadata } from "next";
import { examAppMetadata } from "@/lib/examSeo";

export const metadata: Metadata = examAppMetadata("series79");

export default function Series79Layout({ children }: { children: React.ReactNode }) {
  return <div data-theme="series79" className="flex-1 flex flex-col">{children}</div>;
}
