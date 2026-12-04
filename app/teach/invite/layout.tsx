import type { Metadata } from "next";

// Co-teacher invites are private links: never indexed, no inherited canonical.
export const metadata: Metadata = {
  title: "Co-teacher invite",
  robots: { index: false, follow: false },
  alternates: { canonical: null },
};

export default function InviteLayout({ children }: { children: React.ReactNode }) {
  return children;
}
