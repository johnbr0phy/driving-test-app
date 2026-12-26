import { v2Translations } from "./languages";

const paths: Record<string, string> = {
  az900: "/zh/moni-kaoshi/az-900",
  awsaif: "/zh/moni-kaoshi/aws-ai-practitioner",
  awssap: "/zh/moni-kaoshi/aws-solutions-architect-professional",
  ai901: "/zh/moni-kaoshi/ai-901",
  capm: "/zh/moni-kaoshi/capm",
  pmiacp: "/zh/moni-kaoshi/pmi-acp",
  pmp: "/zh/moni-kaoshi/pmp",
  cism: "/zh/moni-kaoshi/cism",
  itil: "/zh/moni-kaoshi/itil-4-foundation",
  prince2: "/zh/moni-kaoshi/prince2-7-foundation",
  aws: "/zh/moni-kaoshi/aws-cloud-practitioner",
  sc900: "/zh/moni-kaoshi/sc-900",
};

export function chineseV2Path(id: string): string | undefined {
  return v2Translations(id).includes("zh") ? paths[id] : undefined;
}

export function isChineseV2Landing(path: string): boolean {
  return Object.keys(paths).some(id => paths[id] === path && chineseV2Path(id) === path);
}
