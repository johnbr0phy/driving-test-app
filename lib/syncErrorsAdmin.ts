type SyncErrorKind = 'load' | 'save';
export const SYNC_STATUSES = ['Unresolved', 'Recovered', 'Unknown'] as const;
type SyncStatus = typeof SYNC_STATUSES[number];

type Issue = {
  kind: SyncErrorKind;
  status: SyncStatus;
  at: string;
  code: string;
  message: string;
  path: string;
  recoveredAt: string | null;
  docBytes: number | null;
  completedTests: number | null;
  answerHistory: number | null;
};

const num = (value: unknown) => typeof value === 'number' ? value : 0;

export function syncErrorAccount(uid: string, data: Record<string, unknown>) {
  const account = {
    uid,
    total: num(data.total),
    load: num(data.load),
    save: num(data.save),
    lastAt: String(data.lastAt ?? ''),
    lastKind: String(data.lastKind ?? ''),
    lastCode: String(data.lastCode ?? ''),
    lastMessage: String(data.lastMessage ?? ''),
    lastPath: String(data.lastPath ?? ''),
    docBytes: typeof data.docBytes === 'number' ? data.docBytes : null,
    completedTests: typeof data.completedTests === 'number' ? data.completedTests : null,
    answerHistory: typeof data.answerHistory === 'number' ? data.answerHistory : null,
    days: (data.days ?? {}) as Record<string, number>,
  };

  const issues: Issue[] = [];
  const byKind = data.byKind as Partial<Record<SyncErrorKind, Record<string, unknown>>> | undefined;
  for (const kind of ['load', 'save'] as const) {
    if (!account[kind]) continue;
    // Older reports only kept the last failure across both kinds. A count
    // still belongs in the list even if we have no details for that kind.
    const last = account.lastKind === kind;
    const entry = byKind?.[kind];
    const recovery = entry?.recoveredAt;
    // Legacy records only measured the document for the last failure.
    const metrics = entry ?? (last ? account : undefined);
    const recoveredAt = typeof recovery === 'string' && Number.isFinite(Date.parse(recovery)) ? recovery : null;
    issues.push({
      kind,
      docBytes: typeof metrics?.docBytes === 'number' ? metrics.docBytes : null,
      completedTests: typeof metrics?.completedTests === 'number' ? metrics.completedTests : null,
      answerHistory: typeof metrics?.answerHistory === 'number' ? metrics.answerHistory : null,
      at: String(entry?.at ?? (last ? account.lastAt : '')),
      code: String(entry?.code ?? (last ? account.lastCode : '')),
      message: String(entry?.message ?? (last ? account.lastMessage : '')),
      path: String(entry?.path ?? (last ? account.lastPath : '')),
      status: recoveredAt ? 'Recovered' : recovery === null ? 'Unresolved' : 'Unknown',
      recoveredAt,
    });
  }
  return { ...account, issues };
}

export type SyncErrorAccount = ReturnType<typeof syncErrorAccount>;

export function syncErrorRows(accounts: SyncErrorAccount[]) {
  return accounts
    .flatMap(account => account.issues.map(issue => ({ account, ...issue })))
    .sort((a, b) => SYNC_STATUSES.indexOf(a.status) - SYNC_STATUSES.indexOf(b.status)
      || b.at.localeCompare(a.at));
}
