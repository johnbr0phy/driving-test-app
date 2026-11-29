import { permanentRedirect } from "next/navigation";

export default function RootRedirect() {
  permanentRedirect("/nyc-food-protection/dashboard");
}
