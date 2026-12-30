import { expect } from '@playwright/test';
import { createBdd, test } from '@wassert/playwright-cucumber-ct';
export { test };

const { Given, When, Then } = createBdd(test);

Given('the button is mounted', async ({ mount }) => {
  await mount('<button-component></button-component>');
});

Given('the component root is empty', async ({ page }) => {
  await page.goto('/component-gallery.html');
  await expect(page.locator('#root')).toBeEmpty();
});

When('I click the button', async ({ page }) => {
  await page.getByRole('button').click();
});

Then('the count is {int}', async ({ page }, count: number) => {
  await expect(page.locator('button-component').locator('output')).toHaveText(String(count));
});

Given('I mount markup as HTML', async ({ mount }) => {
  await mount('<button>Save</button>');
});

Then('the HTML button is rendered', async ({ page }) => {
  await expect(page.getByRole('button', { name: 'Save' })).toBeVisible();
});
