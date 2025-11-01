describe('homepage spec', () => {
  it('should navigate to the root - homepage page', () => {
    // Start from the index page
    cy.visit('http://localhost:3000/');
 
    // The new page should contain a p with "Manage users and settings from here"
    cy.get('p').contains('Manage users and settings from here');
  })
})