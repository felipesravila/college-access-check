import { AxeBuilder } from '@axe-core/playwright';
import { expect, test } from '@playwright/test';
import { colleges } from '../scanner/colleges.ts';

test('picking a college with the keyboard shows its report', async ({ page }) => {
  await page.goto('/');
  const last = colleges[colleges.length - 1];

  await page.getByRole('link', { name: last.name }).focus();
  await page.keyboard.press('Enter');

  await expect(page.getByRole('heading', { level: 2, name: last.name })).toBeFocused();
});

test('a link to one college opens that college, and Back returns to the previous one', async ({
  page,
}) => {
  await page.goto(`/#${colleges[1].id}`);
  await expect(page.getByRole('article', { name: colleges[1].name })).toBeVisible();

  await page.getByRole('link', { name: colleges[2].name }).click();
  await expect(page.getByRole('article', { name: colleges[2].name })).toBeVisible();

  await page.goBack();
  await expect(page.getByRole('article', { name: colleges[1].name })).toBeVisible();
});

test('the page does not scroll sideways on a small phone', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 700 });

  for (const college of colleges) {
    await page.goto(`/#${college.id}`);
    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
    );
    expect(overflow, college.name).toBe(0);
  }
});

// A site that checks other sites has to pass the same checks itself.
for (const college of colleges) {
  test(`our own page passes the automated checks: ${college.name}`, async ({ page }) => {
    await page.goto(`/#${college.id}`);
    const { violations } = await new AxeBuilder({ page }).analyze();
    expect(violations.map((violation) => violation.id)).toEqual([]);
  });
}
