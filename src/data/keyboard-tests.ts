import type { KeyboardTest } from '../types.ts';

// These tests are done by a person, never by the scanner.
//
// The test: open the college's home page, put the mouse away, and try to reach
// the application page using only Tab, Shift+Tab, Enter, Space and arrow keys.
//
// When you finish one, replace { status: 'not-done' } with, for example:
//   {
//     status: 'done',
//     testedOn: '2027-01-05',
//     reachedApplicationPage: true,
//     notes: 'What happened, in your own words.',
//   }
export const keyboardTests: Record<string, KeyboardTest> = {
  'anne-arundel': { status: 'not-done' },
  frederick: { status: 'not-done' },
  howard: { status: 'not-done' },
  montgomery: { status: 'not-done' },
  'prince-georges': { status: 'not-done' },
};
