import { v2Translations } from "./languages";

const paths: Record<string, string> = {
  az900: "/zh/moni-kaoshi/az-900",
  aws: "/zh/moni-kaoshi/aws-cloud-practitioner",
  sc900: "/zh/moni-kaoshi/sc-900",
};

export function chineseV2Path(id: string): string | undefined {
  return v2Translations(id).includes("zh") ? paths[id] : undefined;
}

export function isChineseV2Landing(path: string): boolean {
  return Object.keys(paths).some(id => paths[id] === path && chineseV2Path(id) === path);
}
