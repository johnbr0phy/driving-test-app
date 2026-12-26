import { v2Translations } from "./languages";

const paths: Record<string, string> = {
  awsaif: "/fr/examen-blanc/aws-ai-practitioner",
  snowpro: "/fr/examen-blanc/snowpro-core",
  sc900: "/fr/examen-blanc/sc-900",
  ai901: "/fr/examen-blanc/ai-901",
  az104: "/fr/examen-blanc/az-104",
  pmiacp: "/fr/examen-blanc/pmi-acp",
  itil: "/fr/examen-blanc/itil-4-foundation",
  capm: "/fr/examen-blanc/capm",
  safe: "/fr/examen-blanc/safe-agilist",
  eqao9: "/fr/examen-blanc/eqao-grade-9-math",
  wonderlic: "/fr/examen-blanc/wonderlic",
  az900: "/fr/examen-blanc/az-900",
};

export function frenchV2Path(id: string): string | undefined {
  return v2Translations(id).includes("fr") ? paths[id] : undefined;
}

export function isFrenchV2Landing(path: string): boolean {
  return Object.keys(paths).some(id => paths[id] === path && frenchV2Path(id) === path);
}
