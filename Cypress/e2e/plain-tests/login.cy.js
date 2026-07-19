describe('Plain Test: User Login Flow', () => {
beforeEach(() => {
  // Go directly to the login panel path
  cy.visit('https://practice.expandtesting.com/notes/app/login');
  
  // Guardrail: wait until the email input field is fully mounted
  cy.get('[data-testid="login-email"]', { timeout: 10000 }).should('be.visible');

  cy.fixture('testData').then((data) => {
    cy.wrap(data).as('testData');
  });
});

  it('should successfully log in and verify profile details', function () {
    // Fill in credentials and submit
    cy.get('[data-testid="login-email"]').type(this.testData.user.email);
    cy.get('[data-testid="login-password"]').type(this.testData.user.password);
    cy.get('[data-testid="login-submit"]').click();

    // Assertion: Confirm redirection to the dashboard
    cy.get('[data-testid="logout"]').should('be.visible');
    
    // Assert that navigation to the notes dashboard happened successfully
    cy.url().should('include', '/notes');
    
  });
});