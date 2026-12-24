# College Access Check

Can a student with a disability use their community college's website?

College Access Check runs automated accessibility checks on the home pages of five Maryland
community colleges and explains the problems in plain English.

Built by [Felipe Avila](https://felipesravila.github.io/) with AI assistance (Claude Code).

## What it does

- Opens each college's home page in a real browser and runs the
  [axe-core](https://github.com/dequelabs/axe-core) checks for WCAG 2.1 levels A and AA.
- Shows how many checks passed, what failed, and who each problem can affect.
- Has a place for a keyboard test done by a person, because automated tools miss many problems.

## What it does not do

- It does not prove that a website is accessible, or that it breaks the law.
- It checks one page per college, on a desktop-size screen, on the date shown.
- When a site cannot be opened by the scanner, it says so. It does not guess a result.

## Built with

React, TypeScript, Vite, Playwright, axe-core, Vitest and GitHub Actions.

## Run it on your computer

You need [Node.js](https://nodejs.org/) 22.18 or newer.

```sh
npm install
npm run dev
```

| Command | What it does |
| --- | --- |
| `npm run dev` | Starts the website while you work on it |
| `npm run scan` | Scans the colleges again and saves the results |
| `npm test` | Tests the scanner's logic and the data |
| `npm run test:e2e` | Tests the website in a real browser |

Before the first `scan` or `test:e2e`, run `npx playwright install chromium` once.

You can also scan on GitHub: **Actions** > **Scan colleges** > **Run workflow**.

[How it works](docs/how-it-works.md) explains the code step by step.
