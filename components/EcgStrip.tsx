"use client";

import { useState } from "react";
import Image from "next/image";
import { Maximize2 } from "lucide-react";
import { Dialog, DialogContent, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { signImagePath, SIGN_CREDITS, SIGN_DESCRIPTIONS } from "@/lib/signImages";

const SCALE = "25 mm/s, 10 mm/mV, 6 seconds";

// A 6-second rhythm strip across the full width of the question. On a phone the small boxes are
// tiny, so tapping opens the strip at a size where they can be counted, scrolling sideways.
export function EcgStrip({ signId }: { signId: string }) {
  const [failed, setFailed] = useState(false);
  const src = signImagePath(signId);
  const alt = SIGN_DESCRIPTIONS[signId];
  const credit = SIGN_CREDITS[signId];
  if (failed) return <p role="status" className="basis-full text-sm text-gray-600 dark:text-gray-300">{alt}</p>;

  return (
    <figure data-ecg-strip className="w-full min-w-0 shrink-0 basis-full">
      <Dialog>
        <DialogTrigger asChild>
          <button
            type="button"
            aria-label={`Enlarge the strip. ${alt}`}
            className="block w-full overflow-hidden rounded-lg border border-gray-200 bg-white focus-visible:ring-2 focus-visible:ring-brand dark:border-gray-700"
          >
            <Image src={src} alt="" width={1200} height={360} unoptimized className="block h-auto w-full" onError={() => setFailed(true)} />
            <span className="flex items-center justify-between gap-2 px-3 py-1.5 text-xs text-gray-600">
              {SCALE}
              <span className="flex shrink-0 items-center gap-1 font-medium"><Maximize2 size={13} aria-hidden /> Enlarge</span>
            </span>
          </button>
        </DialogTrigger>
        <DialogContent aria-describedby={undefined} className="max-w-6xl bg-white p-3 text-gray-900">
          <DialogTitle className="pr-10 text-sm font-medium">{SCALE}. One small box is 0.04 s.</DialogTitle>
          {/* Focusable, so the keyboard can scroll it. */}
          <div className="overflow-x-auto" tabIndex={0} role="group" aria-label="Enlarged strip">
            <Image src={src} alt={alt} width={1200} height={360} unoptimized className="block h-auto w-[1200px] max-w-none" />
          </div>
        </DialogContent>
      </Dialog>
      {credit && (
        <figcaption className="mt-1 text-[11px] leading-tight text-gray-500 dark:text-gray-400">
          Real recording:{" "}
          <a href={credit.sourceUrl} target="_blank" rel="noopener noreferrer" className="underline">{credit.author}</a>,{" "}
          <a href={credit.licenceUrl} target="_blank" rel="noopener noreferrer license" className="underline">{credit.licence}</a>.
          {credit.changes ? ` ${credit.changes}` : ""}
        </figcaption>
      )}
    </figure>
  );
}
