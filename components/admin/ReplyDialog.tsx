"use client";

import { useEffect, useState } from "react";
import { useAuth } from "@/contexts/AuthContext";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import type { HeldChoice, HeldReportCard } from "@/lib/heldReportCard";

// The last step of a call on a student report. A choice that emails the
// student shows that email word for word, and nothing is sent until John
// presses "Send this email" (John, Dec 30 2026: no email without his okay).

const REPLIES = ["fixed", "right", "kept", "removed"];

export function ReplyDialog({ card, choice, onClose, onDone }: { card: HeldReportCard; choice: HeldChoice; onClose: () => void; onDone: (text: string) => void }) {
  const { user } = useAuth();
  const emails = card.hasEmail && REPLIES.includes(choice.decision);
  const [mail, setMail] = useState<{ to: string; subject: string; html: string } | null>(null);
  const [detail, setDetail] = useState(choice.detail ?? "");
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    if (!emails) return;
    let gone = false;
    (async () => {
      try {
        const token = await user?.getIdToken();
        const res = await fetch(`/api/admin/questions?preview=${encodeURIComponent(card.id)}&decision=${choice.decision}`, { headers: { Authorization: `Bearer ${token}` } });
        const body = await res.json().catch(() => ({}));
        if (!res.ok) throw new Error(body.error || `Error ${res.status}`);
        if (!gone) setMail(body);
      } catch (e) {
        if (!gone) setError(`Could not load the email: ${e instanceof Error ? e.message : "try again"}`);
      }
    })();
    return () => {
      gone = true;
    };
  }, [emails, user, card.id, choice.decision]);

  const save = async () => {
    setBusy(true);
    setError(null);
    try {
      const token = await user?.getIdToken();
      const res = await fetch("/api/admin/questions", {
        method: "POST",
        headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` },
        body: JSON.stringify({ id: card.id, decision: choice.decision, detail }),
      });
      const body = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(body.error || `Error ${res.status}`);
      onDone(
        body.reply === "after_fix"
          ? "Saved. The next daily run makes the change, then asks you to okay the email."
          : body.reply === "none"
            ? "Closed. No email was sent."
            : body.reply === "sent" || body.reply === "already"
              ? "Email sent."
              : "Saved, but the email failed. It is tried again at the next daily run.",
      );
    } catch (e) {
      setError(`Could not save: ${e instanceof Error ? e.message : "try again"}`);
      setBusy(false);
    }
  };

  const ready = !busy && (!emails || mail !== null) && (!choice.needsDetail || detail.trim() !== "");
  return (
    <Dialog open onOpenChange={(open) => !open && !busy && onClose()}>
      <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-2xl">
        <DialogTitle>{choice.label}</DialogTitle>
        <DialogDescription>
          {card.examName}, {card.questionId}. {emails ? "This is the exact email the student gets. Nothing is sent until you press Send." : choice.email} Question: {choice.question}
        </DialogDescription>
        {emails && mail && (
          <div className="rounded-lg border border-gray-200 dark:border-gray-800">
            <p className="border-b border-gray-200 dark:border-gray-800 px-3 py-2 text-xs text-gray-600 dark:text-gray-300 break-words">
              To: {mail.to}
              <br />
              Subject: <span className="font-semibold">{mail.subject}</span>
            </p>
            <iframe title="Email to the student" sandbox="" srcDoc={mail.html} className="h-[50vh] w-full bg-white" />
          </div>
        )}
        {emails && !mail && !error && <p className="text-sm text-gray-500 dark:text-gray-400">Loading the email.</p>}
        {choice.needsDetail && (
          <label className="block text-sm text-gray-700 dark:text-gray-200">
            {choice.decision === "change" ? "What should the answer be?" : "How should it read?"}
            <textarea value={detail} onChange={(e) => setDetail(e.target.value)} rows={3} maxLength={500} className="mt-1 block w-full rounded-md border border-gray-300 dark:border-gray-700 bg-transparent p-2 text-sm" />
          </label>
        )}
        {error && <p className="text-sm text-red-600 dark:text-red-400">{error}</p>}
        <div className="flex justify-end gap-2">
          <button type="button" onClick={onClose} disabled={busy} className="rounded-md border border-gray-300 dark:border-gray-700 px-3 py-1.5 text-sm font-medium disabled:opacity-50">
            Cancel
          </button>
          <button type="button" onClick={save} disabled={!ready} className="rounded-md bg-gray-900 dark:bg-gray-100 px-3 py-1.5 text-sm font-medium text-white dark:text-gray-900 disabled:opacity-50">
            {emails ? "Send this email" : choice.needsDetail ? "Make this change" : "Confirm"}
          </button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
