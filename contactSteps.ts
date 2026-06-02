import { When, Then, DataTable } from '@cucumber/cucumber';
import { expect } from '@playwright/test';
import { CustomWorld } from '../support/world';
import { ContactUsPage } from '../pages/ContactUsPage';
import * as testData from '../test-data/users.json';

Then('I should see the contact us page', async function (this: CustomWorld) {
  const contactPage = new ContactUsPage(this.page);
  const isVisible = await contactPage.isContactPageVisible();
  expect(isVisible).toBeTruthy();
});

When('I fill in the contact form:', async function (this: CustomWorld, dataTable: DataTable) {
  const contactPage = new ContactUsPage(this.page);
  const data = dataTable.rowsHash();
  
  await contactPage.fillContactForm(
    data.name,
    data.email,
    data.subject,
    data.message
  );
});

When('I fill contact form using test data', async function (this: CustomWorld) {
  const contactPage = new ContactUsPage(this.page);
  const contactData = testData.contactForm;
  
  await contactPage.fillContactForm(
    contactData.name,
    contactData.email,
    contactData.subject,
    contactData.message
  );
});

When('I submit the contact form', async function (this: CustomWorld) {
  const contactPage = new ContactUsPage(this.page);
  await contactPage.submitForm();
});

Then('I should see success message {string}', async function (
  this: CustomWorld,
  expectedMessage: string
) {
  const contactPage = new ContactUsPage(this.page);
  const isSuccessVisible = await contactPage.isSuccessMessageVisible();
  expect(isSuccessVisible).toBeTruthy();
  
  const actualMessage = await contactPage.getSuccessMessage();
  expect(actualMessage).toContain(expectedMessage);
});

When('I click Home button', async function (this: CustomWorld) {
  const contactPage = new ContactUsPage(this.page);
  await contactPage.clickHome();
});
