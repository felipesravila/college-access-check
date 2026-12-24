import type { College } from '../src/types.ts';

// To add a college: copy one line, change the three values, run the scan,
// and add the same id to src/data/keyboard-tests.ts.
export const colleges: College[] = [
  { id: 'anne-arundel', name: 'Anne Arundel Community College', url: 'https://www.aacc.edu/' },
  { id: 'frederick', name: 'Frederick Community College', url: 'https://www.frederick.edu/' },
  { id: 'howard', name: 'Howard Community College', url: 'https://www.howardcc.edu/' },
  { id: 'montgomery', name: 'Montgomery College', url: 'https://www.montgomerycollege.edu/' },
  { id: 'prince-georges', name: "Prince George's Community College", url: 'https://www.pgcc.edu/' },
];
