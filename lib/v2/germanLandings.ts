import { v2Translations } from "./languages";

const paths: Record<string, string> = {
  sc900: "/de/sc-900-uebungstest",
  ai901: "/de/ai-901-uebungstest",
  az900: "/de/az-900-uebungstest",
  cissp: "/de/cissp-uebungstest",
  sc200: "/de/sc-200-uebungstest",
  capm: "/de/capm-uebungstest",
  itil: "/de/itil-4-foundation-uebungstest",
  safe: "/de/safe-agilist-uebungstest",
  pmp: "/de/pmp-uebungstest",
  cism: "/de/cism-uebungstest",
  pmiacp: "/de/pmi-acp-uebungstest",
  prince2: "/de/prince2-foundation-uebungstest",
  istqb: "/de/istqb-ctfl-uebungstest",
  dp900: "/de/dp-900-uebungstest",
  az104: "/de/az-104-uebungstest",
};

export function germanV2Path(id: string): string | undefined {
  return v2Translations(id).includes("de") ? paths[id] : undefined;
}

export function isGermanV2Landing(path: string): boolean {
  return Object.keys(paths).some(id => paths[id] === path && germanV2Path(id) === path);
}
