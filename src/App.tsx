import { CollegePicker } from './components/CollegePicker.tsx';
import { CollegeReport } from './components/CollegeReport.tsx';
import { keyboardTests } from './data/keyboard-tests.ts';
import results from './data/results.json';
import type { ScanReport } from './types.ts';
import { useSelectedCollege } from './useSelectedCollege.ts';

const report = results as ScanReport;

export function App() {
  const selectedId = useSelectedCollege(report.colleges.map((college) => college.id));
  const selected = report.colleges.find((college) => college.id === selectedId)!;

  return (
    <>
      <header className="masthead">
        <div className="wrap">
          <h1>College Access Check</h1>
          <p>
            Can a student with a disability use their community college’s website? We run automated
            checks on Maryland college home pages and explain the problems in plain English.
          </p>
        </div>
      </header>

      <main className="wrap layout">
        <CollegePicker colleges={report.colleges} selectedId={selected.id} />
        <CollegeReport college={selected} keyboardTest={keyboardTests[selected.id]} />
      </main>

      <footer>
        <div className="wrap footer-columns">
          <section>
            <h2>What these results mean</h2>
            <p>
              Each home page was opened once, on a desktop-size screen, and checked with axe-core{' '}
              {report.axeVersion} against the WCAG 2.1 A and AA guidelines. Other pages were not
              checked.
            </p>
            <p>
              Automated checks find only some kinds of problems. Passing them does not prove that a
              website is accessible, and a website can change after the date shown.
            </p>
          </section>
          <section>
            <h2>Why it matters now</h2>
            <p>
              Under a federal rule, state and local governments serving 50,000 or more people have{' '}
              <a href="https://www.ada.gov/title-ii-web-rule/">until April 26, 2027</a> to make
              their web content accessible.
            </p>
            <p>
              This is an independent student project. It is not run or endorsed by any college, and
              it is not legal advice.{' '}
              <a href="https://github.com/felipesravila/college-access-check">See the code</a> or{' '}
              <a href="https://github.com/felipesravila/college-access-check/issues">
                report a mistake
              </a>
              .
            </p>
          </section>
        </div>
      </footer>
    </>
  );
}
