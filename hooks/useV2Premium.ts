"use client";

import { getBank } from "@/lib/v2/bank";

/**
 * Browser routes wait for the server's bank decision. A stale subscription
 * or local class record must never open a runner with only redacted slots.
 */
export function useV2Premium(examId: string): { isPremium: boolean; ready: boolean } {
  const access = getBank(examId).fullAccess;
  return { isPremium: access === true, ready: access !== undefined };
}
