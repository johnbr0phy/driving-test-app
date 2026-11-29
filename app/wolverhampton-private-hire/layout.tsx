import type { Metadata } from "next";
import { examAppMetadata } from "@/lib/examSeo";

export const metadata: Metadata = examAppMetadata("ukwolvph");

export default function WolverhamptonPrivateHireLayout({ children }: { children: React.ReactNode }) {
  return <div data-theme="ukwolvph" className="flex-1 flex flex-col">{children}</div>;
}
