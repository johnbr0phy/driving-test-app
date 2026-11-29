import { permanentRedirect } from "next/navigation";

export default function RootRedirect() {
  permanentRedirect("/singapore-pgi/dashboard");
}
