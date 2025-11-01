import { password, user } from "../fixtures/fixtures";

describe('homepage spec', () => {
  it('should do a user login', ()=>{
    cy.visit('http://localhost:3000/');

    //1st SIGNUP 
    cy.get('button').contains('Signup').click();

    cy.url().should('include', '/signup');

    cy.get('input[name="username"]').type(user);
    cy.get('input[name="password"]').type(password);
    cy.get('input[name="confirmPassword"]').type(password);

    cy.get('button').contains('Submit').click();
    
    //2st LOGIN
    cy.get('button').contains('Login').click();

    cy.url().should('include', '/login');

    cy.get('input[name="username"]').type(user);
    cy.get('input[name="password"]').type(password);

    cy.get('button').contains('Submit').click();

    //3rd VERIFY SUCCESS
    cy.url().should('include', '/management');

    cy.get('h1').contains(`Welcome ${user}!`);
  })

})