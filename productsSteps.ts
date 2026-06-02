import { When, Then } from '@cucumber/cucumber';
import { expect } from '@playwright/test';
import { CustomWorld } from '../support/world';
import { ProductsPage } from '../pages/ProductsPage.ts';

Then('I should see the products page', async function (this: CustomWorld) {
  const productsPage = new ProductsPage(this.page);
  const isVisible = await productsPage.isProductsPageVisible();
  expect(isVisible).toBeTruthy();
});

Then('I should see list of products', async function (this: CustomWorld) {
  const productsPage = new ProductsPage(this.page);
  const productCount = await productsPage.getProductCount();
  expect(productCount).toBeGreaterThan(0);
});

When('I search for product {string}', async function (this: CustomWorld, productName: string) {
  const productsPage = new ProductsPage(this.page);
  await productsPage.searchProduct(productName);
});

Then('I should see searched products header', async function (this: CustomWorld) {
  const productsPage = new ProductsPage(this.page);
  const isVisible = await productsPage.isSearchResultsVisible();
  expect(isVisible).toBeTruthy();
});

Then('I should see products related to {string}', async function (
  this: CustomWorld,
  searchTerm: string
) {
  const productsPage = new ProductsPage(this.page);
  const productCount = await productsPage.getProductCount();
  expect(productCount).toBeGreaterThan(0);
});

When('I click view product for first item', async function (this: CustomWorld) {
  const productsPage = new ProductsPage(this.page);
  await productsPage.viewFirstProduct();
});

Then('I should see product detail page', async function (this: CustomWorld) {
  // Wait for product detail page to load
  await this.page.waitForSelector('.product-information', { timeout: 10000 });
  const isVisible = await this.page.locator('.product-information').isVisible();
  expect(isVisible).toBeTruthy();
});

Then('I should see product name', async function (this: CustomWorld) {
  const productsPage = new ProductsPage(this.page);
  const productName = await productsPage.getProductName();
  expect(productName.length).toBeGreaterThan(0);
});

Then('I should see product price', async function (this: CustomWorld) {
  const productsPage = new ProductsPage(this.page);
  const productPrice = await productsPage.getProductPrice();
  expect(productPrice).toContain('Rs.');
});

Then('I should see product category', async function (this: CustomWorld) {
  const categoryText = await this.page.locator('.product-information p').first().textContent();
  expect(categoryText).toBeTruthy();
});

When('I set product quantity to {int}', async function (this: CustomWorld, quantity: number) {
  const productsPage = new ProductsPage(this.page);
  await productsPage.setQuantity(quantity);
  this.testData.expectedQuantity = quantity;
});

When('I add product to cart', async function (this: CustomWorld) {
  const productsPage = new ProductsPage(this.page);
  await productsPage.addToCart();
});

When('I add first product to cart', async function (this: CustomWorld) {
  const productsPage = new ProductsPage(this.page);
  await productsPage.addFirstProductToCart();
});

When('I add second product to cart', async function (this: CustomWorld) {
  // Hover over second product
  const secondProduct = this.page.locator('.product-image-wrapper').nth(1);
  await secondProduct.hover();
  
  // Click Add to Cart
  const addButton = secondProduct.locator('.add-to-cart');
  await addButton.click();
});

When('I click continue shopping', async function (this: CustomWorld) {
  const productsPage = new ProductsPage(this.page);
  await productsPage.clickContinueShopping();
});

When('I click view cart', async function (this: CustomWorld) {
  const productsPage = new ProductsPage(this.page);
  await productsPage.clickViewCart();
});
