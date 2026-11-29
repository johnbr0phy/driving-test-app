import type { Metadata } from "next";
import { examAppMetadata } from "@/lib/examSeo";

export const metadata: Metadata = examAppMetadata("kcna");

export default function KcnaLayout({ children }: { children: React.ReactNode }) {
  return <div data-theme="kcna" className="flex-1 flex flex-col">{children}</div>;
}
