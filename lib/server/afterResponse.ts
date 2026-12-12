import { after } from 'next/server';

/**
 * Runs `task` after the response is sent (Next's `after()`, which Vercel keeps
 * alive with waitUntil). Outside a request, as in tests and scripts, `after()`
 * throws, so the task runs now and the returned promise settles when it ends.
 * The task's own errors are the caller's to catch.
 */
export function afterResponse(task: () => Promise<void>): Promise<void> {
  try {
    after(task);
    return Promise.resolve();
  } catch {
    return task();
  }
}

export class DeadlineError extends Error {
  constructor(label: string, ms: number) {
    super(`${label} took longer than ${ms} ms`);
    this.name = 'DeadlineError';
  }
}

/**
 * Rejects with DeadlineError when `promise` has not settled within `ms`. The
 * work itself keeps running; use it only where finishing late is harmless
 * (idempotent writes a retry repeats safely).
 */
export function withDeadline<T>(promise: Promise<T>, ms: number, label: string): Promise<T> {
  let timer: ReturnType<typeof setTimeout> | undefined;
  const deadline = new Promise<never>((_, reject) => {
    timer = setTimeout(() => reject(new DeadlineError(label, ms)), ms);
  });
  return Promise.race([promise, deadline]).finally(() => clearTimeout(timer));
}
