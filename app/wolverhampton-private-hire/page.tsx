import { permanentRedirect } from "next/navigation";

export default function RootRedirect() {
  permanentRedirect("/wolverhampton-private-hire/dashboard");
}
