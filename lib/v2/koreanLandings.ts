import { v2Translations } from "./languages";

const paths: Record<string, string> = {
  az900: "/ko/moui-gosa/az-900",
  sc900: "/ko/moui-gosa/sc-900",
  pl900: "/ko/moui-gosa/pl-900",
};

export function koreanV2Path(id: string): string | undefined {
  return v2Translations(id).includes("ko") ? paths[id] : undefined;
}

export function isKoreanV2Landing(path: string): boolean {
  return Object.keys(paths).some(id => paths[id] === path && koreanV2Path(id) === path);
}
