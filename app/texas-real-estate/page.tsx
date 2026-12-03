import { permanentRedirect } from "next/navigation";

export default function RootRedirect() {
  permanentRedirect("/texas-real-estate/dashboard");
}
