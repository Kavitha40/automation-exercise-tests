import { Page } from 'playwright';
import { BasePage } from './BasePage';

/**
 * ContactUsPage handles the contact form interactions.
 */
export class ContactUsPage extends BasePage {
  private selectors = {
    pageHeader: 'h2:has-text("Get In Touch")',
    nameInput: 'input[data-qa="name"]',
    emailInput: 'input[data-qa="email"]',
    subjectInput: 'input[data-qa="subject"]',
    messageInput: '#message',
    fileUpload: 'input[name="upload_file"]',
    submitButton: 'input[data-qa="submit-button"]',
    successMessage: '.alert-success',
    homeButton: 'a:has-text("Home")'
  };

  constructor(page: Page) {
    super(page);
  }

  /**
   * Navigate to contact page
   */
  async goto(): Promise<void> {
    await this.navigateTo('/contact_us');
    await this.handleConsentPopup();
  }

  /**
   * Verify contact page is displayed
   */
  async isContactPageVisible(): Promise<boolean> {
    return await this.isVisible(this.selectors.pageHeader);
  }

  /**
   * Fill the contact form
   */
  async fillContactForm(
    name: string,
    email: string,
    subject: string,
    message: string
  ): Promise<void> {
    await this.fill(this.selectors.nameInput, name);
    await this.fill(this.selectors.emailInput, email);
    await this.fill(this.selectors.subjectInput, subject);
    await this.fill(this.selectors.messageInput, message);
  }

  /**
   * Upload a file
   */
  async uploadFile(filePath: string): Promise<void> {
    await this.page.setInputFiles(this.selectors.fileUpload, filePath);
  }

  /**
   * Submit the contact form
   * Note: This will trigger a browser dialog
   */
  async submitForm(): Promise<void> {
    // Handle the confirmation dialog
    this.page.once('dialog', async (dialog) => {
      await dialog.accept();
    });
    
    await this.click(this.selectors.submitButton);
  }

  /**
   * Check if success message is displayed
   */
  async isSuccessMessageVisible(): Promise<boolean> {
    return await this.isVisible(this.selectors.successMessage);
  }

  /**
   * Get success message text
   */
  async getSuccessMessage(): Promise<string> {
    return await this.getText(this.selectors.successMessage);
  }

  /**
   * Click Home button
   */
  async clickHome(): Promise<void> {
    await this.click(this.selectors.homeButton);
  }
}
