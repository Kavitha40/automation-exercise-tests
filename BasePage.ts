import { Page, Locator } from 'playwright';
import { config } from '../support/config';

/**
 * BasePage contains common methods used by all page objects.
 * Other pages extend this class to inherit these methods.
 */
export class BasePage {
  // The Playwright page object
  protected page: Page;
  
  constructor(page: Page) {
    this.page = page;
  }

  /**
   * Navigate to a specific path on the website
   * @param path - The URL path (e.g., '/login')
   */
  async navigateTo(path: string = ''): Promise<void> {
    const url = `${config.baseUrl}${path}`;
    await this.page.goto(url, { waitUntil: 'domcontentloaded' });
  }

  /**
   * Wait for an element to be visible on the page
   * @param selector - CSS or text selector
   */
  async waitForElement(selector: string): Promise<Locator> {
    const element = this.page.locator(selector);
    await element.waitFor({ state: 'visible', timeout: config.timeout });
    return element;
  }

  /**
   * Click on an element
   * @param selector - CSS or text selector
   */
  async click(selector: string): Promise<void> {
    await this.waitForElement(selector);
    await this.page.locator(selector).click();
  }

  /**
   * Type text into an input field
   * @param selector - CSS or text selector
   * @param text - Text to type
   */
  async fill(selector: string, text: string): Promise<void> {
    await this.waitForElement(selector);
    await this.page.locator(selector).fill(text);
  }

  /**
   * Get text content of an element
   * @param selector - CSS or text selector
   */
  async getText(selector: string): Promise<string> {
    await this.waitForElement(selector);
    return await this.page.locator(selector).textContent() || '';
  }

  /**
   * Check if an element is visible
   * @param selector - CSS or text selector
   */
  async isVisible(selector: string): Promise<boolean> {
    try {
      await this.page.locator(selector).waitFor({ state: 'visible', timeout: 5000 });
      return true;
    } catch {
      return false;
    }
  }

  /**
   * Select an option from a dropdown
   * @param selector - CSS selector of the select element
   * @param value - Value to select
   */
  async selectOption(selector: string, value: string): Promise<void> {
    await this.waitForElement(selector);
    await this.page.locator(selector).selectOption(value);
  }

  /**
   * Get the current page title
   */
  async getTitle(): Promise<string> {
    return await this.page.title();
  }

  /**
   * Get the current page URL
   */
  async getCurrentUrl(): Promise<string> {
    return this.page.url();
  }

  /**
   * Scroll to an element
   * @param selector - CSS or text selector
   */
  async scrollToElement(selector: string): Promise<void> {
    const element = this.page.locator(selector);
    await element.scrollIntoViewIfNeeded();
  }

  /**
   * Handle any consent/cookie popups that might appear
   */
  async handleConsentPopup(): Promise<void> {
    try {
      // Common consent button selectors
      const consentSelectors = [
        'button:has-text("Consent")',
        'button:has-text("Accept")',
        'button:has-text("I agree")',
        '.fc-button-label:has-text("Consent")'
      ];
      
      for (const selector of consentSelectors) {
        const button = this.page.locator(selector).first();
        if (await button.isVisible({ timeout: 2000 })) {
          await button.click();
          await this.page.waitForTimeout(500);
          break;
        }
      }
    } catch {
      // No consent popup found, continue
    }
  }
}
