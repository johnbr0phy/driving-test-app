// Expression 03 portraits on the question-first landing are square but some
// have much more transparent space than others. Normalize the small outliers
// to the catalog's median visible height (~84%), preserving aspect ratio and
// keeping the entire opaque silhouette within the square. Only landing art
// changes; header, dashboard, results and social images retain their assets.
const framing: Record<string, readonly [number, number]> = {
  aucit: [104.2, 24.4],
  "broker-lean": [113.8, 95.2],
  cacit: [104.6, 39.8],
  cams: [118.5, 93.6],
  cosmetology: [107.3, 23.9],
  frcivique: [114.1, 44.5],
  ged: [111.9, 33.0],
  hkiiqe3: [120.5, 91.4],
  isaarborist: [107.5, 104.4],
  nailtech: [111.4, 47.7],
  nbefuneral: [107.8, 104.1],
  nclexpn: [108.6, 34.2],
  paramedic: [110.3, 22.2],
  praxisplt: [106.7, 34.2],
  "realestate-lean": [117.2, 97.6],
  sghi: [121.1, 94.8],
  texesppr: [107.5, 34.6],
  ukgas: [109.7, 38.2],
  vtne: [114.1, 49.2],
};

export function landingTigerFraming(mascot?: string): Record<string, string> {
  const family = mascot?.match(/^\/tigers\/([^/]+)\/tiger_face_03\.png$/)?.[1];
  const fit = family ? framing[family] : undefined;
  return fit ? { "--portrait-size": `${fit[0]}%`, "--portrait-y": `${fit[1]}%` } : {};
}
