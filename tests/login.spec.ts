import { expect, test } from "@playwright/test";
import { DashboardPage } from "../pages/dashboardPage";
import { LoginPage } from "../pages/loginPage";

test("Login and verify dashboard", async ({ page }) => {
	const loginPage = new LoginPage(page);
	const dashboard = new DashboardPage(page);

	await loginPage.navigate();
	await loginPage.login("standard_user", "secret_sauce");
	await expect(page).toHaveURL(/inventory.html/);
	await expect(dashboard.titleHeader).toBeVisible();
});
