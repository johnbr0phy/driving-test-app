import type { Metadata } from "next";
import { examAppMetadata } from "@/lib/examSeo";

export const metadata: Metadata = examAppMetadata("carealestate");

export default function CarealestateLayout({ children }: { children: React.ReactNode }) {
  return <div data-theme="carealestate" className="flex-1 flex flex-col">{children}</div>;
}
