import { permanentRedirect } from "next/navigation";

export default function RootRedirect() {
  permanentRedirect("/new-jersey-carry-permit/dashboard");
}
