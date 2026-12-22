import "@/lib/banks/realEstateBrokerStates";
import { notFound } from "next/navigation";
import { StateExamLanding, stateLandingMetadata } from "@/components/exam/StateExamLanding";
import { stateLandingParams, stateVariantBySlug } from "@/lib/stateLandings";

// One indexable landing per state version (lib/stateLandings.ts).
export const dynamicParams = false;
export const generateStaticParams = () => stateLandingParams("realestatebroker");

export async function generateMetadata({ params }: { params: Promise<{ state: string }> }) {
  const variant = stateVariantBySlug("realestatebroker", (await params).state);
  return variant ? stateLandingMetadata(variant) : {};
}

export default async function Page({ params }: { params: Promise<{ state: string }> }) {
  const variant = stateVariantBySlug("realestatebroker", (await params).state);
  if (!variant) notFound();
  return <StateExamLanding variant={variant} shots={{ mobile: "/landing/realestatebroker-mobile.png", desktop: "/landing/realestatebroker-desktop.png" }} />;
}
