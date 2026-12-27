import { v2Translations } from "./languages";

const paths: Record<string, string> = {
  az900: "/jp/az-900",
  ai901: "/jp/ai-901",
  sc900: "/jp/sc-900",
  az104: "/jp/az-104",
  awsaif: "/jp/aws-ai-practitioner",
  awsdva: "/jp/aws-developer-associate",
  awssap: "/jp/aws-solutions-architect-professional",
  gcdl: "/jp/google-cloud-digital-leader",
  gcppde: "/jp/google-cloud-professional-data-engineer",
  cism: "/jp/cism",
  crisc: "/jp/crisc",
  sscp: "/jp/isc2-sscp",
  ccnpencor: "/jp/ccnp-encor-350-401",
  pmiacp: "/jp/pmi-acp",
  pmp: "/jp/pmp",
  capm: "/jp/capm",
  snowpro: "/jp/snowpro-core",
  psm: "/jp/psm-1",
  pspo: "/jp/pspo-1",
  fmgadmin: "/jp/fortimanager-administrator",
  prince2: "/jp/prince2-foundation",
  aws: "/jp/aws-cloud-practitioner",
  itil: "/jp/itil-4-foundation",
  ccna: "/jp/ccna",
  cobit: "/jp/cobit-2019-foundation",
  ccst: "/jp/ccst-networking",
  techplus: "/jp/comptia-tech-plus",
  cloudplus: "/jp/comptia-cloud-plus",
  projectplus: "/jp/comptia-project-plus",
  dataplus: "/jp/comptia-data-plus",
};

export function japaneseV2Path(id: string): string | undefined {
  return v2Translations(id).includes("ja") ? paths[id] : undefined;
}

export function isJapaneseV2Landing(path: string): boolean {
  return Object.keys(paths).some(id => paths[id] === path && japaneseV2Path(id) === path);
}
