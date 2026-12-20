import type { Question } from "@/types";

// Training teaches each fish's distinguishing features. On tests the same
// question ID, options, key and explanation are paired with the photo alone.
// Keep the paths neutral so the image name does not answer the question.
export const FISH_PHOTOS: Record<string, string> = {
  "HUHORG-HAL-001": "hu/fish/photos/01.webp",
  "HUHORG-HAL-002": "hu/fish/photos/02.webp",
  "HUHORG-HAL-039": "hu/fish/photos/03.webp",
  "HUHORG-HAL-004": "hu/fish/photos/04.webp",
  "HUHORG-HAL-053": "hu/fish/photos/05.webp",
  "HUHORG-HAL-031": "hu/fish/photos/06.webp",
  "HUHORG-HAL-009": "hu/fish/photos/07.webp",
  "HUHORG-HAL-021": "hu/fish/photos/08.webp",
  "HUHORG-HAL-034": "hu/fish/photos/09.webp",
  "HUHORG-HAL-020": "hu/fish/photos/10.webp",
};

export function photoIdentificationQuestion(q: Question): Question {
  if (!q.question || !FISH_PHOTOS[q.questionId]) return q;
  let question = "Melyik halfaj látható a fényképen?";
  if (q.questionId === "HUHORG-HAL-002") question = "Melyik halfaj látható a fénykép előterében?";
  if (q.questionId === "HUHORG-HAL-009") question = "Melyik halfajhoz tartozik a kép közepén látható nagy hal?";
  // Distinguish the two sturgeons without relying on a close-up of the barbels.
  if (q.questionId === "HUHORG-HAL-039") question = "Melyik őshonos halfaj látható a fényképen?";
  // These two questions' options are in the dative.
  if (q.questionId === "HUHORG-HAL-031" || q.questionId === "HUHORG-HAL-053") {
    question = "Melyik halnak a fényképét látod?";
  }
  return { ...q, question };
}
