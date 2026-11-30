import { permanentRedirect } from "next/navigation";

export default function RootRedirect() {
  permanentRedirect("/ts-c/dashboard");
}
