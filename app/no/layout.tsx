// The Norway homepage is in Bokmål (lib/region.ts REGIONS[].lang). Someone who picked another
// language is served app/home-lang instead (middleware.ts), which this layout does not wrap.
export default function NorwayLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <div lang="nb">{children}</div>;
}
