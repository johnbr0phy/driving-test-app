import { v2Translations } from "./languages";

const paths: Record<string, string> = {
  sc900: "/ar/sc-900",
  ai901: "/ar/ai-901",
  dp900: "/ar/dp-900",
  pl900: "/ar/pl-900",
  capm: "/ar/capm",
  pmp: "/ar/pmp",
  aws: "/ar/aws-cloud-practitioner",
  awsaif: "/ar/aws-ai-practitioner",
  pmiacp: "/ar/pmi-acp",
  ccst: "/ar/ccst-networking",
  az900: "/ar/az-900",
};

export function arabicV2Path(id: string): string | undefined {
  return v2Translations(id).includes("ar") ? paths[id] : undefined;
}

export function isArabicV2Landing(path: string): boolean {
  return Object.keys(paths).some(id => paths[id] === path && arabicV2Path(id) === path);
}
