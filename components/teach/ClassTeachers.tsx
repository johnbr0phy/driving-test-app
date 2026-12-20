"use client";

// The class page's Teachers card: the owner and co-teachers, pending invites,
// and (owner only) an email box that sends a one-use co-teacher invite and
// shows its link to copy. A co-teacher can leave; the owner can remove one.

import { useCallback, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import type { User } from "firebase/auth";
import { Check, Copy, UserPlus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { teachFetch } from "@/lib/teachClient";
import { useTranslation } from "@/contexts/LanguageContext";
import { classErrorMessage } from "@/i18n/classErrors";
import { useTeachCopy } from "@/components/teach/useTeachCopy";
import { cleanEmail, type ClassTeachersInfo } from "@/lib/classes";

export function ClassTeachers({ user, code }: { user: User; code: string }) {
  const c = useTeachCopy();
  const { language } = useTranslation();
  const router = useRouter();
  const [info, setInfo] = useState<ClassTeachersInfo | null>(null);
  const [email, setEmail] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [sent, setSent] = useState<{ email: string; url: string; emailed: boolean } | null>(null);
  const [copied, setCopied] = useState(false);

  const load = useCallback(async () => {
    try {
      setInfo(await teachFetch<ClassTeachersInfo>(user, `/api/classes/${code}/teachers`));
    } catch {
      setInfo(null);
    }
  }, [user, code]);
  useEffect(() => void load(), [load]);

  if (!info) return null;
  const canManage = info.you !== "coteacher";

  const invite = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!cleanEmail(email)) return setError(c.errInviteEmail);
    setBusy(true);
    setError("");
    try {
      const res = await teachFetch<{ url: string; emailed: boolean }>(user, `/api/classes/${code}/teachers`, {
        method: "POST",
        body: JSON.stringify({ email, language }),
      });
      setSent({ email: email.trim(), ...res });
      setEmail("");
      await load();
    } catch (err) {
      setError(classErrorMessage(err, language, c.errSave));
    } finally {
      setBusy(false);
    }
  };

  const remove = async (body: { uid?: string; token?: string }, confirmText?: string) => {
    if (confirmText && !window.confirm(confirmText)) return;
    try {
      await teachFetch(user, `/api/classes/${code}/teachers`, { method: "DELETE", body: JSON.stringify(body) });
      if (body.uid === user.uid) router.push("/teach");
      else await load();
    } catch (err) {
      setError(classErrorMessage(err, language, c.errSave));
    }
  };

  const copyLink = async (url: string) => {
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard blocked: the link is on screen to copy by hand.
    }
  };

  return (
    <div className="rounded-xl bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 p-5">
      <h2 className="font-semibold text-gray-900 dark:text-gray-50">{c.teachersTitle}</h2>
      <p className="text-xs text-gray-500 dark:text-gray-400 mb-3">{c.teachersHint}</p>
      <ul className="divide-y divide-gray-100 dark:divide-gray-800 text-sm">
        {info.teachers.map((t) => (
          <li key={t.uid} className="flex items-center justify-between gap-3 py-2">
            <div className="min-w-0">
              <p className="font-medium text-gray-900 dark:text-gray-50 truncate">
                {t.name}
                {t.uid === user.uid && <span className="font-normal text-gray-500 dark:text-gray-400"> ({c.youLabel})</span>}
              </p>
              {t.email && <p className="text-xs text-gray-500 dark:text-gray-400 truncate">{t.email}</p>}
            </div>
            {t.role === "owner" ? (
              <span className="text-xs text-gray-500 dark:text-gray-400 flex-shrink-0">{c.ownerLabel}</span>
            ) : t.uid === user.uid ? (
              <button type="button" onClick={() => void remove({ uid: t.uid }, c.leaveTeachingConfirm)} className="text-xs underline text-gray-600 dark:text-gray-300 flex-shrink-0">
                {c.leaveTeaching}
              </button>
            ) : canManage ? (
              <button type="button" onClick={() => void remove({ uid: t.uid }, c.removeTeacherConfirm(t.name))} className="text-xs underline text-gray-600 dark:text-gray-300 flex-shrink-0">
                {c.removeTeacher}
              </button>
            ) : null}
          </li>
        ))}
        {info.invites.map((i) => (
          <li key={i.token} className="flex items-center justify-between gap-3 py-2">
            <div className="min-w-0">
              <p className="text-gray-700 dark:text-gray-200 truncate">{i.email}</p>
              <p className="text-xs text-gray-500 dark:text-gray-400">{c.invitedLabel}</p>
            </div>
            <button type="button" onClick={() => void remove({ token: i.token })} className="text-xs underline text-gray-600 dark:text-gray-300 flex-shrink-0">
              {c.cancelInvite}
            </button>
          </li>
        ))}
      </ul>
      {canManage && (
        <form onSubmit={invite} className="mt-3">
          <label htmlFor="invite-email" className="block text-sm font-medium text-gray-800 dark:text-gray-100 mb-1.5">{c.inviteLabel}</label>
          <div className="flex gap-2">
            <Input id="invite-email" type="email" autoComplete="off" value={email} onChange={(e) => setEmail(e.target.value)} placeholder={c.invitePlaceholder} maxLength={254} />
            <Button type="submit" disabled={busy} className="flex-shrink-0 bg-black dark:bg-white text-white dark:text-gray-900 hover:bg-gray-800 dark:hover:bg-gray-200">
              <UserPlus className="w-4 h-4 mr-1.5" aria-hidden="true" /> {busy ? c.sendingInvite : c.sendInvite}
            </Button>
          </div>
        </form>
      )}
      {error && <p role="alert" className="mt-2 text-sm text-red-600 dark:text-red-400">{error}</p>}
      {sent && (
        <div role="status" className="mt-3 rounded-lg bg-gray-100 dark:bg-gray-800 p-3 text-sm">
          <p className="text-gray-800 dark:text-gray-100 mb-1">{sent.emailed ? c.inviteSent(sent.email) : c.inviteNotEmailed}</p>
          <p className="font-mono text-xs break-all text-gray-900 dark:text-gray-50 mb-2">{sent.url}</p>
          <button type="button" onClick={() => void copyLink(sent.url)} className="inline-flex items-center gap-1.5 rounded-md border border-gray-300 dark:border-gray-700 px-3 py-1.5 text-sm text-gray-800 dark:text-gray-100">
            {copied ? <Check className="w-4 h-4" aria-hidden="true" /> : <Copy className="w-4 h-4" aria-hidden="true" />} {copied ? c.copied : c.copyInviteLink}
          </button>
        </div>
      )}
    </div>
  );
}
