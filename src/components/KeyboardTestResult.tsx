import { formatDate } from '../format.ts';
import type { KeyboardTest } from '../types.ts';

export function KeyboardTestResult({ test }: { test: KeyboardTest }) {
  return (
    <section className="keyboard-test">
      <h3>Keyboard test by a person</h3>
      <p>
        Many people cannot use a mouse. In this test, a person tries to get from the home page to
        the application page using only a keyboard.
      </p>
      {test.status === 'not-done' ? (
        <p>
          <strong>Not done yet.</strong>
        </p>
      ) : (
        <>
          <p>
            <strong>
              {test.reachedApplicationPage
                ? 'Reached the application page.'
                : 'Did not reach the application page.'}
            </strong>{' '}
            Tested on {formatDate(test.testedOn)}.
          </p>
          <p>{test.notes}</p>
        </>
      )}
    </section>
  );
}
