import { permanentRedirect } from "next/navigation";

export default function RootRedirect() {
  permanentRedirect("/hungary-truck-theory/dashboard");
}
