import { useEffect, useRef } from 'react';
import { formatDate, plural } from '../format.ts';
import type { CollegeResult, KeyboardTest, ScannedCollege } from '../types.ts';
import { KeyboardTestResult } from './KeyboardTestResult.tsx';
import { ProblemItem } from './ProblemItem.tsx';

type Props = {
  college: CollegeResult;
  keyboardTest: KeyboardTest;
};

export function CollegeReport({ college, keyboardTest }: Props) {
  const heading = useRef<HTMLHeadingElement>(null);
  const shownId = useRef(college.id);

  // After someone picks another college, move the keyboard position to its
  // report. Without this, a screen reader would not announce that it changed.
  useEffect(() => {
    if (shownId.current === college.id) return;
    shownId.current = college.id;
    heading.current?.focus();
  }, [college.id]);

  return (
    <article className="report" aria-labelledby="report-title">
      <h2 id="report-title" ref={heading} tabIndex={-1}>{college.name}</h2>
      <p className="scan-date">
        <a href={college.url}>Home page</a>{' '}
        {college.status === 'scanned' ? 'checked' : 'scan tried'} on {formatDate(college.scannedAt)}
      </p>

      {college.status === 'scanned' ? (
        <ScanResult college={college} />
      ) : (
        <div className="notice">
          <h3>This page could not be scanned</h3>
          <p>
            Our scanner could not open it, so there is no result. This says nothing about how
            accessible the website is.
          </p>
          <p className="technical">{college.reason}</p>
        </div>
      )}

      <KeyboardTestResult test={keyboardTest} />
    </article>
  );
}

function ScanResult({ college }: { college: ScannedCollege }) {
  const failed = college.problems.length;
  const total = college.checksPassed + failed;

  return (
    <>
      <p className="score">
        <strong>
          {college.checksPassed} of {total}
        </strong>{' '}
        automated checks passed
      </p>
      <div className="tally" aria-hidden="true">
        {Array.from({ length: total }, (_, i) => (
          <span key={i} className={i < college.checksPassed ? 'passed' : 'failed'} />
        ))}
      </div>
      {college.checksNeedingReview > 0 && (
        <p>
          The tool could not decide on {plural(college.checksNeedingReview, 'more check')}. A person
          needs to look at {college.checksNeedingReview === 1 ? 'it' : 'those'}.
        </p>
      )}

      <h3>{failed === 0 ? 'No problems found by the automated checks' : 'What we found'}</h3>
      {failed > 0 && (
        <ol className="problems">
          {college.problems.map((problem) => (
            <ProblemItem key={problem.rule} problem={problem} />
          ))}
        </ol>
      )}
    </>
  );
}
