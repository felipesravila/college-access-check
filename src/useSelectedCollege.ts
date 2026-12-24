import { useEffect, useState } from 'react';

function readHash(): string {
  return window.location.hash.slice(1);
}

/**
 * Keeps the chosen college in the web address (for example "#howard"), so a
 * visitor can share a link to one college and use the browser's Back button.
 */
export function useSelectedCollege(ids: string[]): string {
  const [hash, setHash] = useState(readHash);

  useEffect(() => {
    const onHashChange = () => setHash(readHash());
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  return ids.includes(hash) ? hash : ids[0];
}
