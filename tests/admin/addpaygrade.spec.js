import { test, expect } from '@playwright/test';
import { faker } from '@faker-js/faker';
import loginData from '../../testdata/logindata/logindata.json';
import payGradeData from '../../testdata/paygradedata/paygradedata.json';

test('Add and verify Pay Grade', async ({ page }) => {
  test.setTimeout(120000);
  const payGradeName = `Pay Grade ${faker.person.jobType()}`;

  await page.goto('/web/index.php/auth/login', { waitUntil: 'domcontentloaded' });

  await page.getByRole('textbox', { name: 'Username' }).fill(process.env.APP_USERNAME);
  await page.getByRole('textbox', { name: 'Password' }).fill(process.env.APP_PASSWORD);
  await page.getByRole('button', { name: 'Login' }).click();
  await expect(page.getByRole('heading', { name: 'Dashboard' })).toBeVisible();

  await page.getByRole('link', { name: 'Admin' }).click();
  await page.getByText('Job', { exact: true }).click();
  await page.getByRole('menuitem', { name: 'Pay Grades' }).click();

  await expect(page.getByRole('heading', { name: 'Pay Grades' })).toBeVisible();
  await page.getByRole('button', { name: 'Add' }).click();
  await expect(page.getByRole('heading', { name: 'Add Pay Grade' })).toBeVisible();

  await page.locator('form input').fill(payGradeName);
  await page.getByRole('button', { name: 'Save' }).click();

  await expect(page.getByRole('heading', { name: 'Edit Pay Grade' })).toBeVisible();
  await page.getByRole('button', { name: 'Cancel' }).click();
  await expect(page.getByRole('heading', { name: 'Pay Grades' })).toBeVisible();
  await expect(page.getByRole('cell', { name: payGradeName })).toBeVisible();
});
