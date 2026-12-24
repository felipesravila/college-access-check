import type { Result } from 'axe-core';
import { expect, test } from 'vitest';
import { summarize } from './summarize.ts';

function rule(id: string, impact: Result['impact'] = null, elements = 1): Result {
  return {
    id,
    impact,
    help: id,
    helpUrl: '',
    description: '',
    tags: [],
    nodes: Array.from({ length: elements }, (_, i) => ({
      target: [`#${id}-${i}`],
      html: '',
      any: [],
      all: [],
      none: [],
    })),
  };
}

test('a rule that passes on some elements but fails on others counts only as failed', () => {
  const summary = summarize({
    passes: [rule('link-name'), rule('html-has-lang')],
    violations: [rule('link-name', 'serious', 2)],
    incomplete: [],
  });

  expect(summary.checksPassed).toBe(1);
  expect(summary.problems.map((p) => p.rule)).toEqual(['link-name']);
});

test('a rule axe could not decide counts as needing review, not as passed', () => {
  const summary = summarize({
    passes: [rule('color-contrast')],
    violations: [],
    incomplete: [rule('color-contrast')],
  });

  expect(summary.checksPassed).toBe(0);
  expect(summary.checksNeedingReview).toBe(1);
});

test('problems are sorted by severity, then by how many elements are affected', () => {
  const summary = summarize({
    passes: [],
    violations: [
      rule('color-contrast', 'serious', 3),
      rule('list', 'serious', 9),
      rule('image-alt', 'critical', 1),
    ],
    incomplete: [],
  });

  expect(summary.problems.map((p) => p.rule)).toEqual(['image-alt', 'list', 'color-contrast']);
  expect(summary.problems[1]).toMatchObject({ elements: 9, example: '#list-0' });
});
