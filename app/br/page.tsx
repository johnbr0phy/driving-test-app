import { HomePage, countryHomeMetadata } from "@/components/home/HomePage";

export const revalidate = 3600;
export const metadata = countryHomeMetadata("BR");

export default function HomeBR() {
  return <HomePage region="BR" />;
}
