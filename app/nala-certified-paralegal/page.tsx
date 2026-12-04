import { permanentRedirect } from "next/navigation";

export default function RootRedirect() {
  permanentRedirect("/nala-certified-paralegal/dashboard");
}
