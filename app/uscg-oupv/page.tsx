import { permanentRedirect } from "next/navigation";

export default function RootRedirect() {
  permanentRedirect("/uscg-oupv/dashboard");
}
