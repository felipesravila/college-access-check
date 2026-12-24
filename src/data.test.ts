import { expect, test } from 'vitest';
import { colleges } from '../scanner/colleges.ts';
import { keyboardTests } from './data/keyboard-tests.ts';
import report from './data/results.json';
import { hasExplanation } from './explanations.ts';

test('every college has a scan result and a keyboard test entry', () => {
  const ids = colleges.map((college) => college.id);

  expect(report.colleges.map((college) => college.id)).toEqual(ids);
  expect(Object.keys(keyboardTests).sort()).toEqual([...ids].sort());
});

test('every problem found in the latest scan has a plain-English explanation', () => {
  const rules = report.colleges.flatMap((college) =>
    'problems' in college ? (college.problems ?? []).map((problem) => problem.rule) : [],
  );

  expect(rules.filter((rule) => !hasExplanation(rule))).toEqual([]);
});
