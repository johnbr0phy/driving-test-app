import { permanentRedirect } from "next/navigation";

export default function RootRedirect() {
  permanentRedirect("/journeyman-plumber/dashboard");
}
