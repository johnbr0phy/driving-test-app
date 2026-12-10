"use client";

import Image from "next/image";
import { getSignIdForQuestion, isFishPicture, signImagePath, SIGN_DESCRIPTIONS } from "@/lib/signImages";

interface QuestionImageProps {
  questionId: string;
}

export function QuestionImage({ questionId }: QuestionImageProps) {
  const signId = getSignIdForQuestion(questionId);
  if (!signId) return null;

  if (isFishPicture(signId)) {
    return (
      <div className="relative w-full h-36 md:w-64 md:h-32 rounded-lg overflow-hidden border border-gray-200 dark:border-gray-800 bg-white shrink-0">
        <Image
          src={signImagePath(signId)}
          lang="hu"
          alt={SIGN_DESCRIPTIONS[signId] ?? "Hal oldalnézetből."}
          fill
          sizes="(min-width: 768px) 256px, 100vw"
          className="object-contain p-1.5"
          priority={false}
        />
      </div>
    );
  }

  return (
    <div
      className="relative w-24 h-24 md:w-32 md:h-32 rounded-lg overflow-hidden border border-gray-200 dark:border-gray-800 shrink-0"
      style={{
        backgroundImage: "linear-gradient(135deg, #FBE7C6, #F8B5A0)",
      }}
    >
      <Image
        src={signImagePath(signId)}
        lang="en"
        alt={SIGN_DESCRIPTIONS[signId] ?? "Road sign shown with the question."}
        fill
        sizes="128px"
        className="object-contain p-2 drop-shadow-[0_2px_6px_rgba(0,0,0,0.25)]"
        priority={false}
      />
    </div>
  );
}
