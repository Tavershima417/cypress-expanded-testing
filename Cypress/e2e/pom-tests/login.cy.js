import LoginPage from '../../pages/LoginPage';
import ProfilePage from '../../pages/ProfilePage';
import testData from '../../fixtures/testData.json';

describe('Login Flow - POM Mode', () => {
  it('should log in and verify the correct email is prefilled on the profile page', () => {
    cy.intercept('GET', '**/users/profile').as('getProfile');

    LoginPage.visit();
    LoginPage.login(testData.validUser.email, testData.validUser.password);

    cy.url().should('include', '/notes/app');

    ProfilePage.visit();
    cy.wait('@getProfile');

    ProfilePage.emailInput.should('have.value', testData.validUser.email);
  });
});