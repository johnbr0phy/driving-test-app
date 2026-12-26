import { v2Translations } from "./languages";

const paths: Record<string, string> = { awsaif: "/fr/examen-blanc/aws-ai-practitioner",
  snowpro: "/fr/examen-blanc/snowpro-core",
  az900: "/fr/examen-blanc/az-900" };

export function frenchV2Path(id: string): string | undefined {
  return v2Translations(id).includes("fr") ? paths[id] : undefined;
}

export function isFrenchV2Landing(path: string): boolean {
  return Object.keys(paths).some(id => paths[id] === path && frenchV2Path(id) === path);
}
