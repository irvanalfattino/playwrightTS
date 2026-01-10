import type { Locator, Page } from '@playwright/test';
import { expect } from '@playwright/test';

export class DashboardPage {
  readonly page: Page;

  // Header & Menu
  readonly titleHeader: Locator;
  readonly swagLabsText: Locator;
  readonly openMenuButton: Locator;
  readonly secondaryHeader: Locator;
  readonly cartLink: Locator;

  // Inventory
  readonly inventoryContainer: Locator;
  readonly inventoryItems: Locator;
  readonly addToCartButtons: Locator;

  constructor(page: Page) {
    this.page = page;

    // Header
    this.titleHeader = page.locator('[data-test="title"]');
    this.swagLabsText = page.getByText('Swag Labs');
    this.openMenuButton = page.getByRole('button', { name: 'Open Menu' });
    this.secondaryHeader = page.locator('[data-test="secondary-header"]');
    this.cartLink = page.locator('[data-test="shopping-cart-link"]');

    // Inventory
    this.inventoryContainer = page.locator('[data-test="inventory-container"]');
    this.inventoryItems = page.locator('[data-test="inventory-item"]');
    this.addToCartButtons = page.getByRole('button', { name: 'Add to cart' });
  }

  // ===== Header =====
  async validateHeader() {
    await expect(this.swagLabsText).toBeVisible();
    await expect(this.titleHeader).toBeVisible();
  }

  // ===== Menu & Cart =====
  async openMenu() {
    await this.openMenuButton.click();
  }

  async openCart() {
    await this.cartLink.click();
  }

  async clickSecondaryHeader() {
    await this.secondaryHeader.click();
  }

  // ===== Inventory =====
  async validateInventoryContainer() {
    await expect(this.inventoryContainer).toBeVisible();
  }

  async validateInventoryItems() {
    await expect(this.inventoryItems).toHaveCount(6);
    await expect(this.addToCartButtons).toHaveCount(6);
  }

}
