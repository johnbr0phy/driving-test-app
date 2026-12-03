import type { Metadata } from "next";
import { examAppMetadata } from "@/lib/examSeo";

export const metadata: Metadata = examAppMetadata("nyrealestate");

export default function NyrealestateLayout({ children }: { children: React.ReactNode }) {
  return <div data-theme="nyrealestate" className="flex-1 flex flex-col">{children}</div>;
}
