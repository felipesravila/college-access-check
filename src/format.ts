export function formatDate(iso: string): string {
  // Dates without a time, such as "2027-01-05", are read as UTC. Showing them
  // in UTC too keeps them from slipping to the day before in the U.S.
  return new Intl.DateTimeFormat('en-US', { dateStyle: 'long', timeZone: 'UTC' }).format(
    new Date(iso),
  );
}

export function plural(count: number, word: string): string {
  return `${count} ${word}${count === 1 ? '' : 's'}`;
}
