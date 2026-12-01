import type { Metadata } from "next";
import { examAppMetadata } from "@/lib/examSeo";

export const metadata: Metadata = examAppMetadata("ardmsspi");

export default function ArdmsspiLayout({ children }: { children: React.ReactNode }) {
  return <div data-theme="ardmsspi" className="flex-1 flex flex-col">{children}</div>;
}
