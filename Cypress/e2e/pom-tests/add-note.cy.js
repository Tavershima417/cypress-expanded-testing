import LoginPage from '../../pages/LoginPage';
import NotesPage from '../../pages/NotesPage';

describe('POM Test: Add Note Flow', () => {
beforeEach(() => {
  // Go directly to the login panel path
  cy.visit('https://practice.expandtesting.com/notes/app/login');
  
  // Guardrail: wait until the email input field is fully mounted
  cy.get('[data-testid="login-email"]', { timeout: 10000 }).should('be.visible');

  cy.fixture('testData').then((data) => {
    cy.wrap(data).as('testData');
  });
});

  it('should log in and successfully create a new note via POM', function () {
    LoginPage.login(this.testData.validUser.email, this.testData.validUser.password);
    
    NotesPage.createNote(
      this.testData.note.category,
      this.testData.note.title,
      this.testData.note.description
    );
    NotesPage.verifyNoteCreated(this.testData.note.title, this.testData.note.description);
  });
});