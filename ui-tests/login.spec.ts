
import { test, expect } from '@playwright/test';

test('basic page load', async ({ page }) => {
  await page.goto('https://example.com');
  await expect(page).toHaveTitle(/Example/);
});

test('open dummy json img docs', async ({ page }) => {
  await page.goto('https://dummyjson.com/');
  await page.locator('button:has-text("Sure, allow")').click();
  await expect(page.locator('a[class="logo-title"]:has-text("DummyJSON")')).toBeVisible();
  await page.locator('(//a[@href="/docs"])[1]').click();
  await expect(page).toHaveURL('https://dummyjson.com/docs');
  await page.locator('(//a[@href="/docs/image"])[1]').click();
  await expect(page).toHaveURL('https://dummyjson.com/docs/image');
  await expect(page.locator('h1:has-text("Image - Docs")')).toBeVisible();
});