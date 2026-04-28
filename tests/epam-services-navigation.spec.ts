import { test, expect } from '@playwright/test';

/**
 * Test Suite: EPAM Website Navigation
 * Description: Verify navigation to Client Work page through Services menu
 * Generated: 2024-04-28
 */

test.describe('EPAM Website - Services Navigation', () => {

  test('should navigate to Client Work page via Services menu', async ({ page }) => {
    // Step 1: Navigate to EPAM homepage
    await page.goto('https://www.epam.com/');
    await page.waitForLoadState('networkidle');

    // Step 2: Click Services menu in header (desktop navigation)
    await page.getByRole('link', { name: 'Services' }).nth(1).click();

    // Step 3: Click "Explore Our Client Work" link
    await page.getByRole('link', { name: 'Explore Our Client Work' }).click();
    await page.waitForLoadState('networkidle');

    // Step 4: Verify "Client Work" text is visible on the page
    await expect(page.getByText('Client Work')).toBeVisible();

    // Additional verification: Check URL contains expected path
    expect(page.url()).toContain('client-work');

    // Optional: Verify page title
    await expect(page).toHaveTitle(/Client Work/);
  });

});
