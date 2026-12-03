import { permanentRedirect } from "next/navigation";

export default function RootRedirect() {
  permanentRedirect("/california-life-health-agent/dashboard");
}
