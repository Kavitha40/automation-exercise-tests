import { Page } from 'playwright';
import { BasePage } from './BasePage';

/**
 * CartPage handles shopping cart interactions.
 */
export class CartPage extends BasePage {
  private selectors = {
    cartTable: '#cart_info_table',
    cartItems: '#cart_info_table tbody tr',
    emptyCartMessage: 'p:has-text("Cart is empty!")',
    proceedToCheckout: 'a:has-text("Proceed To Checkout")',
    registerLoginLink: '.modal-body a[href="/login"]',
    quantityButton: '.cart_quantity_delete',
    productName: '.cart_description h4 a',
    productPrice: '.cart_price p',
    productQuantity: '.cart_quantity button',
    productTotal: '.cart_total_price'
  };

  constructor(page: Page) {
    super(page);
  }

  /**
   * Navigate to cart page
   */
  async goto(): Promise<void> {
    await this.navigateTo('/view_cart');
    await this.handleConsentPopup();
  }

  /**
   * Get number of items in cart
   */
  async getCartItemCount(): Promise<number> {
    const items = this.page.locator(this.selectors.cartItems);
    return await items.count();
  }

  /**
   * Check if cart is empty
   */
  async isCartEmpty(): Promise<boolean> {
    return await this.isVisible(this.selectors.emptyCartMessage);
  }

  /**
   * Get all product names in cart
   */
  async getProductNames(): Promise<string[]> {
    const names: string[] = [];
    const products = this.page.locator(this.selectors.productName);
    const count = await products.count();
    
    for (let i = 0; i < count; i++) {
      const name = await products.nth(i).textContent();
      if (name) names.push(name.trim());
    }
    
    return names;
  }

  /**
   * Remove a product from cart by index
   */
  async removeProduct(index: number): Promise<void> {
    const deleteButtons = this.page.locator('.cart_quantity_delete');
    await deleteButtons.nth(index).click();
    // Wait for item to be removed
    await this.page.waitForTimeout(1000);
  }

  /**
   * Click Proceed to Checkout
   */
  async proceedToCheckout(): Promise<void> {
    await this.click(this.selectors.proceedToCheckout);
  }

  /**
   * Click Register/Login link in modal (when not logged in)
   */
  async clickRegisterLogin(): Promise<void> {
    await this.click(this.selectors.registerLoginLink);
  }

  /**
   * Get cart total for a specific product by index
   */
  async getProductTotal(index: number): Promise<string> {
    const totals = this.page.locator(this.selectors.productTotal);
    return await totals.nth(index).textContent() || '';
  }
}
