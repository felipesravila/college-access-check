# How it works

The project has two parts that share one file.

1. **The scanner** visits the college websites and writes `src/data/results.json`.
2. **The website** reads that file and shows it.

The website never contacts the colleges. That keeps it fast, and it needs no server or database.

## 1. The scanner

| File | Its job |
| --- | --- |
| `scanner/colleges.ts` | The list of colleges |
| `scanner/scan.ts` | Opens each home page and runs the checks |
| `scanner/summarize.ts` | Turns the long axe-core report into the few facts we show |

**Playwright** controls a real Chromium browser from code. **axe-core** runs inside the page and
tests it against a list of rules, such as "every button needs a name".

One detail matters in `summarize.ts`. The same rule can pass on 40 links and fail on 2, and
axe-core then lists it as both passed and failed. We count it once, as failed. When axe-core cannot
decide, we count it as "needs a person to look", never as passed.

If a site does not load or blocks the scanner, the result is saved as `could-not-scan`.

## 2. The website

| File | Its job |
| --- | --- |
| `src/types.ts` | Describes the shape of the data |
| `src/App.tsx` | Puts the page together |
| `src/useSelectedCollege.ts` | Remembers the chosen college in the web address |
| `src/components/` | The pieces of the page |
| `src/explanations.ts` | The plain-English text for each rule |
| `src/data/keyboard-tests.ts` | The results of the keyboard tests done by a person |

**Why types?** A result is either `scanned` or `could-not-scan`. TypeScript does not let the code
read the number of problems until it has checked which one it has. That stops us from showing
"0 problems" for a site we never opened.

**Why the web address?** The chosen college is stored after the `#`, as in `/#howard`. People can
share a link to one college, and the browser's Back button works.

**Why move the focus?** When you pick a college, `CollegeReport.tsx` moves the keyboard position to
the new report. Otherwise a screen reader user would not know that anything changed.

## 3. The tests

- **Unit tests** (`npm test`) check the counting rules, and that every problem in the latest scan
  has a plain-English explanation.
- **Browser tests** (`npm run test:e2e`) use the site with a keyboard, check it on a small phone
  screen, and run axe-core on our own pages.

GitHub runs both on every pull request.

## Good first changes

1. **Record a keyboard test.** Follow the instructions at the top of `src/data/keyboard-tests.ts`.
2. **Rewrite an explanation** in `src/explanations.ts` in your own words.
3. **Add a sixth college** in `scanner/colleges.ts` and `src/data/keyboard-tests.ts`, then scan again.
