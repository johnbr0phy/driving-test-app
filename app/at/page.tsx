import { HomePage, countryHomeMetadata } from "@/components/home/HomePage";

// The Austria homepage (lib/region.ts), in German (REGIONS[].lang). A first visit to "/" from
// Austria lands here.
export const revalidate = 3600;

export const metadata = countryHomeMetadata("AT");

export default function HomeAT() {
  return <HomePage region="AT" />;
}
