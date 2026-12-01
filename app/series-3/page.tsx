import { permanentRedirect } from "next/navigation";

export default function RootRedirect() {
  permanentRedirect("/series-3/dashboard");
}
