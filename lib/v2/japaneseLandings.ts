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
};

export function japaneseV2Path(id: string): string | undefined {
  return v2Translations(id).includes("ja") ? paths[id] : undefined;
}

export function isJapaneseV2Landing(path: string): boolean {
  return Object.keys(paths).some(id => paths[id] === path && japaneseV2Path(id) === path);
}
