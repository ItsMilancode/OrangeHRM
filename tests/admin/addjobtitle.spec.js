import { test, expect } from '@playwright/test';
import { faker } from '@faker-js/faker';

test('Add Job Title', async ({ page }) => {
    await page.goto('/web/index.php/auth/login');
    await page.locator('//input[@name = "username"]').click();
    await page.locator('//input[@name = "username"]').fill(process.env.App_Username);
    await page.locator('//input[@name = "password"]').click();
    await page.locator('//input[@name = "password"]').fill(process.env.App_Password);
    await page.locator('//button[@type="submit"]').click();

    await expect(page.locator('//h6[text()="Dashboard"]')).toBeVisible();

    await page.locator('//a[@class="oxd-main-menu-item" and @href="/web/index.php/admin/viewAdminModule"]').click();
    await page.locator('//span[text()="Job " and @class="oxd-topbar-body-nav-tab-item"]').click();
    await page.locator('//a[@class="oxd-topbar-body-nav-tab-link" and text()="Job Titles"]').click();
    await page.locator('//button[@class="oxd-button oxd-button--medium oxd-button--secondary" ]').click();
    await expect(page.locator('//h6[text()="Add Job Title"]')).toBeVisible();
    await page.locator('//*[@id="app"]/div[1]/div[2]/div[2]/div/div/form/div[1]/div/div[2]/input').click();
    await page.locator('//*[@id="app"]/div[1]/div[2]/div[2]/div/div/form/div[1]/div/div[2]/input').fill(faker.person.jobTitle());
    await page.locator('//button[@class="oxd-button oxd-button--medium oxd-button--secondary orangehrm-left-space"]').click();



});