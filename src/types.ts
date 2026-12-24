// The shapes of the data. The scanner writes data in this shape and the
// website reads it, so TypeScript warns us if the two ever disagree.

export type Impact = 'critical' | 'serious' | 'moderate' | 'minor';

export type Problem = {
  /** The rule's id in axe-core, for example "color-contrast". */
  rule: string;
  impact: Impact;
  /** axe-core's own short description of the rule. */
  help: string;
  helpUrl: string;
  /** How many elements on the page broke this rule. */
  elements: number;
  /** A CSS selector for the first element that broke it. */
  example: string;
};

export type CheckSummary = {
  checksPassed: number;
  checksNeedingReview: number;
  problems: Problem[];
};

export type College = {
  id: string;
  name: string;
  url: string;
};

export type ScannedCollege = College &
  CheckSummary & {
    status: 'scanned';
    scannedAt: string;
    finalUrl: string;
    pageTitle: string;
  };

export type UnscannedCollege = College & {
  status: 'could-not-scan';
  scannedAt: string;
  reason: string;
};

export type CollegeResult = ScannedCollege | UnscannedCollege;

export type ScanReport = {
  axeVersion: string;
  colleges: CollegeResult[];
};

export type KeyboardTest =
  | { status: 'not-done' }
  | {
      status: 'done';
      testedOn: string;
      reachedApplicationPage: boolean;
      notes: string;
    };
