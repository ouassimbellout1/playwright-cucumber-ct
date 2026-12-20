import { createBdd } from 'playwright-bdd';
import { expect } from '@playwright/test';

const { Given, When, Then } = createBdd();

Given('the Angular counter is open', async ({ page }) => page.goto('/'));
When('I increment the counter', async ({ page }) => page.getByRole('button').click());
Then('the counter displays {int}', async ({ page }, count: number) => {
  await expect(page.getByRole('button')).toHaveText(`Count: ${count}`);
});
