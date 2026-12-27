"use client";

import { useState } from "react";
import Image from "next/image";
import { Maximize2 } from "lucide-react";
import { Dialog, DialogContent, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import type { RadiologyImage } from "@/lib/radiologyImages";

export function RadiologyFigure({ image }: { image: RadiologyImage }) {
  const [failed, setFailed] = useState(false);
  const [zoom, setZoom] = useState(false);
  const title = image.kind ? `${image.kind} · ${image.label}` : image.label;
  if (failed) {
    return (
      <p role="status" className="w-full md:w-60 text-sm text-gray-600 dark:text-gray-300">
        {title} unavailable. Use the findings in the question.
      </p>
    );
  }

  return (
    <figure className="w-full min-w-0 md:w-1/2 md:max-w-sm">
      <Dialog onOpenChange={() => setZoom(false)}>
        <DialogTrigger asChild>
          <button
            type="button"
            className="block w-full overflow-hidden rounded-xl bg-black text-white focus-visible:ring-2 focus-visible:ring-brand"
            aria-label={`Enlarge ${title}`}
          >
            {image.kind && (
              <span className="block bg-slate-700 px-3 py-1 text-sm font-semibold text-white">{image.kind}</span>
            )}
            <span className="relative block h-52 md:h-64">
              <Image fill unoptimized src={image.src} alt={image.alt}
                className="object-contain" onError={() => setFailed(true)} />
            </span>
            <span className="flex items-center justify-between gap-2 bg-gray-900 px-3 py-2 text-sm">
              {image.label}
              <span className="flex items-center gap-1"><Maximize2 size={14} /> Enlarge</span>
            </span>
          </button>
        </DialogTrigger>
        <DialogContent aria-describedby={undefined} className="max-w-5xl border-gray-700 bg-black p-3 text-white">
          <DialogTitle className="pr-10 text-base">{title}</DialogTitle>
          <div className="h-[70dvh] overflow-auto">
            <button type="button" onClick={() => setZoom(!zoom)}
              className={zoom ? "relative block h-[200%] w-[200%] cursor-zoom-out" : "relative block h-full w-full cursor-zoom-in"}
              aria-label={zoom ? "Zoom out" : "Zoom in"}>
              <Image fill unoptimized src={image.src} alt={image.alt} className="object-contain" />
            </button>
          </div>
          <p className="text-xs text-gray-300">Example image · {image.author} · {image.license}</p>
        </DialogContent>
      </Dialog>
    </figure>
  );
}
