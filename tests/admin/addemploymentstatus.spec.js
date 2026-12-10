import { test, expect } from '@playwright/test';
import { faker } from '@faker-js/faker';
import loginData from '../../testdata/logindata/logindata.json';
import employmentStatusData from '../../testdata/employmentstatusdata/employmentstatusdata.json';

test('Add and verify Employment Status', async ({ page }) => {
  test.setTimeout(120000);
  const employmentStatusName = `${employmentStatusData.statusPrefix} ${faker.person.jobType()}`;

  await page.goto('/web/index.php/auth/login', { waitUntil: 'domcontentloaded' });

  await page.getByRole('textbox', { name: 'Username' }).fill(process.env.APP_USERNAME);
  await page.getByRole('textbox', { name: 'Password' }).fill(process.env.APP_PASSWORD);
  await page.getByRole('button', { name: 'Login' }).click();
  await expect(page.getByRole('heading', { name: 'Dashboard' })).toBeVisible();

  await page.getByRole('link', { name: 'Admin' }).click();
  await page.getByText('Job', { exact: true }).click();
  await page.getByRole('menuitem', { name: 'Employment Status' }).click();

  await expect(page.getByRole('heading', { name: 'Employment Status' })).toBeVisible();
  await page.getByRole('button', { name: 'Add' }).click();
  await expect(page.getByRole('heading', { name: 'Add Employment Status' })).toBeVisible();

  await page.locator('form input').fill(employmentStatusName);
  await page.getByRole('button', { name: 'Save' }).click();

  await expect(page.getByText(employmentStatusName, { exact: true })).toBeVisible();
});
