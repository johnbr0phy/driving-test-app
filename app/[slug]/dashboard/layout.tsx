import type { Metadata } from "next";
import { SharedExamAppLayout, sharedExamAppMetadata } from "@/components/exam/SharedExamAppLayout";

// Shared by every v1 and v2 exam (lib/examAppRoute.ts). No page is built ahead:
// each exam's page renders on its first visit and is then cached like a static
// page (an empty generateStaticParams), which keeps the build small.
export function generateStaticParams(): { slug: string }[] {
  return [];
}

export function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  return sharedExamAppMetadata(params);
}

export default function Layout({ params, children }: { params: Promise<{ slug: string }>; children: React.ReactNode }) {
  return <SharedExamAppLayout params={params}>{children}</SharedExamAppLayout>;
}
