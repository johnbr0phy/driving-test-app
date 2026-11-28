import { permanentRedirect } from "next/navigation";

export default function RootRedirect() {
  permanentRedirect("/nccpt-cpt/dashboard");
}
