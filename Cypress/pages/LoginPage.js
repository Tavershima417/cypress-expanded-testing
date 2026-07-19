class LoginPage {
  // Elements
  get emailInput() { return cy.get('[data-testid="login-email"]'); }
  get passwordInput() { return cy.get('[data-testid="login-password"]'); }
  get submitButton() { return cy.get('[data-testid="login-submit"]'); }
  get loginViewButton() { return cy.get('a[data-testid="login-view"]'); }
  get logoutBtn() { return cy.get('[data-testid="logout"]'); }
  get profileLink() { return cy.get('[data-testid="profile-view"]'); }
  get profileLinkInput() { return cy.get('[data-testid="profile-view"]'); }
  get profileEmailInput() { return cy.get('[data-testid="profile-email"]'); }

  // Actions
 navigateToLogin() {
  // Ensure the element exists and is interactable before clicking
  this.loginViewButton.should('be.visible').click();
}

  login(email, password) {
    this.emailInput.type(email);
    this.passwordInput.type(password);
    this.submitButton.click();
  }

  verifyLoginSuccess() {
  // Assert that the URL contains '/notes' after clicking login
  cy.url().should('include', '/notes');
  }

}

export default new LoginPage();