import { permanentRedirect } from "next/navigation";

export default async function RootRedirect({ params }: { params: Promise<{ state: string }> }) {
  const { state } = await params;
  permanentRedirect(`/security-guard/${encodeURIComponent(state)}/dashboard`);
}
