import type { Metadata } from "next";
import { examAppMetadata } from "@/lib/examSeo";

export const metadata: Metadata = examAppMetadata("caribo");

export default function RiboLayout({ children }: { children: React.ReactNode }) {
  return <div data-theme="caribo" className="flex-1 flex flex-col">{children}</div>;
}
