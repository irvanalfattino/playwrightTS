import type { Locator, Page } from "@playwright/test";

export class DashboardPage {
	readonly page: Page;
	readonly titleHeader: Locator;
	readonly inventoryList: Locator;

	constructor(page: Page) {
		this.page = page;
		this.titleHeader = page.locator('[data-test="title"]');
		this.inventoryList = page.locator('[data-test="inventory-list"]');
	}

	async getHeaderText() {
		return await this.titleHeader.textContent();
	}
}
