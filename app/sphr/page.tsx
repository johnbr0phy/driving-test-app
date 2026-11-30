import { permanentRedirect } from "next/navigation";

export default function RootRedirect() {
  permanentRedirect("/sphr/dashboard");
}
