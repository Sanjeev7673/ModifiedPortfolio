import { test, expect } from '@playwright/test';

test('LeetCode section renders only live payload values', async ({ page }) => {
  await page.route('**/api/leetcode', route => route.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify({
    rank: 123456, solved: { easy: 10, medium: 20, hard: 3 }, totals: { easy: 900, medium: 1900, hard: 800 },
    activeDays: 42, currentStreak: 5, calendar: {}, badges: [], fetchedAt: '2026-12-09T00:00:00.000Z'
  }) }));
  await page.goto('/');
  const section = page.locator('#coding-profile');
  await expect(section.getByText('Current streak')).toBeVisible();
  await expect(section.getByText('5', { exact: true })).toBeVisible();
  await expect(section.getByText('123,456')).toBeVisible();
  await expect(section.getByText('10 / 900')).toBeVisible();
  await expect(section.getByText('20 / 1,900')).toBeVisible();
  await expect(section.getByText('3 / 800')).toBeVisible();
  await expect(section.getByText(/snapshot/i)).toHaveCount(0);
});

test('LeetCode failure shows unavailable state without snapshot values', async ({ page }) => {
  await page.route('**/api/leetcode', route => route.fulfill({ status: 503, contentType: 'application/json', body: JSON.stringify({ error: 'Live data temporarily unavailable' }) }));
  await page.goto('/');
  const section = page.locator('#coding-profile');
  await expect(section.getByText('Live data temporarily unavailable.')).toBeVisible();
  await expect(section.getByText(/265,595|151 \/ 979|71|436|snapshot/i)).toHaveCount(0);
});

test('LeetCode loading state contains no previous profile values', async ({ page }) => {
  await page.route('**/api/leetcode', route => new Promise(() => {}));
  await page.goto('/');
  const section = page.locator('#coding-profile');
  await expect(section.getByLabel('Loading live LeetCode data')).toBeVisible();
  await expect(section.getByText(/265,595|151 \/ 979|71|436|snapshot/i)).toHaveCount(0);
});

test('LeetCode partial response shows only available fields', async ({ page }) => {
  await page.route('**/api/leetcode', route => route.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify({ solved: { easy: 17 }, currentStreak: 2 }) }));
  await page.goto('/');
  const section = page.locator('#coding-profile');
  await expect(section.getByText('Current streak')).toBeVisible();
  await expect(section.getByText('2', { exact: true })).toBeVisible();
  await expect(section.getByText('17', { exact: true }).first()).toBeVisible();
  await expect(section.getByText('Global rank')).toHaveCount(0);
  await expect(section.getByText('Medium')).toHaveCount(0);
  await expect(section.getByText('Hard')).toHaveCount(0);
});
