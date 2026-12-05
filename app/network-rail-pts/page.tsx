import { permanentRedirect } from "next/navigation";

export default function RootRedirect() {
  permanentRedirect("/network-rail-pts/dashboard");
}
