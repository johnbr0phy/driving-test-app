import type { Metadata } from "next";
import { examAppMetadata } from "@/lib/examSeo";

export const metadata: Metadata = examAppMetadata("ukmotb");

export default function MotTesterGroupBLayout({ children }: { children: React.ReactNode }) {
  return <div data-theme="ukmotb" className="flex-1 flex flex-col">{children}</div>;
}
