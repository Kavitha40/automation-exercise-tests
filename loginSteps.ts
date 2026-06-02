import { Given, When, Then } from '@cucumber/cucumber';
import { expect } from '@playwright/test';
import { CustomWorld } from '../support/world';
import { LoginPage } from '../pages/LoginPage.ts';
import { HomePage } from '../pages/HomePage';
import { SignupPage, SignupFormData } from '../pages/SignupPage';
import * as testData from '../test-data/users.json';

// Helper to generate unique email
function generateUniqueEmail(): string {
  const timestamp = Date.now();
  return `testuser_${timestamp}@automation.com`;
}

// Store test user credentials for the scenario
let testUserEmail: string;
let testUserPassword: string;
let testUserName: string;

Given('a registered user exists', async function (this: CustomWorld) {
  // Create a new user for testing
  const homePage = new HomePage(this.page);
  const loginPage = new LoginPage(this.page);
  const signupPage = new SignupPage(this.page);
  
  testUserName = 'Test User';
  testUserEmail = generateUniqueEmail();
  testUserPassword = 'Test@12345';
  
  // Store for later use
  this.testData.userEmail = testUserEmail;
  this.testData.userPassword = testUserPassword;
  this.testData.userName = testUserName;
  
  // Register the user
  await homePage.clickSignupLogin();
  await loginPage.startSignup(testUserName, testUserEmail);
  
  // Fill signup form with minimal data
  const formData: SignupFormData = {
    password: testUserPassword,
    firstName: 'Test',
    lastName: 'User',
    address: '123 Test Street',
    country: 'United States',
    state: 'California',
    city: 'Los Angeles',
    zipcode: '90001',
    mobileNumber: '1234567890'
  };
  
  await signupPage.fillSignupForm(formData);
  await signupPage.clickCreateAccount();
  await signupPage.clickContinue();
  
  // Logout to test login
  await homePage.clickLogout();
});

Then('I should see the login page', async function (this: CustomWorld) {
  const loginPage = new LoginPage(this.page);
  const isVisible = await loginPage.isLoginPageVisible();
  expect(isVisible).toBeTruthy();
});

Then('I should be on the login page', async function (this: CustomWorld) {
  const loginPage = new LoginPage(this.page);
  const isVisible = await loginPage.isLoginPageVisible();
  expect(isVisible).toBeTruthy();
});

When('I login with valid credentials', async function (this: CustomWorld) {
  const loginPage = new LoginPage(this.page);
  const email = this.testData.userEmail || testUserEmail;
  const password = this.testData.userPassword || testUserPassword;
  await loginPage.login(email, password);
});

When('I login with email {string} and password {string}', async function (
  this: CustomWorld,
  email: string,
  password: string
) {
  const loginPage = new LoginPage(this.page);
  await loginPage.login(email, password);
});

When('I login using credentials from test data', async function (this: CustomWorld) {
  const loginPage = new LoginPage(this.page);
  const email = this.testData.userEmail;
  const password = this.testData.userPassword;
  await loginPage.login(email, password);
});

Then('I should see incorrect credentials error', async function (this: CustomWorld) {
  const loginPage = new LoginPage(this.page);
  const isErrorVisible = await loginPage.isLoginErrorVisible();
  expect(isErrorVisible).toBeTruthy();
});
