import { Page, Locator, expect } from '@playwright/test';
import { BasePage } from './BasePage';
import { TestAccount } from '../utils/accounts';

const DEFAULT_OTP = process.env.DEFAULT_OTP || '666666';

export class LoginPage extends BasePage {
  readonly url = '/login';

  readonly usernameInput: Locator;
  readonly passwordInput: Locator;
  readonly submitButton: Locator;
  readonly forgotLink: Locator;
  readonly vneidButton: Locator;
  readonly otpInputs: Locator;
  readonly otpResendLink: Locator;
  readonly otpBackButton: Locator;

  constructor(page: Page) {
    super(page);
    this.usernameInput = page.locator('input[placeholder*="tên đăng nhập" i]');
    this.passwordInput = page.locator('input[type="password"]');
    this.submitButton = page.locator('button[type="submit"]:has-text("Đăng nhập")');
    this.forgotLink = page.getByRole('link', { name: /quên mật khẩu/i });
    this.vneidButton = page.getByRole('button', { name: /VNeID/i });
    this.otpInputs = page.locator('input[class*="otpInput"]');
    this.otpResendLink = page.getByRole('link', { name: /gửi lại/i });
    this.otpBackButton = page.getByRole('button', { name: /quay lại đăng nhập/i });
  }

  async goto(): Promise<void> {
    await this.page.goto(this.url, { waitUntil: 'domcontentloaded', timeout: 60_000 });
    await expect(this.usernameInput).toBeVisible({ timeout: 30_000 });
  }

  async fillCredentials(username: string, password: string): Promise<void> {
    await this.usernameInput.fill(username);
    await this.passwordInput.fill(password);
  }

  async submitCredentials(): Promise<void> {
    await this.submitButton.click();
  }

  async waitForOtpStep(): Promise<void> {
    await expect(this.otpInputs.first()).toBeVisible({ timeout: 20_000 });
  }

  async fillOtp(otp: string): Promise<void> {
    const count = await this.otpInputs.count();
    if (count > 1) {
      await this.otpInputs.first().click();
      await this.otpInputs.first().pressSequentially(otp, { delay: 50 });
    } else {
      await this.otpInputs.first().fill(otp);
    }
  }

  async loginFull(account: TestAccount): Promise<void> {
    await this.goto();
    await this.fillCredentials(account.username, account.password);
    await this.submitCredentials();
    await this.waitForOtpStep();
    await this.fillOtp(DEFAULT_OTP);
    await this.page.waitForURL((u) => !u.pathname.startsWith('/login') && !u.pathname.startsWith('/auth'), { timeout: 30_000 });
    await this.page.waitForLoadState('networkidle');
  }
}
