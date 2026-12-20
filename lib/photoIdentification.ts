import type { Question } from "@/types";
import { SIGN_BY_QUESTION_ID } from "./signImages";

// Training teaches each fish's distinguishing features. On tests the same
// question ID, options, key and explanation are paired with the photo alone.
// Keep the paths neutral so the image name does not answer the question.
export function hasFishPhoto(q: Question): boolean {
  return SIGN_BY_QUESTION_ID[q.questionId]?.startsWith("hu/fish/photos/") ?? false;
}

export function photoIdentificationQuestion(q: Question): Question {
  if (!q.question || !hasFishPhoto(q)) return q;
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
