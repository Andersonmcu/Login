import { Page, Locator } from '@playwright/test';

export class LoginPage {
  readonly page: Page;
  readonly usernameInput: Locator;
  readonly passwordInput: Locator;
  readonly loginButton: Locator;
  readonly errorMessage: Locator;

  //Elementos para 2FA
  readonly twoFactorInput: Locator;
  readonly twoFactorSubmitButton: Locator;

  constructor(page: Page) {
    this.page = page;

    //Campos de login
    this.usernameInput = page.locator('#username');
    this.passwordInput = page.locator('#password');
    this.loginButton = page.getByRole('button', { name: 'Sign in' });

    //Mensaje de error
    this.errorMessage = page.locator('#error');

    //Campos y botón para 2FA (Estos campos son ficticios, ya que no tuve forma de validar el 2FA)
    this.twoFactorInput = page.locator('#twoFactorCode');
    this.twoFactorSubmitButton = page.getByRole('button', { name: 'PASS' });
  }

  //Va a la pagina de login
  async goto() {
    await this.page.goto('https://veevart.my.site.com/support/login');
    await this.page.waitForLoadState('networkidle');
  }

  //Realiza login con username y password
  async login(username: string, password: string) {
    await this.usernameInput.fill(username);
    await this.passwordInput.fill(password);
    await this.loginButton.click();
  }

  //Envía el codigo para 2FA
  async submit2FACode(code: string) {
    await this.twoFactorInput.fill(code);
    await this.twoFactorSubmitButton.click();
  }

  //Comprueba si el mensaje de error aparece
  async isErrorVisible() {
    return this.errorMessage.isVisible();
  }

  //Obtiene el texto del mensaje de error
  async getErrorText() {
    return this.errorMessage.textContent();
  }
}
