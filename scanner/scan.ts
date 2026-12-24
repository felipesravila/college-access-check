// Opens each college's home page in a real browser, runs the axe-core
// accessibility checks on it, and saves the results for the website.
// Run it on your computer with: npm run scan

import { writeFile } from 'node:fs/promises';
import { AxeBuilder } from '@axe-core/playwright';
import { chromium, type Browser } from '@playwright/test';
import axe from 'axe-core';
import type { College, CollegeResult, ScanReport } from '../src/types.ts';
import { colleges } from './colleges.ts';
import { summarize } from './summarize.ts';

// WCAG 2.1 level A and AA: the level the federal rule asks for.
const wcagTags = ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'];

const outputFile = new URL('../src/data/results.json', import.meta.url);

async function scanCollege(browser: Browser, college: College): Promise<CollegeResult> {
  const scannedAt = new Date().toISOString();
  const context = await browser.newContext({ viewport: { width: 1280, height: 800 } });

  try {
    const page = await context.newPage();
    const response = await page.goto(college.url, {
      waitUntil: 'domcontentloaded',
      timeout: 45_000,
    });

    // A blocked visit still shows a page. Scanning that page would say nothing
    // about the college's site, so we stop and record the reason instead.
    if (!response?.ok()) {
      throw new Error(`The site answered with status ${response?.status() ?? 'unknown'}.`);
    }

    // Wait for images and scripts too, but do not give up on the whole page
    // because one slow file (an ad or a tracker, for example) never finishes.
    await page.waitForLoadState('load', { timeout: 20_000 }).catch(() => {});
    // Give menus and banners that appear late a moment to show up.
    await page.waitForTimeout(3_000);

    const results = await new AxeBuilder({ page }).withTags(wcagTags).analyze();

    return {
      ...college,
      status: 'scanned',
      scannedAt,
      finalUrl: page.url(),
      pageTitle: await page.title(),
      ...summarize(results),
    };
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error);
    return { ...college, status: 'could-not-scan', scannedAt, reason: message.split('\n')[0] };
  } finally {
    await context.close();
  }
}

const browser = await chromium.launch();
const report: ScanReport = { axeVersion: axe.version, colleges: [] };

// One college at a time, one page each, to go easy on their servers.
for (const college of colleges) {
  const result = await scanCollege(browser, college);
  report.colleges.push(result);
  console.log(
    result.status === 'scanned'
      ? `${college.name}: ${result.problems.length} failed, ${result.checksPassed} passed ("${result.pageTitle}")`
      : `${college.name}: could not scan. ${result.reason}`,
  );
}

await browser.close();
await writeFile(outputFile, JSON.stringify(report, null, 2) + '\n');

if (report.colleges.every((college) => college.status === 'could-not-scan')) {
  console.error('No college could be scanned.');
  process.exitCode = 1;
}
