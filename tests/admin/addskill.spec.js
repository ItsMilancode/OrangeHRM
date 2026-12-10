import { test, expect } from '@playwright/test';
import { faker } from '@faker-js/faker';

test('Add and verify Skill', async ({ page }) => {
  const skillName = `Skill ${faker.string.alpha({ length: 5 })}`;
  const descriptionPrefix = 'Test skill description ';
  const skillDescription = `${descriptionPrefix}${faker.string.alphanumeric(100 - descriptionPrefix.length)}`;

  await page.goto('/web/index.php/auth/login', { waitUntil: 'domcontentloaded' });

  await page.getByRole('textbox', { name: 'Username' }).fill(process.env.APP_USERNAME);
  await page.getByRole('textbox', { name: 'Password' }).fill(process.env.APP_PASSWORD);
  await page.getByRole('button', { name: 'Login' }).click();
  await expect(page.getByRole('heading', { name: 'Dashboard' })).toBeVisible();

  await page.getByRole('link', { name: 'Admin' }).click();
  await page.getByText('Qualifications', { exact: true }).click();
  await page.getByRole('menuitem', { name: 'Skills' }).click();

  await expect(page.getByRole('heading', { name: 'Skills' })).toBeVisible();
  await page.getByRole('button', { name: 'Add' }).click();
  await expect(page.getByRole('heading', { name: 'Add Skill' })).toBeVisible();

  await page.locator('form input').first().fill(skillName);
  const descriptionInput = page.locator('form textarea');
  await descriptionInput.fill(skillDescription);
  await expect(descriptionInput).toHaveValue(skillDescription);
  await page.getByRole('button', { name: 'Save' }).click();

  await expect(page.getByRole('heading', { name: 'Skills' })).toBeVisible();
  await expect(page.getByRole('cell', { name: skillName, exact: true })).toBeVisible();
});
