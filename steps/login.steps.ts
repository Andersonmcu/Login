import { Given, When, Then } from '@cucumber/cucumber';
import { expect } from '@playwright/test';
import { CustomWorld } from '../tests/setup/world';
import { LoginPage } from '../pages/LoginPage';
import { get2FACode } from '../tests/utils/2fa';

Given('I am on the login page', async function (this: CustomWorld) {
  const loginPage = new LoginPage(this.page);
  await loginPage.goto();
});

//Realizar el login con usuario y contraseña
When('I sign in with {string} and {string}', async function (this: CustomWorld, username: string, password: string) {
  this.email = username; //email en el world para usarlo en 2FA
  const loginPage = new LoginPage(this.page);
  await loginPage.login(username, password);
});

//Step para enviar el codigo 2FA
When('I submit the 2FA code', async function (this: CustomWorld) {
  const loginPage = new LoginPage(this.page);
  //Validamos que el email este definido para obtener el codigo 2FA
  if (!this.email) {
    throw new Error('Email no definido');
  }
  //Stub del codigo 2FA
  const code = await get2FACode(this.email);
  //Envia el codigo 2FA en la pagina
  await loginPage.submit2FACode(code);
});

//Step para validar que estamos en el dashboard
Then('I should see the dashboard', async function (this: CustomWorld) {
  await expect(this.page).toHaveURL("https://veevart.my.site.com/support/login/dashboard");
});

//Step para validar que se muestra un error especifico al fallar el login
Then('I should see an {string} error', async function (this: CustomWorld, expectedError: string) {
  const loginPage = new LoginPage(this.page);
  //texto del mensaje de error
  const errorText = await loginPage.getErrorText();
  //Se compara el mensaje esperado con el que se muestra
  expect(errorText?.toLowerCase()).toContain(expectedError.toLowerCase());
});
