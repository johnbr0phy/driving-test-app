import React from "react";

const annex = { name: "Highway Code, Annex 7", url: "https://www.gov.uk/guidance/the-highway-code/annex-7-first-aid-on-the-road" };
const council = "https://www.resus.org.uk/professional-library/2025-resuscitation-guidelines/";
const firstAid = { name: "Resuscitation Council UK", url: council + "first-aid-guidelines" };
const paediatric = { name: "Resuscitation Council UK", url: council + "paediatric-basic-life-support-guidelines" };

const recovery = {
  source: firstAid,
  text: "Call 999 for an unresponsive adult. Use the recovery position only if they are breathing normally and you do not suspect trauma. Gasping is abnormal. If they are not breathing normally, start CPR immediately.",
};

// Temporary guidance while these questions await independent review. Match old
// explanations too, so a replacement at the same position cannot inherit a warning.
const notes = [
  {
    id: "UKCAR-EMG-019", match: "two fingers for an infant", source: paediatric,
    text: "The chest compression depth question applies to adults only. Ignore the infant advice in the explanation. For babies, Resuscitation Council UK recommends wrapping both hands around the chest and pressing with both thumbs.",
  },
  { id: "UKLGV-INC-014", match: "unconscious, breathing casualty", ...recovery },
  { id: "UKPCV-INC-010", match: "not suspected of a spinal injury", ...recovery },
  { id: "UKEFAW-ASS-024", match: "goes in the recovery position", ...recovery },
  {
    id: "UKPCV-INC-007", match: "then Compressions", source: annex,
    text: "The DR ABC question has no correct option. In the Highway Code, C stands for circulation. The practice score currently counts a different answer as correct.",
  },
  {
    id: "UKPCV-INC-008", match: "at least 10 minutes", source: annex,
    text: "The practice explanation gives too short a cooling time. Cool a burn with plenty of clean, cool water for at least 20 minutes.",
  },
  {
    id: "UKPCV-INC-017", match: "Abdominal thrusts follow", source: paediatric,
    text: "Never give abdominal thrusts to an infant. For a choking baby, call 999 and follow the call handler's instructions.",
  },
  {
    id: "UKFAW-RES-007", match: "15:2 is the ratio", source: paediatric,
    text: "The paediatric CPR ratio depends on training. Only rescuers trained in paediatric basic life support use 15 compressions to 2 breaths. Otherwise, use 30 to 2 if giving rescue breaths.",
  },
];

type Props = { examId: string } | { question: { questionId: string; explanation?: string }; spoken?: boolean };

export function UkFirstAidNotice(props: Props) {
  const selected = "examId" in props
    ? notes.filter(note => note.id.startsWith(props.examId.toUpperCase() + "-"))
    : notes.filter(note => note.id === props.question.questionId && props.question.explanation?.includes(note.match));
  if (!selected.length) return null;
  if ("spoken" in props && props.spoken) return <> Safety note. {selected[0].text}</>;
  return (
    <span lang="en-GB" className="my-2 block rounded-lg border border-amber-400 bg-amber-50 p-3 text-left text-sm text-amber-950 dark:bg-amber-950 dark:text-amber-100">
      <strong>First aid study note</strong>
      {selected.map(note => (
        <span key={note.id} className="mt-1 block">
          {note.text} <a href={note.source.url} target="_blank" rel="noopener noreferrer" className="underline underline-offset-2">{note.source.name}</a>
        </span>
      ))}
    </span>
  );
}
