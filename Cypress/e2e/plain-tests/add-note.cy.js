describe('Plain Test: Add Note Flow', () => {
beforeEach(() => {
  // Go directly to the login panel path
  cy.visit('https://practice.expandtesting.com/notes/app/login');
  
  // Guardrail: wait until the email input field is fully mounted
  cy.get('[data-testid="login-email"]', { timeout: 10000 }).should('be.visible');

  cy.fixture('testData').then((data) => {
    cy.wrap(data).as('testData');
  });
});

  it('should log in and successfully create a new note', function () {
    // Log in first
    cy.get('[data-testid="login-email"]').type(this.testData.validUser.email);
    cy.get('[data-testid="login-password"]').type(this.testData.validUser.password);
    cy.get('[data-testid="login-submit"]').click();

    // Create Note
    cy.get('[data-testid="add-new-note"]').click();
    cy.get('[data-testid="note-category"]').select(this.testData.note.category);
    cy.get('[data-testid="note-title"]').type(this.testData.note.title);
    cy.get('[data-testid="note-description"]').type(this.testData.note.description);
    cy.get('[data-testid="note-submit"]').click();

    // Assertion: Confirm that the new note appears with correct details
    cy.get('[data-testid="note-card-title"]').first().should('have.text', this.testData.note.title);
    cy.get('[data-testid="note-card-description"]').first().should('have.text', this.testData.note.description);
  });
});