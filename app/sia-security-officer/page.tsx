import { permanentRedirect } from "next/navigation";

export default function RootRedirect() {
  permanentRedirect("/sia-security-officer/dashboard");
}
