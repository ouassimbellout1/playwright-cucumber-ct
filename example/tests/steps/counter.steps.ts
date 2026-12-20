import { createBdd } from 'playwright-bdd';

const { Given, When, Then } = createBdd();

Given('the counter component is open', async ({ page }) => {
  await page.goto('/');
});

When('I increment the counter', async ({ page }) => {
  await page.getByRole('button', { name: 'Increment' }).click();
});

Then('the counter displays {int}', async ({ page }, count: number) => {
  await page.getByText(`Count: ${count}`).waitFor();
});
