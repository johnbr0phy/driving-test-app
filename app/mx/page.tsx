import { HomePage, countryHomeMetadata } from "@/components/home/HomePage";

export const revalidate = 3600;
export const metadata = countryHomeMetadata("MX");

export default function HomeMX() {
  return <HomePage region="MX" />;
}
