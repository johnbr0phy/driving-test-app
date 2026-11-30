import { permanentRedirect } from "next/navigation";

export default function RootRedirect() {
  permanentRedirect("/armed-guard/dashboard");
}
