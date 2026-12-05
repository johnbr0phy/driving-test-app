import type { Metadata } from "next";
import { examAppMetadata } from "@/lib/examSeo";

export const metadata: Metadata = examAppMetadata("autraffic");

export default function AutrafficLayout({ children }: { children: React.ReactNode }) {
  return <div data-theme="autraffic" className="flex-1 flex flex-col">{children}</div>;
}
