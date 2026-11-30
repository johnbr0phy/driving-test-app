import { permanentRedirect } from "next/navigation";

export default function RootRedirect() {
  permanentRedirect("/sia-cctv-operator/dashboard");
}
