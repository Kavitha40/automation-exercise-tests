import { Page } from 'playwright';
import { BasePage } from './BasePage';

export interface SignupFormData {
  title?: 'Mr' | 'Mrs';
  name?: string;
  password: string;
  birthDay?: string;
  birthMonth?: string;
  birthYear?: string;
  newsletter?: boolean;
  offers?: boolean;
  firstName: string;
  lastName: string;
  company?: string;
  address: string;
  address2?: string;
  country: string;
  state: string;
  city: string;
  zipcode: string;
  mobileNumber: string;
}

/**
 * SignupPage handles the account information form after initial signup.
 */
export class SignupPage extends BasePage {
  private selectors = {
    pageHeader: 'h2:has-text("Enter Account Information")',
    
    // Account info
    titleMr: '#id_gender1',
    titleMrs: '#id_gender2',
    password: '#password',
    birthDay: '#days',
    birthMonth: '#months',
    birthYear: '#years',
    newsletter: '#newsletter',
    offers: '#optin',
    
    // Address info
    firstName: '#first_name',
    lastName: '#last_name',
    company: '#company',
    address: '#address1',
    address2: '#address2',
    country: '#country',
    state: '#state',
    city: '#city',
    zipcode: '#zipcode',
    mobileNumber: '#mobile_number',
    
    // Actions
    createAccountButton: 'button[data-qa="create-account"]',
    accountCreatedHeader: 'h2:has-text("Account Created!")',
    continueButton: 'a[data-qa="continue-button"]'
  };

  constructor(page: Page) {
    super(page);
  }

  /**
   * Verify signup form is displayed
   */
  async isSignupFormVisible(): Promise<boolean> {
    return await this.isVisible(this.selectors.pageHeader);
  }

  /**
   * Fill the complete signup form
   */
  async fillSignupForm(data: SignupFormData): Promise<void> {
    // Select title
    if (data.title === 'Mr') {
      await this.click(this.selectors.titleMr);
    } else if (data.title === 'Mrs') {
      await this.click(this.selectors.titleMrs);
    }

    // Fill password
    await this.fill(this.selectors.password, data.password);

    // Select birth date if provided
    if (data.birthDay) {
      await this.selectOption(this.selectors.birthDay, data.birthDay);
    }
    if (data.birthMonth) {
      await this.selectOption(this.selectors.birthMonth, data.birthMonth);
    }
    if (data.birthYear) {
      await this.selectOption(this.selectors.birthYear, data.birthYear);
    }

    // Check newsletter and offers checkboxes
    if (data.newsletter) {
      await this.click(this.selectors.newsletter);
    }
    if (data.offers) {
      await this.click(this.selectors.offers);
    }

    // Fill address information
    await this.fill(this.selectors.firstName, data.firstName);
    await this.fill(this.selectors.lastName, data.lastName);
    
    if (data.company) {
      await this.fill(this.selectors.company, data.company);
    }
    
    await this.fill(this.selectors.address, data.address);
    
    if (data.address2) {
      await this.fill(this.selectors.address2, data.address2);
    }
    
    await this.selectOption(this.selectors.country, data.country);
    await this.fill(this.selectors.state, data.state);
    await this.fill(this.selectors.city, data.city);
    await this.fill(this.selectors.zipcode, data.zipcode);
    await this.fill(this.selectors.mobileNumber, data.mobileNumber);
  }

  /**
   * Click Create Account button
   */
  async clickCreateAccount(): Promise<void> {
    await this.click(this.selectors.createAccountButton);
  }

  /**
   * Verify account created successfully
   */
  async isAccountCreated(): Promise<boolean> {
    return await this.isVisible(this.selectors.accountCreatedHeader);
  }

  /**
   * Click Continue button after account creation
   */
  async clickContinue(): Promise<void> {
    await this.click(this.selectors.continueButton);
  }
}
