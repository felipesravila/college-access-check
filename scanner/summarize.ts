import type { AxeResults, Result } from 'axe-core';
import type { CheckSummary, Impact, Problem } from '../src/types.ts';

const impactOrder: Impact[] = ['critical', 'serious', 'moderate', 'minor'];

function toProblem(violation: Result): Problem {
  return {
    rule: violation.id,
    impact: violation.impact ?? 'minor',
    help: violation.help,
    helpUrl: violation.helpUrl,
    elements: violation.nodes.length,
    example: violation.nodes[0]?.target.flat().join(' ') ?? '',
  };
}

/**
 * Turns axe-core's long report into the few facts the website shows.
 *
 * axe-core can list one rule twice: 40 links may pass "link-name" while 2 fail.
 * We count each rule once, and the worst outcome wins: failed, then needs a
 * person to review it, then passed.
 */
export function summarize(
  results: Pick<AxeResults, 'passes' | 'violations' | 'incomplete'>,
): CheckSummary {
  const failed = new Set(results.violations.map((rule) => rule.id));
  const needsReview = new Set(
    results.incomplete.map((rule) => rule.id).filter((id) => !failed.has(id)),
  );
  const passed = results.passes.filter(
    (rule) => !failed.has(rule.id) && !needsReview.has(rule.id),
  );

  const problems = results.violations
    .map(toProblem)
    .sort(
      (a, b) =>
        impactOrder.indexOf(a.impact) - impactOrder.indexOf(b.impact) ||
        b.elements - a.elements,
    );

  return {
    checksPassed: passed.length,
    checksNeedingReview: needsReview.size,
    problems,
  };
}
