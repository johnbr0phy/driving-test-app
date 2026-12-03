import { permanentRedirect } from "next/navigation";

export default function RootRedirect() {
  permanentRedirect("/ahip-medicare/dashboard");
}
