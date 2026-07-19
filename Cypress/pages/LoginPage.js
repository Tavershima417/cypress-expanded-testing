class LoginPage {
  visit() {
    cy.visit('/notes/app/login');
  }

  get emailInput() {
    return cy.get('[data-testid="login-email"]');
  }

  get passwordInput() {
    return cy.get('[data-testid="login-password"]');
  }

  get submitButton() {
    return cy.get('[data-testid="login-submit"]');
  }

  login(email, password) {
    this.emailInput.clear().type(email);
    this.passwordInput.clear().type(password);
    this.submitButton.click();
  }
}

export default new LoginPage();