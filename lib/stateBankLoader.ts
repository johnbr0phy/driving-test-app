// Server only. Load a single generated state module, never the entire family.
export function loadStateBank(variantId: string): Promise<unknown> {
  return import(`./banks/states/${variantId}`);
}
