import { permanentRedirect } from "next/navigation";

export default function RootRedirect() {
  permanentRedirect("/new-york-notary/dashboard");
}
