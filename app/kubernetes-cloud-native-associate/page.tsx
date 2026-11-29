import { permanentRedirect } from "next/navigation";

export default function RootRedirect() {
  permanentRedirect("/kubernetes-cloud-native-associate/dashboard");
}
