export type BankReply<T> = {
  bank: T;
  fullAccess: boolean;
  revision?: string;
  publicBank?: boolean;
};

// The server has already authorized this download. Reuse it in the same tab
// for one study session. Reads never extend either deadline.
const RECHECK_MS = 15 * 60_000;
const DROP_MS = 30 * 60_000;

export function createBankWindow() {
  let slot: {
    key: string;
    pending: Promise<BankReply<unknown>>;
    settled: Promise<void>;
    value?: BankReply<unknown>;
    fetchedAt: number;
  } | undefined;
  let timer: ReturnType<typeof setTimeout> | undefined;

  function clear() {
    clearTimeout(timer);
    slot = undefined;
  }

  // Check the clock as well as the timer. Background tabs can suspend timers.
  function peek<T>(key: string): BankReply<T> | undefined {
    if (!slot?.value || slot.key !== key) return;
    const age = Date.now() - slot.fetchedAt;
    const protectedBank = slot.value.fullAccess && !slot.value.publicBank;
    if (age >= 0 && age < (protectedBank ? RECHECK_MS : DROP_MS)) return slot.value as BankReply<T>;
  }

  function read<T>(key: string, fetchBank: (revision?: string) =>
    Promise<BankReply<T> | { unchanged: true }>): Promise<BankReply<T>> {
    const match = slot?.key === key ? slot : undefined;
    if (match && !match.value) return match.pending as Promise<BankReply<T>>;
    const warm = peek<T>(key);
    if (warm) return Promise.resolve(warm);

    // On expiry the revision only saves bytes. A failed check cannot restore
    // the old response. A late download cannot refill a different slot.
    const previous = match?.value as BankReply<T> | undefined;
    const revision = previous?.fullAccess && !previous.publicBank ? previous.revision : undefined;
    clear();
    const pending = fetchBank(revision).then(reply => {
      if ("unchanged" in reply) {
        if (!previous || !revision || reply.unchanged !== true) throw new Error("Missing question bank");
        return previous;
      }
      if (!reply.bank || typeof reply.fullAccess !== "boolean") throw new Error("Invalid question bank");
      return reply;
    });
    const settled = pending.then(value => {
      if (slot?.pending === pending) slot.value = value;
    }, () => {
      if (slot?.pending === pending) clear();
    });
    slot = { key, pending, settled, fetchedAt: Date.now() };
    timer = setTimeout(clear, DROP_MS);
    return pending;
  }

  // A transition can wait for a download that already started. On a failed
  // preload, wake the destination so it can retry through the normal path.
  function pendingFor(key: string) {
    return slot?.key === key && !slot.value ? slot.settled : undefined;
  }

  return { read, peek, pendingFor, clear };
}
