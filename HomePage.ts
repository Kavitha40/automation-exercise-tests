import { Page } from 'playwright';
import { BasePage } from './BasePage';

/**
 * HomePage represents the main landing page of the website.
 */
export class HomePage extends BasePage {
  // Selectors for elements on this page
  private selectors = {
    logo: 'img[alt="Website for automation practice"]',
    signupLoginLink: 'a[href="/login"]',
    logoutLink: 'a[href="/logout"]',
    deleteAccountLink: 'a[href="/delete_account"]',
    contactUsLink: 'a[href="/contact_us"]',
    productsLink: 'a[href="/products"]',
    cartLink: 'a[href="/view_cart"]',
    loggedInAs: 'a:has-text("Logged in as")',
    homeSlider: '#slider-carousel',
    featuresItems: '.features_items',
    categorySection: '.left-sidebar',
    testCasesLink: 'a[href="/test_cases"]'
  };

  constructor(page: Page) {
    super(page);
  }

  /**
   * Navigate to the home page
   */
  async goto(): Promise<void> {
    await this.navigateTo('/');
    await this.handleConsentPopup();
  }

  /**
   * Verify the home page is displayed correctly
   */
  async isHomePageVisible(): Promise<boolean> {
    const logoVisible = await this.isVisible(this.selectors.logo);
    const sliderVisible = await this.isVisible(this.selectors.homeSlider);
    return logoVisible && sliderVisible;
  }

  /**
   * Click on Signup/Login link
   */
  async clickSignupLogin(): Promise<void> {
    await this.click(this.selectors.signupLoginLink);
  }

  /**
   * Click on Logout link
   */
  async clickLogout(): Promise<void> {
    await this.click(this.selectors.logoutLink);
  }

  /**
   * Click on Delete Account link
   */
  async clickDeleteAccount(): Promise<void> {
    await this.click(this.selectors.deleteAccountLink);
  }

  /**
   * Click on Contact Us link
   */
  async clickContactUs(): Promise<void> {
    await this.click(this.selectors.contactUsLink);
  }

  /**
   * Click on Products link
   */
  async clickProducts(): Promise<void> {
    await this.click(this.selectors.productsLink);
  }

  /**
   * Click on Cart link
   */
  async clickCart(): Promise<void> {
    await this.click(this.selectors.cartLink);
  }

  /**
   * Check if user is logged in
   */
  async isLoggedIn(): Promise<boolean> {
    return await this.isVisible(this.selectors.loggedInAs);
  }

  /**
   * Get the logged in username
   */
  async getLoggedInUsername(): Promise<string> {
    const text = await this.getText(this.selectors.loggedInAs);
    // Extract username from "Logged in as username"
    return text.replace('Logged in as ', '').trim();
  }

  /**
   * Click on Test Cases link
   */
  async clickTestCases(): Promise<void> {
    await this.click(this.selectors.testCasesLink);
  }
}
