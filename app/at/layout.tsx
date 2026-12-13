// Every page under /at is German: the Austria homepage and the Austrian exam landings.
export default function AustrianLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <div lang="de">{children}</div>;
}
