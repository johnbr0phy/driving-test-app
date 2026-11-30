import type { Metadata } from "next";
import { examAppMetadata } from "@/lib/examSeo";

export const metadata: Metadata = examAppMetadata("nzsitesafe");

export default function NzsitesafeLayout({ children }: { children: React.ReactNode }) {
  return <div data-theme="nzsitesafe" className="flex-1 flex flex-col">{children}</div>;
}
