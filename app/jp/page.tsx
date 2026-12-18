import { HomePage, countryHomeMetadata } from "@/components/home/HomePage";

export const revalidate = 3600;
export const metadata = countryHomeMetadata("JP");

export default function HomeJP() {
  return <HomePage region="JP" />;
}
