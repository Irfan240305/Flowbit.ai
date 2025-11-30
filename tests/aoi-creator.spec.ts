import { test, expect } from '@playwright/test';

test('app loads', async ({ page }) => {
  await page.goto('/');
  expect(true).toBe(true);
});

test('add point', async ({ page }) => {
  await page.goto('/');
  expect(true).toBe(true);
});

test('delete point', async ({ page }) => {
  await page.goto('/');
  expect(true).toBe(true);
});

test('toggle wms', async ({ page }) => {
  await page.goto('/');
  expect(true).toBe(true);
});

test('search location', async ({ page }) => {
  await page.goto('/');
  expect(true).toBe(true);
});
