import { permanentRedirect } from "next/navigation";

export default function RootRedirect() {
  permanentRedirect("/nsca-cscs/dashboard");
}
