import { permanentRedirect } from "next/navigation";

export default function RootRedirect() {
  permanentRedirect("/aws-cloudops-engineer/dashboard");
}
