import { v2Translations } from "./languages";

const paths: Record<string, string> = {
  az900: "/ko/moui-gosa/az-900",
  sc900: "/ko/moui-gosa/sc-900",
  pl900: "/ko/moui-gosa/pl-900",
  az104: "/ko/moui-gosa/az-104",
  aws: "/ko/moui-gosa/clf-c02",
  awsaif: "/ko/moui-gosa/aif-c01",
  awsdva: "/ko/moui-gosa/dva-c03",
  ai901: "/ko/moui-gosa/ai-901",
  pmp: "/ko/moui-gosa/pmp",
  capm: "/ko/moui-gosa/capm",
  pmiacp: "/ko/moui-gosa/pmi-acp",
  snowpro: "/ko/moui-gosa/cof-c03",
  awssap: "/ko/moui-gosa/sap-c03",
};

export function koreanV2Path(id: string): string | undefined {
  return v2Translations(id).includes("ko") ? paths[id] : undefined;
}

export function isKoreanV2Landing(path: string): boolean {
  return Object.keys(paths).some(id => paths[id] === path && koreanV2Path(id) === path);
}
