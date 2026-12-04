import type { Metadata } from "next";
import { examAppMetadata } from "@/lib/examSeo";

export const metadata: Metadata = examAppMetadata("asa101");

export default function Asa101Layout({ children }: { children: React.ReactNode }) {
  return <div data-theme="asa101" className="flex-1 flex flex-col">{children}</div>;
}
