class NotesPage {
  // Elements
  get addNewNoteBtn() { return cy.get('[data-testid="add-new-note"]'); }
  get categorySelect() { return cy.get('[data-testid="note-category"]'); }
  get titleInput() { return cy.get('[data-testid="note-title"]'); }
  get descriptionInput() { return cy.get('[data-testid="note-description"]'); }
  get submitNoteBtn() { return cy.get('[data-testid="note-submit"]'); }
  get firstNoteTitle() { return cy.get('[data-testid="note-card-title"]').first(); }
  get firstNoteDesc() { return cy.get('[data-testid="note-card-description"]').first(); }

  // Actions
  createNote(category, title, description) {
    this.addNewNoteBtn.click();
    this.categorySelect.select(category);
    this.titleInput.type(title);
    this.descriptionInput.type(description);
    this.submitNoteBtn.click();
  }

  // Assertions
  verifyNoteCreated(expectedTitle, expectedDesc) {
    this.firstNoteTitle.should('have.text', expectedTitle);
    this.firstNoteDesc.should('have.text', expectedDesc);
  }
}

export default new NotesPage();