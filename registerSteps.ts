import { When, Then, DataTable } from '@cucumber/cucumber';
import { expect } from '@playwright/test';
import { CustomWorld } from '../support/world';
import { LoginPage } from '../pages/LoginPage.ts';
import { SignupPage, SignupFormData } from '../pages/SignupPage';
import * as testData from '../test-data/users.json';

// Helper to generate unique email
function generateUniqueEmail(): string {
  const timestamp = Date.now();
  const random = Math.floor(Math.random() * 10000);
  return `testuser_${timestamp}_${random}@automation.com`;
}

When('I enter a new user name and email', async function (this: CustomWorld) {
  const loginPage = new LoginPage(this.page);
  const name = `Test User ${Date.now()}`;
  const email = generateUniqueEmail();
  
  // Store for later verification
  this.testData.userName = name;
  this.testData.userEmail = email;
  
  await loginPage.startSignup(name, email);
});

When('I enter name {string} and existing email {string}', async function (
  this: CustomWorld,
  name: string,
  email: string
) {
  const loginPage = new LoginPage(this.page);
  await loginPage.startSignup(name, email);
});

When('I enter name {string} and generate unique email', async function (
  this: CustomWorld,
  name: string
) {
  const loginPage = new LoginPage(this.page);
  const email = generateUniqueEmail();
  
  this.testData.userName = name;
  this.testData.userEmail = email;
  
  await loginPage.startSignup(name, email);
});

When('I click signup button', async function (this: CustomWorld) {
  // The signup button click is part of startSignup method
  // This step is for clarity in feature files
  await this.page.waitForLoadState('networkidle');
});

Then('I should see the account information form', async function (this: CustomWorld) {
  const signupPage = new SignupPage(this.page);
  const isVisible = await signupPage.isSignupFormVisible();
  expect(isVisible).toBeTruthy();
});

When('I fill in the account details:', async function (this: CustomWorld, dataTable: DataTable) {
  const signupPage = new SignupPage(this.page);
  const data = dataTable.rowsHash();
  
  // Store password for later login
  this.testData.userPassword = data.password;
  
  // Convert month name to number if needed
  const monthMap: Record<string, string> = {
    'January': '1', 'February': '2', 'March': '3', 'April': '4',
    'May': '5', 'June': '6', 'July': '7', 'August': '8',
    'September': '9', 'October': '10', 'November': '11', 'December': '12'
  };
  
  const formData: Partial<SignupFormData> = {
    title: data.title as 'Mr' | 'Mrs',
    password: data.password,
    birthDay: data.day,
    birthMonth: monthMap[data.month] || data.month,
    birthYear: data.year
  };
  
  // Fill only the account details part
  if (formData.title === 'Mr') {
    await this.page.locator('#id_gender1').click();
  } else if (formData.title === 'Mrs') {
    await this.page.locator('#id_gender2').click();
  }
  
  await this.page.locator('#password').fill(formData.password!);
  
  if (formData.birthDay) {
    await this.page.locator('#days').selectOption(formData.birthDay);
  }
  if (formData.birthMonth) {
    await this.page.locator('#months').selectOption(formData.birthMonth);
  }
  if (formData.birthYear) {
    await this.page.locator('#years').selectOption(formData.birthYear);
  }
});

When('I select newsletter subscription', async function (this: CustomWorld) {
  await this.page.locator('#newsletter').click();
});

When('I select special offers option', async function (this: CustomWorld) {
  await this.page.locator('#optin').click();
});

When('I fill in the address details:', async function (this: CustomWorld, dataTable: DataTable) {
  const signupPage = new SignupPage(this.page);
  const data = dataTable.rowsHash();
  
  await this.page.locator('#first_name').fill(data.firstName);
  await this.page.locator('#last_name').fill(data.lastName);
  
  if (data.company) {
    await this.page.locator('#company').fill(data.company);
  }
  
  await this.page.locator('#address1').fill(data.address);
  await this.page.locator('#country').selectOption(data.country);
  await this.page.locator('#state').fill(data.state);
  await this.page.locator('#city').fill(data.city);
  await this.page.locator('#zipcode').fill(data.zipcode);
  await this.page.locator('#mobile_number').fill(data.mobileNumber);
});

When('I fill in basic registration with password {string}', async function (
  this: CustomWorld,
  password: string
) {
  this.testData.userPassword = password;
  await this.page.locator('#id_gender1').click();
  await this.page.locator('#password').fill(password);
});

When('I fill in address with {string} {string} in {string}', async function (
  this: CustomWorld,
  firstName: string,
  lastName: string,
  country: string
) {
  await this.page.locator('#first_name').fill(firstName);
  await this.page.locator('#last_name').fill(lastName);
  await this.page.locator('#address1').fill('123 Test Address');
  await this.page.locator('#country').selectOption(country);
  await this.page.locator('#state').fill('Test State');
  await this.page.locator('#city').fill('Test City');
  await this.page.locator('#zipcode').fill('12345');
  await this.page.locator('#mobile_number').fill('1234567890');
});

When('I fill registration form from test data', async function (this: CustomWorld) {
  const signupPage = new SignupPage(this.page);
  const userData = testData.newUser;
  
  this.testData.userPassword = userData.password;
  
  const formData: SignupFormData = {
    title: userData.title as 'Mr' | 'Mrs',
    password: userData.password,
    birthDay: userData.birthDay,
    birthMonth: userData.birthMonth,
    birthYear: userData.birthYear,
    newsletter: userData.newsletter,
    offers: userData.offers,
    firstName: userData.firstName,
    lastName: userData.lastName,
    company: userData.company,
    address: userData.address,
    address2: userData.address2,
    country: userData.country,
    state: userData.state,
    city: userData.city,
    zipcode: userData.zipcode,
    mobileNumber: userData.mobileNumber
  };
  
  await signupPage.fillSignupForm(formData);
});

When('I click create account button', async function (this: CustomWorld) {
  const signupPage = new SignupPage(this.page);
  await signupPage.clickCreateAccount();
});

Then('I should see account created message', async function (this: CustomWorld) {
  const signupPage = new SignupPage(this.page);
  const isCreated = await signupPage.isAccountCreated();
  expect(isCreated).toBeTruthy();
});

When('I click continue button', async function (this: CustomWorld) {
  const signupPage = new SignupPage(this.page);
  await signupPage.clickContinue();
});

Then('I should see account deleted message', async function (this: CustomWorld) {
  // Wait for the account deleted page
  await this.page.waitForSelector('h2:has-text("Account Deleted!")', { timeout: 10000 });
  const isVisible = await this.page.locator('h2:has-text("Account Deleted!")').isVisible();
  expect(isVisible).toBeTruthy();
});

Then('I should see email already exists error', async function (this: CustomWorld) {
  const loginPage = new LoginPage(this.page);
  const isErrorVisible = await loginPage.isSignupErrorVisible();
  expect(isErrorVisible).toBeTruthy();
});
