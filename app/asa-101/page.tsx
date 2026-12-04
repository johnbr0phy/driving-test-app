import { permanentRedirect } from "next/navigation";

export default function RootRedirect() {
  permanentRedirect("/asa-101/dashboard");
}
