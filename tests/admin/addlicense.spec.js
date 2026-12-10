import { test, expect } from '@playwright/test';
import { faker } from '@faker-js/faker';

test('Add and verify License', async ({ page }) => {
  const licenseName = `Professional ${faker.lorem.words(4)}`;

  await page.goto('/web/index.php/auth/login', { waitUntil: 'domcontentloaded' });

  await page.getByRole('textbox', { name: 'Username' }).fill(process.env.APP_USERNAME);
  await page.getByRole('textbox', { name: 'Password' }).fill(process.env.APP_PASSWORD);
  await page.getByRole('button', { name: 'Login' }).click();
  await expect(page.getByRole('heading', { name: 'Dashboard' })).toBeVisible();

  await page.getByRole('link', { name: 'Admin' }).click();
  await page.getByText('Qualifications', { exact: true }).click();
  await page.getByRole('menuitem', { name: 'Licenses' }).click();

  await expect(page.getByRole('heading', { name: 'Licenses' })).toBeVisible();
  await page.getByRole('button', { name: 'Add' }).click();
  await expect(page.getByRole('heading', { name: 'Add License' })).toBeVisible();

  await page.locator('form input').first().fill(licenseName);
  await page.getByRole('button', { name: 'Save' }).click();

  await expect(page.getByRole('heading', { name: 'Licenses' })).toBeVisible();
  await expect(page.getByRole('cell', { name: licenseName, exact: true })).toBeVisible();
});
