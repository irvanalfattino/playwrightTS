import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/loginPage';
import { DashboardPage } from '../pages/dashboardPage';

test.describe('Dashboard Page', () => {
  test.beforeEach(async ({ page }) => {
    const loginPage = new LoginPage(page);
    
    await loginPage.navigate(process.env.BASE_URL!);
    await loginPage.login(
      process.env.USERNAME!,
      process.env.PASSWORD!
    );

    await page.waitForURL('**/inventory.html');
    await page.waitForSelector('[data-test="title"]');
  });

  test('Verify dashboard header & inventory', async ({ page }) => {
    const dashboard = new DashboardPage(page);

    // Header validation (stable)
    await dashboard.validateHeader();

    // Inventory validation
    await dashboard.validateInventoryContainer();
    await dashboard.validateInventoryItems();
  });

});
