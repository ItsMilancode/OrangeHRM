import { test, expect } from '@playwright/test';
import { faker } from '@faker-js/faker';

test('Add and verify Job Category', async ({ page }) => {
  const jobCategoryName = `Job Category ${faker.string.alphanumeric(8)}`;

  await page.goto('/web/index.php/auth/login', { waitUntil: 'domcontentloaded' });

  await page.getByRole('textbox', { name: 'Username' }).fill(process.env.APP_USERNAME);
  await page.getByRole('textbox', { name: 'Password' }).fill(process.env.APP_PASSWORD);
  await page.getByRole('button', { name: 'Login' }).click();
  await expect(page.getByRole('heading', { name: 'Dashboard' })).toBeVisible();

  await page.getByRole('link', { name: 'Admin' }).click();
  await page.getByText('Job', { exact: true }).click();
  await page.getByRole('menuitem', { name: 'Job Categories' }).click();

  await expect(page.getByRole('heading', { name: 'Job Categories' })).toBeVisible();
  await page.getByRole('button', { name: 'Add' }).click();
  await expect(page.getByRole('heading', { name: 'Add Job Category' })).toBeVisible();

  await page.locator('form input').fill(jobCategoryName);
  await page.getByRole('button', { name: 'Save' }).click();

  await expect(page.getByRole('heading', { name: 'Job Categories' })).toBeVisible();
  await expect(page.getByRole('cell', { name: jobCategoryName, exact: true })).toBeVisible();
});
