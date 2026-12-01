import { permanentRedirect } from "next/navigation";

export default function RootRedirect() {
  permanentRedirect("/ardms-spi/dashboard");
}
