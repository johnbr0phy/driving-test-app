import { permanentRedirect } from "next/navigation";

export default function RootRedirect() {
  permanentRedirect("/rya-day-skipper/dashboard");
}
