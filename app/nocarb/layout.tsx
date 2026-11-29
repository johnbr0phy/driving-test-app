import type { Metadata } from "next";
import { examAppMetadata } from "@/lib/examSeo";

export const metadata: Metadata = examAppMetadata("nocarb");

export default function NorwayCarTheoryLayout({ children }: { children: React.ReactNode }) {
  return <div data-theme="nocarb" className="flex-1 flex flex-col">{children}</div>;
}
