import type { Metadata } from "next";
import { examAppMetadata } from "@/lib/examSeo";

export const metadata: Metadata = examAppMetadata("plumberjourney");

export default function JourneymanPlumberLayout({ children }: { children: React.ReactNode }) {
  return <div data-theme="plumberjourney" className="flex-1 flex flex-col">{children}</div>;
}
