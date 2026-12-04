import type { Metadata } from "next";
import { examAppMetadata } from "@/lib/examSeo";

export const metadata: Metadata = examAppMetadata("cpp");

export default function CppLayout({ children }: { children: React.ReactNode }) {
  return <div data-theme="cpp" className="flex-1 flex flex-col">{children}</div>;
}
