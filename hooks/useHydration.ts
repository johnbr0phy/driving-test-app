import { useSyncExternalStore } from 'react';

const subscribe = () => () => {};
const client = () => true;
const server = () => false;

// Match server HTML during hydration. On a client-side navigation the store
// is already available, so the new page can read it on its first render.
export function useHydration() {
  return useSyncExternalStore(subscribe, client, server);
}
