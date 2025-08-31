import LoginPage from '../pages/LoginPage';

describe('Amazon Login Tests', () => {
  beforeEach(() => {
    cy.visit('/');
  });

  it('should login with valid credentials', () => {
    LoginPage.clickSignIn();
    LoginPage.enterEmail(Cypress.env('username'));
    LoginPage.clickContinue();
    LoginPage.enterPassword(Cypress.env('password'));
    LoginPage.submitLogin();

    cy.url().should('include', 'nav_youraccount');
  });

  it('should show error for invalid credentials', () => {
    cy.fixture('user').then(user => {
      LoginPage.clickSignIn();
      LoginPage.enterEmail(user.invalidUser.username);
      LoginPage.clickContinue();
      LoginPage.enterPassword(user.invalidUser.password);
      LoginPage.submitLogin();

      cy.contains('There was a problem').should('be.visible');
    });
  });
});
