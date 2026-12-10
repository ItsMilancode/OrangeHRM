import { test, expect } from '@playwright/test';
import { faker } from '@faker-js/faker';

test('Add and verify Buzz post', async ({ page }) => {
  const postId = Date.now().toString();
  const postText = `Playwright Test Post ${postId} ${faker.lorem.words(8)}`;

  await page.goto('/web/index.php/auth/login', { waitUntil: 'domcontentloaded' });

  await page.getByRole('textbox', { name: 'Username' }).fill(process.env.APP_USERNAME);
  await page.getByRole('textbox', { name: 'Password' }).fill(process.env.APP_PASSWORD);
  await page.getByRole('button', { name: 'Login' }).click();
  await expect(page.getByRole('heading', { name: 'Dashboard' })).toBeVisible();

  await page.getByRole('link', { name: 'Buzz' }).click();
  const postComposer = page.getByPlaceholder("What's on your mind?");
  await postComposer.fill(postText);
  await page.getByRole('button', { name: 'Post', exact: true }).click();

  const createdPost = page
    .locator('.orangehrm-buzz-post-body-text')
    .filter({ hasText: postId })
    .first();
  await expect(createdPost).toContainText('Playwright Test Post');
});
