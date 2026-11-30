import { permanentRedirect } from "next/navigation";

export default function RootRedirect() {
  permanentRedirect("/foundations-of-reading/dashboard");
}
