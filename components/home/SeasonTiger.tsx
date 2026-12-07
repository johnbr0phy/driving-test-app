import Image from "next/image";
import type { CSSProperties } from "react";

/**
 * The gift and paws in each occasion's 512px tiger (public/tigers/gift/<id>.webp),
 * traced along the black outlines as "x y" points. An occasion that is not here
 * (Diwali's lamp is not a present) keeps a still tiger. Retrace if the art changes.
 */
const GIFT_OUTLINES: Record<string, string> = {
  christmas: "116 430,122 408,135 398,153 396,153 385,160 380,174 377,173 360,182 347,200 344,220 352,232 366,252 366,262 352,285 344,303 350,311 372,324 376,331 383,331 397,345 397,362 408,371 425,371 440,364 458,350 475,325 476,318 490,165 490,160 474,140 476,118 458",
  reyes: "118 430,124 410,140 400,153 399,155 392,172 386,170 365,180 350,198 346,216 354,228 370,245 370,255 356,275 346,292 348,301 362,302 376,337 380,337 398,352 404,363 425,361 445,350 468,325 487,300 486,278 503,158 487,155 473,138 468,120 450",
  eid: "120 420,122 400,135 386,155 383,159 378,158 367,180 362,179 345,190 331,208 330,228 340,238 355,250 355,262 340,285 327,303 332,312 350,312 362,338 366,340 384,357 392,371 410,368 435,352 455,330 468,308 468,278 494,164 476,163 462,150 465,128 450",
  "hari-raya": "110 425,113 402,126 388,148 386,150 378,173 373,170 358,180 348,196 346,214 354,222 364,232 364,242 352,258 346,272 353,275 370,296 369,299 393,312 400,319 412,317 425,320 450,308 466,288 469,262 475,246 480,155 468,150 458,138 462,118 448",
  "lunar-new-year": "116 415,120 396,135 384,155 383,152 366,282 352,283 376,305 370,325 380,332 400,331 418,324 430,305 432,290 442,286 465,160 473,158 445,145 450,125 440",
};

const pct = (n: string) => `${((Number(n) / 512) * 100).toFixed(2)}%`;
const clipPath = (outline: string) => `polygon(${outline.split(",").map((p) => p.split(" ").map(pct).join(" ")).join(", ")})`;

/**
 * The homepage's gift season tiger. A second copy of the same image, cut to the
 * gift and paws, sits exactly on top and gives a short shake (.gift-shake in
 * globals.css). Same URL, so nothing extra downloads. Still while searching.
 */
export function SeasonTiger({ src, occasion, small }: { src: string; occasion: string; small: boolean }) {
  const size = small ? "w-8 h-8" : "w-16 h-16 sm:w-24 sm:h-24";
  const outline = GIFT_OUTLINES[occasion];
  const style: CSSProperties | undefined = outline ? { clipPath: clipPath(outline) } : undefined;
  return (
    <span className={`relative block ${size}`}>
      <Image src={src} alt="" width={96} height={96} priority className="h-full w-full" />
      {outline && !small && <Image src={src} alt="" width={96} height={96} priority style={style} className="gift-shake absolute inset-0 h-full w-full" />}
    </span>
  );
}
