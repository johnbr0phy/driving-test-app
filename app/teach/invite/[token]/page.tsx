"use client";

// Accept a co-teacher invite (POST /api/classes/[code]/teachers made it).
// Shows the class and who invited you; signed out, sign-in comes back here.
// Accepting adds the account to the class and opens its page.

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import { Loader2, Users } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/contexts/AuthContext";
import { teachFetch } from "@/lib/teachClient";
import { markTeacher } from "@/components/TeachLink";
import { useTranslation } from "@/contexts/LanguageContext";
import { classErrorMessage } from "@/i18n/classErrors";
import { useTeachCopy } from "@/components/teach/useTeachCopy";
import type { ClassInvitePreview } from "@/lib/classes";

export default function InvitePage() {
  const token = String(useParams().token ?? "");
  const { user, loading } = useAuth();
  const router = useRouter();
  const c = useTeachCopy();
  const { language } = useTranslation();
  const [preview, setPreview] = useState<ClassInvitePreview | null | "gone">(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    fetch(`/api/classes/invites/${token}`)
      .then(async (r) => (r.ok ? setPreview((await r.json()) as ClassInvitePreview) : setPreview("gone")))
      .catch(() => setPreview("gone"));
  }, [token]);

  const accept = async () => {
    if (!user) return;
    setBusy(true);
    setError("");
    try {
      const { code } = await teachFetch<{ code: string }>(user, `/api/classes/invites/${token}`, { method: "POST" });
      markTeacher(user.uid, true);
      router.push(`/teach/classes/${code}`);
    } catch (err) {
      setError(classErrorMessage(err, language, c.inviteInvalid));
      setBusy(false);
    }
  };

  const here = `/teach/invite/${token}`;
  const shell = "flex-1 bg-gray-50 dark:bg-gray-950 px-4 py-12";

  if (preview === null || loading) {
    return (
      <div className={`${shell} flex justify-center`} role="status">
        <Loader2 className="w-8 h-8 animate-spin text-gray-400" aria-hidden="true" />
      </div>
    );
  }
  if (preview === "gone") {
    return (
      <div className={`${shell} text-center`}>
        <p className="text-gray-900 dark:text-gray-50 font-semibold mb-3">{c.inviteInvalid}</p>
        <Link href="/teach" className="text-sm underline text-gray-700 dark:text-gray-200">{c.yourClasses}</Link>
      </div>
    );
  }

  return (
    <div className={shell}>
      <div className="mx-auto max-w-md rounded-2xl bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 p-6 space-y-4">
        <div className="w-12 h-12 rounded-full bg-brand-light flex items-center justify-center">
          <Users className="w-6 h-6 text-brand-dark" aria-hidden="true" />
        </div>
        <h1 className="text-xl font-bold text-gray-900 dark:text-gray-50">{c.inviteTitle(preview.inviterName, preview.className)}</h1>
        <p className="text-sm text-gray-600 dark:text-gray-300">{[preview.examName, preview.school].filter(Boolean).join(" · ")}</p>
        <p className="text-sm text-gray-600 dark:text-gray-300">{c.inviteBody}</p>
        {error && <p role="alert" className="text-sm text-red-600 dark:text-red-400">{error}</p>}
        {user ? (
          <Button onClick={() => void accept()} disabled={busy} className="w-full bg-black dark:bg-white text-white dark:text-gray-900 hover:bg-gray-800 dark:hover:bg-gray-200">
            {busy ? c.accepting : c.acceptInvite}
          </Button>
        ) : (
          <div className="space-y-2">
            <p className="text-sm text-gray-700 dark:text-gray-200">{c.inviteSignIn}</p>
            <Button asChild className="w-full bg-black dark:bg-white text-white dark:text-gray-900 hover:bg-gray-800 dark:hover:bg-gray-200">
              <Link href={`/signup?redirect=${encodeURIComponent(here)}`}>{c.signUpEmail}</Link>
            </Button>
            <p className="text-center text-sm text-gray-600 dark:text-gray-300">
              {c.haveAccount}{" "}
              <Link href={`/login?redirect=${encodeURIComponent(here)}`} className="font-semibold underline">{c.logIn}</Link>
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
