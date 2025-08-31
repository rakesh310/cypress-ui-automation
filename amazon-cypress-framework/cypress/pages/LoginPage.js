class LoginPage {
  get signInButton() { return '#nav-link-accountList'; }
  get emailField() { return '#ap_email'; }
  get continueButton() { return '#continue'; }
  get passwordField() { return '#ap_password'; }
  get submitLoginButton() { return '#signInSubmit'; }

  clickSignIn() {
    cy.get(this.signInButton).click();
  }

  enterEmail(email) {
    cy.get(this.emailField).type(email);
  }

  clickContinue() {
    cy.get(this.continueButton).click();
  }

  enterPassword(password) {
    cy.get(this.passwordField).type(password, { log: false });
  }

  submitLogin() {
    cy.get(this.submitLoginButton).click();
  }
}

module.exports = new LoginPage();
