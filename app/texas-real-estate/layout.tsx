import type { Metadata } from "next";
import { examAppMetadata } from "@/lib/examSeo";

export const metadata: Metadata = examAppMetadata("txrealestate");

export default function TxrealestateLayout({ children }: { children: React.ReactNode }) {
  return <div data-theme="txrealestate" className="flex-1 flex flex-col">{children}</div>;
}
