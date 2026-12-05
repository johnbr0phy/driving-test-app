import { permanentRedirect } from "next/navigation";

export default function RootRedirect() {
  permanentRedirect("/firefighter-2/dashboard");
}
