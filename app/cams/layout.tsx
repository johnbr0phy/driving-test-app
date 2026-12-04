import type { Metadata } from "next";
import { examAppMetadata } from "@/lib/examSeo";

export const metadata: Metadata = examAppMetadata("cams");

export default function CamsLayout({ children }: { children: React.ReactNode }) {
  return <div data-theme="cams" className="flex-1 flex flex-col">{children}</div>;
}
