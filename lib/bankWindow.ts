export type BankReply<T> = {
  bank: T;
  fullAccess: boolean;
  revision?: string;
  publicBank?: boolean;
};

// One recent response per tab. A different viewer or request replaces the
// slot. A late response can only settle its own promise, never refill it.
export function createBankWindow() {
  let slot: { key: string; pending: Promise<BankReply<unknown>>; value?: BankReply<unknown> } | undefined;
  let timer: ReturnType<typeof setTimeout> | undefined;

  function clear() {
    clearTimeout(timer);
    slot = undefined;
  }

  function read<T>(key: string, fetchBank: (revision?: string) =>
    Promise<BankReply<T> | { unchanged: true }>): Promise<BankReply<T>> {
    const match = slot?.key === key ? slot : undefined;
    if (match && !match.value) return match.pending as Promise<BankReply<T>>;
    const previous = match?.value as BankReply<T> | undefined;
    if (previous && (previous.fullAccess === false || previous.publicBank === true)) {
      return Promise.resolve(previous);
    }

    // A completed protected response is never enough to start another
    // activity. The server must verify access again, even on a cache hit.
    clear();
    const pending = fetchBank(previous?.revision).then(reply => {
      if ("unchanged" in reply) {
        if (!previous?.revision || reply.unchanged !== true) throw new Error("Missing question bank");
        return previous;
      }
      if (!reply.bank || typeof reply.fullAccess !== "boolean") throw new Error("Invalid question bank");
      return reply;
    });
    slot = { key, pending };
    timer = setTimeout(clear, 60_000);
    pending.then(value => {
      if (slot?.pending === pending) slot.value = value;
    }, () => {
      if (slot?.pending === pending) clear();
    });
    return pending;
  }
  return { read, clear };
}
