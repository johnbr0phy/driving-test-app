import type { Metadata } from "next";
import { examAppMetadata } from "@/lib/examSeo";

export const metadata: Metadata = examAppMetadata("defisch");

export default function DefischLayout({ children }: { children: React.ReactNode }) {
  return <div data-theme="defisch" className="flex-1 flex flex-col">{children}</div>;
}
