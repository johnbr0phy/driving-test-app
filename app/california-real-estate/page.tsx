import { permanentRedirect } from "next/navigation";

export default function RootRedirect() {
  permanentRedirect("/california-real-estate/dashboard");
}
