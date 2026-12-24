import { plural } from '../format.ts';
import type { CollegeResult } from '../types.ts';

type Props = {
  colleges: CollegeResult[];
  selectedId: string;
};

export function CollegePicker({ colleges, selectedId }: Props) {
  return (
    <nav className="picker" aria-labelledby="picker-title">
      <h2 id="picker-title">Pick a college</h2>
      <ul>
        {colleges.map((college) => (
          <li key={college.id}>
            <a href={`#${college.id}`} aria-current={college.id === selectedId ? 'true' : undefined}>
              <span className="picker-name">{college.name}</span>
              <span className="picker-count">
                {college.status === 'scanned'
                  ? `${plural(college.problems.length, 'failed check')}`
                  : 'Could not be scanned'}
              </span>
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
