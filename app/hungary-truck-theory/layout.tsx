import type { Metadata } from "next";
import { examAppMetadata } from "@/lib/examSeo";

export const metadata: Metadata = examAppMetadata("hutruck");

export default function HungaryTruckLayout({ children }: { children: React.ReactNode }) {
  return <div data-theme="hutruck" className="flex-1 flex flex-col">{children}</div>;
}
