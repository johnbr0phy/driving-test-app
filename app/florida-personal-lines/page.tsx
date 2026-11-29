import { permanentRedirect } from "next/navigation";

export default function RootRedirect() {
  permanentRedirect("/florida-personal-lines/dashboard");
}
