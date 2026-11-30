import { permanentRedirect } from "next/navigation";

export default function RootRedirect() {
  permanentRedirect("/cia-part-1/dashboard");
}
