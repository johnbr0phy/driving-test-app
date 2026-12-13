import Link from "next/link";
import { stateLandingPath, stateVariants, type StateFamily } from "@/lib/stateLandings";

/** State board outlines differ from the national NIC exam. List every published state. */
export function StateTheoryLinks({ family }: { family: StateFamily }) {
  const variants = stateVariants(family);
  if (!variants.length) return null;
  return (
    <nav aria-label="State written exams" className="max-w-4xl mx-auto px-6 pt-6 text-gray-700 dark:text-gray-300">
      <p className="font-semibold">Taking a state written exam?</p>
      <ul className="mt-1 flex flex-wrap gap-x-6">
        {variants.map((variant) => (
          <li key={variant.id}>
            <Link href={stateLandingPath(variant)} className="inline-block py-2 underline underline-offset-2">
              {variant.examLabel} practice
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
