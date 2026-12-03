import { permanentRedirect } from "next/navigation";

export default function RootRedirect() {
  permanentRedirect("/new-york-concealed-carry/dashboard");
}
