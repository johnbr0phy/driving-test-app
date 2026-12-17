import React from "react";
import Image from "next/image";

// One illustration per Part A practice set. Keep these out of the prompt and
// option components. Each explanation must also make sense without the image.
const diagrams = new Map([
  ["UKMRCSA-ASF-001", {
    file: "aortic-arch",
    alt: "Aortic arch from the front. The first branch divides into the right common carotid and right subclavian arteries. The left common carotid and left subclavian arise separately.",
  }],
  ["UKMRCSA-ASF-021", {
    file: "medial-knee",
    alt: "Right knee from the front. The deep medial collateral ligament joins the medial meniscus. On the lateral side, the ligament runs past the meniscus to the fibula.",
  }],
  ["UKMRCSA-ASF-041", {
    file: "abdominal-wall",
    alt: "Cross-section viewed from the feet. From superficial to deep, the side wall muscles are external oblique, internal oblique and transversus abdominis.",
  }],
  ["UKMRCSA-ASF-061", {
    file: "central-sulcus",
    alt: "Left hemisphere from the side. The central sulcus lies behind the precentral motor cortex and in front of the postcentral somatosensory cortex.",
  }],
]);

export function ExplanationDiagram({ questionId }: { questionId: string }) {
  const diagram = diagrams.get(questionId);
  if (!diagram) return null;

  return (
    <Image
      src={`/anatomy/${diagram.file}.svg`}
      width={360}
      height={312}
      alt={diagram.alt}
      unoptimized
      className="mx-auto mt-3 block h-auto w-full max-w-[360px] rounded-xl"
    />
  );
}
