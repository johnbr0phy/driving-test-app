import type { Metadata } from "next";
import { examAppMetadata } from "@/lib/examSeo";

export const metadata: Metadata = examAppMetadata("ilccl");

export default function IlcclLayout({ children }: { children: React.ReactNode }) {
  return <div data-theme="ilccl" className="flex-1 flex flex-col">{children}</div>;
}
