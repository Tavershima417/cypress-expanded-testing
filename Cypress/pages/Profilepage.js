class ProfilePage {
  visit() {
    cy.visit('/notes/app/profile');
  }

  get emailInput() {
    return cy.get('[data-testid="user-email"]'); // was "profile-email"
  }
}

export default new ProfilePage();