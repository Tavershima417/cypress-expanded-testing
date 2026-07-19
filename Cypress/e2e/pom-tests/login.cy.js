import LoginPage from '../../pages/LoginPage';

describe('POM Test: User Login Flow', () => {
beforeEach(() => {
  // Go directly to the login panel path
  cy.visit('https://practice.expandtesting.com/notes/app/login');
  
  // Guardrail: wait until the email input field is fully mounted
  cy.get('[data-testid="login-email"]', { timeout: 10000 }).should('be.visible');

  cy.fixture('testData').then((data) => {
    cy.wrap(data).as('testData');
  });
});

it('should successfully log in and verify profile details via POM', function () {
    LoginPage.login(this.testData.user.email, this.testData.user.password);
    LoginPage.verifyLoginSuccess();
  });
});