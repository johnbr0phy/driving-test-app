import { permanentRedirect } from "next/navigation";

export default function RootRedirect() {
  permanentRedirect("/fdny-f03/dashboard");
}
