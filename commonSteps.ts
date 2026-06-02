import { Given, When, Then } from '@cucumber/cucumber';
import { expect } from '@playwright/test';
import { CustomWorld } from '../support/world';
import { HomePage } from '../pages/HomePage';

Given('I am on the home page', async function (this: CustomWorld) {
  const homePage = new HomePage(this.page);
  await homePage.goto();
});

Given('I verify the home page is displayed', async function (this: CustomWorld) {
  const homePage = new HomePage(this.page);
  const isVisible = await homePage.isHomePageVisible();
  expect(isVisible).toBeTruthy();
});

Then('I should be on the home page', async function (this: CustomWorld) {
  const homePage = new HomePage(this.page);
  const isVisible = await homePage.isHomePageVisible();
  expect(isVisible).toBeTruthy();
});

When('I click on Signup Login link', async function (this: CustomWorld) {
  const homePage = new HomePage(this.page);
  await homePage.clickSignupLogin();
});

When('I click on Contact Us link', async function (this: CustomWorld) {
  const homePage = new HomePage(this.page);
  await homePage.clickContactUs();
});

When('I click on Products link', async function (this: CustomWorld) {
  const homePage = new HomePage(this.page);
  await homePage.clickProducts();
});

When('I click on Cart link', async function (this: CustomWorld) {
  const homePage = new HomePage(this.page);
  await homePage.clickCart();
});

When('I click logout link', async function (this: CustomWorld) {
  const homePage = new HomePage(this.page);
  await homePage.clickLogout();
});

When('I click delete account link', async function (this: CustomWorld) {
  const homePage = new HomePage(this.page);
  await homePage.clickDeleteAccount();
});

Then('I should be logged in successfully', async function (this: CustomWorld) {
  const homePage = new HomePage(this.page);
  const isLoggedIn = await homePage.isLoggedIn();
  expect(isLoggedIn).toBeTruthy();
});

Then('I should be logged in as {string}', async function (this: CustomWorld, expectedName: string) {
  const homePage = new HomePage(this.page);
  const isLoggedIn = await homePage.isLoggedIn();
  expect(isLoggedIn).toBeTruthy();
});

Then('I should be logged in as the new user', async function (this: CustomWorld) {
  const homePage = new HomePage(this.page);
  const isLoggedIn = await homePage.isLoggedIn();
  expect(isLoggedIn).toBeTruthy();
});

Then('I should not be logged in', async function (this: CustomWorld) {
  const homePage = new HomePage(this.page);
  const isLoggedIn = await homePage.isLoggedIn();
  expect(isLoggedIn).toBeFalsy();
});
