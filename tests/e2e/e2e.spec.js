import { test, expect } from '@playwright/test';

test.describe('FixMyRide Landing & Authentication E2E Flows', () => {
  
  test('Should load landing page successfully and render primary sections', async ({ page }) => {
    await page.goto('/');

    // Check title/header elements
    await expect(page.locator('h1')).toContainText('Get Back on the Road');
    
    // Check navigation items
    await expect(page.locator('nav')).toBeVisible();
  });

  test('Should navigate to login page and display form controls', async ({ page }) => {
    await page.goto('/login');

    // Confirm form inputs are present
    const emailInput = page.locator('input[type="email"]');
    const passwordInput = page.locator('input[type="password"]');

    await expect(emailInput).toBeVisible();
    await expect(passwordInput).toBeVisible();
  });
});
