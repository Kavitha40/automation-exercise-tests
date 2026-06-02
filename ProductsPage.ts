import { Page } from 'playwright';
import { BasePage } from './BasePage';

/**
 * ProductsPage handles product listing and search functionality.
 */
export class ProductsPage extends BasePage {
  private selectors = {
    pageHeader: 'h2:has-text("All Products")',
    productsList: '.features_items',
    productCard: '.productinfo',
    searchInput: '#search_product',
    searchButton: '#submit_search',
    searchedProductsHeader: 'h2:has-text("Searched Products")',
    viewProductButton: 'a:has-text("View Product")',
    addToCartButton: 'a:has-text("Add to cart")',
    continueShoppingButton: 'button:has-text("Continue Shopping")',
    viewCartLink: 'a:has-text("View Cart")',
    
    // Product detail page
    productName: '.product-information h2',
    productCategory: '.product-information p:has-text("Category")',
    productPrice: '.product-information span span',
    productQuantity: '#quantity',
    addToCartButtonDetail: 'button:has-text("Add to cart")'
  };

  constructor(page: Page) {
    super(page);
  }

  /**
   * Navigate to products page
   */
  async goto(): Promise<void> {
    await this.navigateTo('/products');
    await this.handleConsentPopup();
  }

  /**
   * Verify products page is displayed
   */
  async isProductsPageVisible(): Promise<boolean> {
    return await this.isVisible(this.selectors.pageHeader);
  }

  /**
   * Get number of products displayed
   */
  async getProductCount(): Promise<number> {
    const products = this.page.locator(this.selectors.productCard);
    return await products.count();
  }

  /**
   * Search for a product
   */
  async searchProduct(productName: string): Promise<void> {
    await this.fill(this.selectors.searchInput, productName);
    await this.click(this.selectors.searchButton);
  }

  /**
   * Verify searched products are visible
   */
  async isSearchResultsVisible(): Promise<boolean> {
    return await this.isVisible(this.selectors.searchedProductsHeader);
  }

  /**
   * Click View Product for first product
   */
  async viewFirstProduct(): Promise<void> {
    const viewButtons = this.page.locator(this.selectors.viewProductButton);
    await viewButtons.first().click();
  }

  /**
   * View product by index (0-based)
   */
  async viewProductByIndex(index: number): Promise<void> {
    const viewButtons = this.page.locator(this.selectors.viewProductButton);
    await viewButtons.nth(index).click();
  }

  /**
   * Get product name on detail page
   */
  async getProductName(): Promise<string> {
    return await this.getText(this.selectors.productName);
  }

  /**
   * Get product price on detail page
   */
  async getProductPrice(): Promise<string> {
    return await this.getText(this.selectors.productPrice);
  }

  /**
   * Set product quantity on detail page
   */
  async setQuantity(quantity: number): Promise<void> {
    await this.page.locator(this.selectors.productQuantity).fill(quantity.toString());
  }

  /**
   * Add product to cart from detail page
   */
  async addToCart(): Promise<void> {
    await this.click(this.selectors.addToCartButtonDetail);
  }

  /**
   * Add first product to cart from listing
   */
  async addFirstProductToCart(): Promise<void> {
    // Hover over first product to reveal Add to Cart button
    const firstProduct = this.page.locator('.product-image-wrapper').first();
    await firstProduct.hover();
    
    // Click Add to Cart
    const addButton = firstProduct.locator('.add-to-cart');
    await addButton.click();
  }

  /**
   * Click Continue Shopping in modal
   */
  async clickContinueShopping(): Promise<void> {
    await this.click(this.selectors.continueShoppingButton);
  }

  /**
   * Click View Cart in modal
   */
  async clickViewCart(): Promise<void> {
    await this.page.locator('.modal-body a:has-text("View Cart")').click();
  }
}
