import { permanentRedirect } from "next/navigation";

export default function RootRedirect() {
  permanentRedirect("/fdny-s12/dashboard");
}
