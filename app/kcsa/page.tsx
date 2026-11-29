import { permanentRedirect } from "next/navigation";

export default function RootRedirect() {
  permanentRedirect("/kcsa/dashboard");
}
