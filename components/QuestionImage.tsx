"use client";

import germanSigns from "@/lib/danishSigns.de.json";
import type { TestLanguage } from "@/i18n";
import { useState } from "react";
import Image from "next/image";
import { RADIOLOGY_IMAGES } from "@/lib/radiologyImages";
import { EcgStrip } from "@/components/EcgStrip";
import { RadiologyFigure } from "@/components/RadiologyFigure";
import { getSignIdForQuestion, isFishPicture, signImagePath, SIGN_CREDITS, SIGN_DESCRIPTIONS } from "@/lib/signImages";

interface QuestionImageProps {
  testLanguage?: TestLanguage;
  questionId: string;
}

export function QuestionImage({ questionId, testLanguage }: QuestionImageProps) {
  const [failedImage, setFailedImage] = useState<string>();
  const scan = RADIOLOGY_IMAGES[questionId];
  if (scan) return <RadiologyFigure key={questionId} image={scan} />;
  const signId = getSignIdForQuestion(questionId);
  if (!signId) return null;
  if (signId.startsWith("ecg/")) return <EcgStrip key={signId} signId={signId} />;

  if (signId.startsWith("engineering/")) {
    return (
      <div className="w-full md:w-72 shrink-0">
        <Image
          src={signImagePath(signId)}
          alt={SIGN_DESCRIPTIONS[signId]}
          width={360}
          height={208}
          unoptimized
          className="mx-auto h-auto w-full max-w-[360px] rounded-xl"
        />
      </div>
    );
  }

  if (isFishPicture(signId)) {
    const credit = SIGN_CREDITS[signId];
    const photo = signId.startsWith("hu/fish/photos/");
    const description = SIGN_DESCRIPTIONS[signId] ?? "Hal oldalnézetből.";
    if (failedImage === signId) {
      return <p lang="hu" role="status" className="w-full md:w-80 text-sm">{description}</p>;
    }
    return (
      <figure className={photo ? "w-full md:w-80 shrink-0" : "w-full md:w-64 shrink-0"}>
        <div className={`relative w-full ${photo ? "h-52" : "h-36 md:h-32"} rounded-lg overflow-hidden border border-gray-200 dark:border-gray-800 bg-white`}>
          <Image
            src={signImagePath(signId)}
            lang="hu"
            alt={description}
            fill
            sizes={photo ? "(min-width: 768px) 320px, 100vw" : "(min-width: 768px) 256px, 100vw"}
            className="object-contain p-1.5"
            onError={() => setFailedImage(signId)}
          />
        </div>
        {credit && (
          <figcaption lang="hu" className="mt-1 text-[10px] leading-tight text-gray-500 dark:text-gray-400">
            Fotó:{" "}
            <a href={credit.sourceUrl} target="_blank" rel="noopener noreferrer" className="underline">
              {credit.author}
            </a>
            ,{" "}
            <a href={credit.licenceUrl} target="_blank" rel="noopener noreferrer license" className="underline">
              {credit.licence}
            </a>
            {credit.changes ? `. ${credit.changes}` : ", kivágva"}
          </figcaption>
        )}
      </figure>
    );
  }

  const descriptions: Record<string, string> = germanSigns;
  const german = testLanguage === "de" && questionId.startsWith("DKTEO-") ? descriptions[signId] : undefined;
  return (
    <div
      className="relative w-24 h-24 md:w-32 md:h-32 rounded-lg overflow-hidden border border-gray-200 dark:border-gray-800 shrink-0"
      style={{
        backgroundImage: "linear-gradient(135deg, #FBE7C6, #F8B5A0)",
      }}
    >
      <Image
        src={signImagePath(signId)}
        lang={german ? "de" : "en"}
        alt={german ?? SIGN_DESCRIPTIONS[signId] ?? "Road sign shown with the question."}
        fill
        sizes="128px"
        className="object-contain p-2 drop-shadow-[0_2px_6px_rgba(0,0,0,0.25)]"
        priority={false}
      />
    </div>
  );
}
