import { permanentRedirect } from "next/navigation";

export default function RootRedirect() {
  permanentRedirect("/ai-200/dashboard");
}
