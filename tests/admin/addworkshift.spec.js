import { test, expect } from '@playwright/test';
import { faker } from '@faker-js/faker';

test('Add and verify Work Shift', async ({ page }) => {
  const workShiftName = `Work Shift ${faker.string.alpha({ length: 5 })}`;

  await page.goto('/web/index.php/auth/login', { waitUntil: 'domcontentloaded' });

  await page.getByRole('textbox', { name: 'Username' }).fill(process.env.APP_USERNAME);
  await page.getByRole('textbox', { name: 'Password' }).fill(process.env.APP_PASSWORD);
  await page.getByRole('button', { name: 'Login' }).click();
  await expect(page.getByRole('heading', { name: 'Dashboard' })).toBeVisible();

  await page.getByRole('link', { name: 'Admin' }).click();
  await page.getByText('Job', { exact: true }).click();
  await page.getByRole('menuitem', { name: 'Work Shifts' }).click();

  await expect(page.getByRole('heading', { name: 'Work Shifts' })).toBeVisible();
  await page.getByRole('button', { name: 'Add' }).click();
  await expect(page.getByRole('heading', { name: 'Add Work Shift' })).toBeVisible();

  await page.locator('form input').first().fill(workShiftName);
  await page.getByPlaceholder('hh:mm').nth(0).fill('09:00 AM');
  await page.getByPlaceholder('hh:mm').nth(1).fill('05:00 PM');
  await page.getByRole('button', { name: 'Save' }).click();

  await expect(page.getByRole('heading', { name: 'Work Shifts' })).toBeVisible();
  await expect(page.getByRole('cell', { name: workShiftName, exact: true })).toBeVisible();
});
