import { permanentRedirect } from "next/navigation";

export default function RootRedirect() {
  permanentRedirect("/citb-managers-professionals/dashboard");
}
