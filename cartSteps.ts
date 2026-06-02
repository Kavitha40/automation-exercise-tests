import { When, Then } from '@cucumber/cucumber';
import { expect } from '@playwright/test';
import { CustomWorld } from '../support/world';
import { CartPage } from "../Pages/CartPage.ts";

Then('the cart should have {int} item(s)', async function (this: CustomWorld, expectedCount: number) {
  const cartPage = new CartPage(this.page);
  await cartPage.goto();
  const actualCount = await cartPage.getCartItemCount();
  expect(actualCount).toBe(expectedCount);
});

Then('I should see {int} products in cart', async function (this: CustomWorld, expectedCount: number) {
  const cartPage = new CartPage(this.page);
  const actualCount = await cartPage.getCartItemCount();
  expect(actualCount).toBe(expectedCount);
});

Then('the cart should be empty', async function (this: CustomWorld) {
  const cartPage = new CartPage(this.page);
  // Wait a moment for the cart to update
  await this.page.waitForTimeout(1000);
  const isEmpty = await cartPage.isCartEmpty();
  expect(isEmpty).toBeTruthy();
});

When('I remove first product from cart', async function (this: CustomWorld) {
  const cartPage = new CartPage(this.page);
  await cartPage.removeProduct(0);
});

Then('the product quantity should be {int}', async function (this: CustomWorld, expectedQuantity: number) {
  // Find the quantity in the cart
  const quantityText = await this.page.locator('.cart_quantity button').first().textContent();
  const actualQuantity = parseInt(quantityText || '0', 10);
  expect(actualQuantity).toBe(expectedQuantity);
});

When('I click proceed to checkout', async function (this: CustomWorld) {
  const cartPage = new CartPage(this.page);
  await cartPage.proceedToCheckout();
});

Then('I should see register login option', async function (this: CustomWorld) {
  // Check for the modal that appears for non-logged in users
  const modalVisible = await this.page.locator('.modal-body').isVisible();
  expect(modalVisible).toBeTruthy();
});
