import { HomePage, countryHomeMetadata } from "@/components/home/HomePage";

export const revalidate = 3600;
export const metadata = countryHomeMetadata("KR");

export default function HomeKR() {
  return <HomePage region="KR" />;
}
