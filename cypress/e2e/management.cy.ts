import { user, password } from "../fixtures/fixtures";

describe('management spec', () => {
   before(() => {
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

    cy.url().should('include', '/management');

    cy.get('h1').contains(`Welcome ${user}!`);

   })

   it('should update a user', () => {
    
    cy.get('tr:nth-child(1) [data-test="edit"]').click();
    cy.get('input[name="username"]').focus().clear().type('John');;
    cy.get('input[name="password"]').focus().clear().type('Doe');
    cy.get('input[type="email"]').focus().clear().type('john.doe@reqres.in');
    cy.get('button[type="submit"]').click(); 

    cy.get('#users tr:nth-child(1) td:nth-child(1)').contains('John');  
    cy.get('#users tr:nth-child(1) td:nth-child(2)').contains('Doe');
    cy.get('#users tr:nth-child(1) td:nth-child(3)').contains('john.doe@reqres.in');   
   }) 
})