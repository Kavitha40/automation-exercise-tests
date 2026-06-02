import { Page } from 'playwright';
import { BasePage } from './BasePage';

/**
 * LoginPage handles login and signup form interactions.
 */
export class LoginPage extends BasePage {
  private selectors = {
    // Login form
    loginHeader: 'h2:has-text("Login to your account")',
    loginEmail: 'input[data-qa="login-email"]',
    loginPassword: 'input[data-qa="login-password"]',
    loginButton: 'button[data-qa="login-button"]',
    loginError: 'p:has-text("Your email or password is incorrect!")',
    
    // Signup form
    signupHeader: 'h2:has-text("New User Signup!")',
    signupName: 'input[data-qa="signup-name"]',
    signupEmail: 'input[data-qa="signup-email"]',
    signupButton: 'button[data-qa="signup-button"]',
    signupError: 'p:has-text("Email Address already exist!")'
  };

  constructor(page: Page) {
    super(page);
  }

  /**
   * Navigate directly to login page
   */
  async goto(): Promise<void> {
    await this.navigateTo('/login');
    await this.handleConsentPopup();
  }

  /**
   * Verify login page is displayed
   */
  async isLoginPageVisible(): Promise<boolean> {
    const loginVisible = await this.isVisible(this.selectors.loginHeader);
    const signupVisible = await this.isVisible(this.selectors.signupHeader);
    return loginVisible && signupVisible;
  }

  /**
   * Login with email and password
   */
  async login(email: string, password: string): Promise<void> {
    await this.fill(this.selectors.loginEmail, email);
    await this.fill(this.selectors.loginPassword, password);
    await this.click(this.selectors.loginButton);
  }

  /**
   * Start signup process with name and email
   */
  async startSignup(name: string, email: string): Promise<void> {
    await this.fill(this.selectors.signupName, name);
    await this.fill(this.selectors.signupEmail, email);
    await this.click(this.selectors.signupButton);
  }

  /**
   * Check if login error is displayed
   */
  async isLoginErrorVisible(): Promise<boolean> {
    return await this.isVisible(this.selectors.loginError);
  }

  /**
   * Check if signup error is displayed (email already exists)
   */
  async isSignupErrorVisible(): Promise<boolean> {
    return await this.isVisible(this.selectors.signupError);
  }
}
