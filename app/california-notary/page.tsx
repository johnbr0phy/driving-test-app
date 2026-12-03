import { permanentRedirect } from "next/navigation";

export default function RootRedirect() {
  permanentRedirect("/california-notary/dashboard");
}
