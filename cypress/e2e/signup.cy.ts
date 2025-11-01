describe('signup page spec', () => {
  it('should do a user signup', ()=>{
    cy.visit('http://localhost:3000/');

    cy.get('button').contains('Signup').click();

    cy.url().should('include', '/signup');

    cy.get('input[name="username"]').type('john-doe');
    cy.get('input[name="password"]').type('123456');
    cy.get('input[name="confirmPassword"]').type('123456');

    cy.get('button').contains('Submit').click();

    cy.get('p').contains('Signup successfull.');
  })
})