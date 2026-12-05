import type { Metadata } from "next";
import { examAppMetadata } from "@/lib/examSeo";

export const metadata: Metadata = examAppMetadata("auasbestos");

export default function AuasbestosLayout({ children }: { children: React.ReactNode }) {
  return <div data-theme="auasbestos" className="flex-1 flex flex-col">{children}</div>;
}
