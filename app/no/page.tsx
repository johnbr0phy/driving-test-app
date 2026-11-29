import { HomePage, countryHomeMetadata } from "@/components/home/HomePage";

// The Norway homepage (lib/region.ts). A first visit to "/" from that country lands here.
export const revalidate = 3600;

export const metadata = countryHomeMetadata("NO");

export default function HomeNO() {
  return <HomePage region="NO" />;
}
