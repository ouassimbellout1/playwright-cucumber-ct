import { createBdd } from 'playwright-bdd';
import { expect } from '@playwright/test';

const { Given, When, Then } = createBdd();

Given('the button is mounted', async ({ page }) => {
  await page.locator('#root').evaluate((root) => { root.innerHTML = '<button></button>'; });
});
When('I click the button', async ({ page }) => page.getByRole('button').click());
Then('the button is visible', async ({ page }) => {
  await expect(page.getByRole('button')).toBeVisible();
});
