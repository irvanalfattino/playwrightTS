import { test } from "@playwright/test";
import { DashboardPage } from "../pages/dashboardPage";
import { LoginPage } from "../pages/loginPage";

test.describe("Dashboard Page", () => {
	test.beforeEach(async ({ page }) => {
		const baseUrl = process.env.BASE_URL;
		const username = process.env.USERNAME;
		const password = process.env.PASSWORD;

		if (!baseUrl || !username || !password) {
			throw new Error("Missing required environment variables");
		}

		const loginPage = new LoginPage(page);

		await loginPage.navigate(baseUrl);
		await loginPage.login(username, password);

		await page.waitForURL("**/inventory.html");
		await page.waitForSelector('[data-test="title"]');
	});

	test("Verify dashboard header & inventory", async ({ page }) => {
		const dashboard = new DashboardPage(page);

		// Header validation
		await dashboard.validateHeader();

		// Inventory validation
		await dashboard.validateInventoryContainer();
		await dashboard.validateInventoryItems();
	});
});
