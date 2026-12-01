import type { Metadata } from "next";
import { examAppMetadata } from "@/lib/examSeo";

export const metadata: Metadata = examAppMetadata("rncob");

export default function RncobLayout({ children }: { children: React.ReactNode }) {
  return <div data-theme="rncob" className="flex-1 flex flex-col">{children}</div>;
}
