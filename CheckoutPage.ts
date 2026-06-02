import { Page } from 'playwright';
import { BasePage } from './BasePage';

/**
 * CheckoutPage handles the checkout process.
 */
export class CheckoutPage extends BasePage {
  private selectors = {
    deliveryAddress: '#address_delivery',
    billingAddress: '#address_invoice',
    commentArea: '.form-control',
    placeOrderButton: 'a:has-text("Place Order")',
    
    // Payment page
    nameOnCard: 'input[data-qa="name-on-card"]',
    cardNumber: 'input[data-qa="card-number"]',
    cvc: 'input[data-qa="cvc"]',
    expiryMonth: 'input[data-qa="expiry-month"]',
    expiryYear: 'input[data-qa="expiry-year"]',
    payButton: 'button[data-qa="pay-button"]',
    
    // Order confirmation
    orderConfirmation: 'h2:has-text("Order Placed!")',
    continueButton: 'a[data-qa="continue-button"]',
    downloadInvoice: 'a:has-text("Download Invoice")'
  };

  constructor(page: Page) {
    super(page);
  }

  /**
   * Verify checkout page is displayed
   */
  async isCheckoutPageVisible(): Promise<boolean> {
    return await this.isVisible(this.selectors.deliveryAddress);
  }

  /**
   * Get delivery address text
   */
  async getDeliveryAddress(): Promise<string> {
    return await this.getText(this.selectors.deliveryAddress);
  }

  /**
   * Get billing address text
   */
  async getBillingAddress(): Promise<string> {
    return await this.getText(this.selectors.billingAddress);
  }

  /**
   * Add comment about the order
   */
  async addComment(comment: string): Promise<void> {
    await this.fill(this.selectors.commentArea, comment);
  }

  /**
   * Click Place Order button
   */
  async placeOrder(): Promise<void> {
    await this.click(this.selectors.placeOrderButton);
  }

  /**
   * Fill payment details
   */
  async fillPaymentDetails(
    nameOnCard: string,
    cardNumber: string,
    cvc: string,
    expiryMonth: string,
    expiryYear: string
  ): Promise<void> {
    await this.fill(this.selectors.nameOnCard, nameOnCard);
    await this.fill(this.selectors.cardNumber, cardNumber);
    await this.fill(this.selectors.cvc, cvc);
    await this.fill(this.selectors.expiryMonth, expiryMonth);
    await this.fill(this.selectors.expiryYear, expiryYear);
  }

  /**
   * Click Pay and Confirm Order button
   */
  async confirmPayment(): Promise<void> {
    await this.click(this.selectors.payButton);
  }

  /**
   * Check if order was placed successfully
   */
  async isOrderConfirmed(): Promise<boolean> {
    return await this.isVisible(this.selectors.orderConfirmation);
  }

  /**
   * Click Continue after order confirmation
   */
  async clickContinue(): Promise<void> {
    await this.click(this.selectors.continueButton);
  }

  /**
   * Download invoice
   */
  async downloadInvoice(): Promise<void> {
    await this.click(this.selectors.downloadInvoice);
  }
}
