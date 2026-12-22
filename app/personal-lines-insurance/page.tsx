import { permanentRedirect } from "next/navigation";

export default function RootRedirect() {
  permanentRedirect("/personal-lines-insurance/dashboard");
}
