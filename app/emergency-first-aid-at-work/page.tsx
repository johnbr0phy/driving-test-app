import { permanentRedirect } from "next/navigation";

export default function RootRedirect() {
  permanentRedirect("/emergency-first-aid-at-work/dashboard");
}
