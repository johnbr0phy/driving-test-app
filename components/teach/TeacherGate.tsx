"use client";

// The first screen of /teach/new for a browser not yet known to teach: "are
// you a teacher?". Students were opening the class form by mistake (Dec 2026),
// so a student is sent to their teacher's class link instead. The class form
// shows after "I'm a teacher", remembered on this device (confirmTeacherRole).

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useTeachCopy } from "@/components/teach/useTeachCopy";
import { teachesHint } from "@/components/TeachLink";
import { CLASS_CODE_LENGTH, classCodeFromInput } from "@/lib/classes";

const ROLE_KEY = "tigertest-teach-role";

/** Whether this device already said it teaches, or an account on it owns a class. */
export function knownTeacher(uid?: string): boolean {
  try {
    if (localStorage.getItem(ROLE_KEY) === "teacher") return true;
  } catch {
    // Storage blocked: ask each time.
  }
  return teachesHint(uid) === true;
}

export function confirmTeacherRole() {
  try {
    localStorage.setItem(ROLE_KEY, "teacher");
  } catch {}
}

const choiceClass =
  "w-full text-left rounded-2xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 px-5 py-4 hover:border-gray-900 dark:hover:border-gray-50 transition-colors";

export function TeacherGate({ student, onTeacher, onStudent }: { student: boolean; onTeacher: () => void; onStudent: () => void }) {
  const c = useTeachCopy();
  const router = useRouter();
  const [code, setCode] = useState("");
  const [error, setError] = useState("");
  const codeRef = useRef<HTMLInputElement | null>(null);

  // The join box appears below the choices, so focus moves into it.
  useEffect(() => {
    if (student) codeRef.current?.focus();
  }, [student]);

  const join = (e: React.FormEvent) => {
    e.preventDefault();
    const found = classCodeFromInput(code);
    if (!found) return setError(c.errClassCode(CLASS_CODE_LENGTH));
    router.push(`/c/${found}`);
  };

  return (
    <div className="container mx-auto px-4 sm:px-6 py-10 max-w-xl">
      <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-gray-50">{c.gateTitle}</h1>
      <p className="mt-2 text-gray-600 dark:text-gray-300">{c.gateBody}</p>
      <div className="mt-6 space-y-3">
        <button type="button" onClick={onTeacher} className={choiceClass}>
          <span className="block text-lg font-semibold text-gray-900 dark:text-gray-50">{c.gateTeacher}</span>
          <span className="block text-sm text-gray-600 dark:text-gray-300">{c.gateTeacherSub}</span>
        </button>
        <button
          type="button"
          onClick={onStudent}
          aria-expanded={student}
          className={`${choiceClass} ${student ? "border-gray-900 dark:border-gray-50" : ""}`}
        >
          <span className="block text-lg font-semibold text-gray-900 dark:text-gray-50">{c.gateStudent}</span>
          <span className="block text-sm text-gray-600 dark:text-gray-300">{c.gateStudentSub}</span>
        </button>
      </div>
      {student && (
        <form onSubmit={join} className="mt-4 rounded-2xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 p-5 space-y-3">
          <h2 className="text-lg font-semibold text-gray-900 dark:text-gray-50">{c.studentTitle}</h2>
          <p className="text-sm text-gray-600 dark:text-gray-300">{c.studentBody}</p>
          <div>
            <label htmlFor="class-code" className="block text-sm font-medium text-gray-800 dark:text-gray-100 mb-1.5">{c.classCodeLabel}</label>
            <Input
              id="class-code"
              ref={codeRef}
              value={code}
              onChange={(e) => {
                setCode(e.target.value);
                setError("");
              }}
              placeholder="K7M2P"
              autoComplete="off"
              autoCapitalize="characters"
              spellCheck={false}
              maxLength={120}
            />
          </div>
          {error && <p role="alert" className="text-sm text-red-600 dark:text-red-400">{error}</p>}
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
            <Button type="submit" className="bg-black dark:bg-white text-white dark:text-gray-900 hover:bg-gray-800 dark:hover:bg-gray-200">{c.joinClass}</Button>
            <Link href="/" className="text-sm underline text-gray-700 dark:text-gray-200 py-2">{c.practiceAlone}</Link>
          </div>
        </form>
      )}
    </div>
  );
}
