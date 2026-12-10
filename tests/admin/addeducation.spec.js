import { test, expect } from '@playwright/test';
import { faker } from '@faker-js/faker';

test('Add and verify Education', async ({ page }) => {
  const educationName = faker.lorem.word();

  await page.goto('/web/index.php/auth/login', { waitUntil: 'domcontentloaded' });

  await page.getByRole('textbox', { name: 'Username' }).fill(process.env.APP_USERNAME);
  await page.getByRole('textbox', { name: 'Password' }).fill(process.env.APP_PASSWORD);
  await page.getByRole('button', { name: 'Login' }).click();
  await expect(page.getByRole('heading', { name: 'Dashboard' })).toBeVisible();

  await page.getByRole('link', { name: 'Admin' }).click();
  await page.getByText('Qualifications', { exact: true }).click();
  await page.getByRole('menuitem', { name: 'Education' }).click();

  await expect(page.getByRole('heading', { name: 'Education' })).toBeVisible();
  await page.getByRole('button', { name: 'Add' }).click();
  await expect(page.getByRole('heading', { name: 'Add Education' })).toBeVisible();

  await page.locator('form input').first().fill(educationName);
  await page.getByRole('button', { name: 'Save' }).click();

  await expect(page.getByRole('heading', { name: 'Education' })).toBeVisible();
  await expect(page.getByRole('cell', { name: educationName, exact: true })).toBeVisible();
});
