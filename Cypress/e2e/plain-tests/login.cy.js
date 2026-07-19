import testData from '../../fixtures/testData.json';

describe('Login Flow - Plain Mode', () => {
  it('should log in and verify the correct email is prefilled on the profile page', () => {
    cy.intercept('GET', '**/users/profile').as('getProfile');

    cy.visit('/notes/app/login');
    cy.get('[data-testid="login-email"]').type(testData.validUser.email);
    cy.get('[data-testid="login-password"]').type(testData.validUser.password);
    cy.get('[data-testid="login-submit"]').click();

    cy.url().should('include', '/notes/app');

    cy.visit('/notes/app/profile');
    cy.wait('@getProfile');
    cy.get('[data-testid="user-email"]').should('have.value', testData.validUser.email);
  });
});