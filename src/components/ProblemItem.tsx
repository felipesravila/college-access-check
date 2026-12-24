import { explain } from '../explanations.ts';
import { plural } from '../format.ts';
import type { Problem } from '../types.ts';

export function ProblemItem({ problem }: { problem: Problem }) {
  const { title, effect } = explain(problem);

  return (
    <li>
      <h4>{title}</h4>
      <p>{effect}</p>
      <p className="problem-facts">
        <span className={`impact impact-${problem.impact}`}>{problem.impact}</span>
        Found in {plural(problem.elements, 'place')}
      </p>
      <details>
        <summary>Technical details</summary>
        <p>
          Rule: <a href={problem.helpUrl}>{problem.help}</a>
        </p>
        <p>
          First example: <code>{problem.example}</code>
        </p>
      </details>
    </li>
  );
}
