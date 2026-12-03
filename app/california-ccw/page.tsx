import { permanentRedirect } from "next/navigation";

export default function RootRedirect() {
  permanentRedirect("/california-ccw/dashboard");
}
