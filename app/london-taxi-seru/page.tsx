import { permanentRedirect } from "next/navigation";

export default function RootRedirect() {
  permanentRedirect("/london-taxi-seru/dashboard");
}
