import { permanentRedirect } from "next/navigation";

export default function RootRedirect() {
  permanentRedirect("/toeic-reading/dashboard");
}
