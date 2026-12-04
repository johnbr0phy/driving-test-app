import { permanentRedirect } from "next/navigation";

export default function RootRedirect() {
  permanentRedirect("/wset-level-3/dashboard");
}
