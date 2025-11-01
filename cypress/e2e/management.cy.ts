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

   it.skip('should delete a user', () => {

    cy.intercept("POST", "/account/register", {
    headers: {
        "content-type": "text/x-component",
    },
    body: `:N1761997743757.8462\n0:{"a":"$@1","f":"","b":"development"}\n1:{"page":1,"per_page":5,"total":12,"total_pages":3,"data":[{"id":1,"email":"gustavo.palminha@reqres.in","first_name":"Gustavo","last_name":"Palminha","avatar":"https://reqres.in/img/faces/1-image.jpg"},{"id":2,"email":"janet.weaver@reqres.in","first_name":"Janet","last_name":"Weaver","avatar":"https://reqres.in/img/faces/2-image.jpg"},{"id":3,"email":"emma.wong@reqres.in","first_name":"Emma","last_name":"Wong","avatar":"https://reqres.in/img/faces/3-image.jpg"},{"id":4,"email":"eve.holt@reqres.in","first_name":"Eve","last_name":"Holt","avatar":"https://reqres.in/img/faces/4-image.jpg"},{"id":5,"email":"charles.morris@reqres.in","first_name":"Charles","last_name":"Morris","avatar":"https://reqres.in/img/faces/5-image.jpg"}],"support":{"url":"https://contentcaddy.io?utm_source=reqres&utm_medium=json&utm_campaign=referral","text":"Tired of writing endless social media content? Let Content Caddy generate it for you."},"_meta":{"powered_by":"ðŸš€ ReqRes - Deploy backends in 30 seconds","upgrade_url":"https://app.reqres.in/upgrade","docs_url":"https://reqres.in","template_gallery":"https://app.reqres.in/templates","message":"This API is powered by ReqRes. Deploy your own backend in 30 seconds!","features":["30 Second Backend Templates","Custom API Endpoints","Data Persistence","Real-time Analytics"],"upgrade_cta":"Upgrade to Pro for unlimited requests, custom endpoints, and data persistence"}}\n`,
    }).as("registerRequest");
    const tableSelector = '#users'; // **Modify this selector** to target your table

    let initialRowCount: number;
    
    // 1. Get a reference to the FIRST ROW element BEFORE clicking delete
    // We use .then() to save the element reference for later use
    let firstRowElement: JQuery<HTMLElement>; 

    cy.get(tableSelector)
      .find('tbody tr')
      .its('length')
      .as('initialRowCount');

    cy.get<number>('@initialRowCount').then((count) => {
      initialRowCount = count;
      expect(initialRowCount).to.be.greaterThan(0);
    });

    // --- Click the first row button with data-test = "delete" ---
    cy.get(tableSelector)
      .find('tbody tr')
      .first()
      .then($row => {
        // Save the first row element reference
        firstRowElement = $row; 
      })
      .within(() => {
        cy.get('[data-test="delete"]').click();
      });

    // ⭐️ Key Fix: Explicitly wait for the row to be removed from the DOM ⭐️
    // Cypress will retry this command until the element is detached (removed).
    cy.wrap(firstRowElement).should('not.exist'); 
    
    // --- Count again the table rows (Now the count is guaranteed to run AFTER deletion) ---
    cy.get(tableSelector)
      .find('tbody tr')
      .its('length')
      .as('finalRowCount');

    cy.get<number>('@finalRowCount').then((finalCount) => {
      cy.log(`Final number of rows: ${finalCount}`);
      expect(finalCount).to.equal(initialRowCount - 1);
    });

    /*
    cy.get('tbody tr') // Get all table rows
    .eq(0) // Select the second row George
    .within(() => {
        cy.get('[data-test="delete"]').click(); // Click the delete button
    });
    */

    /*
    cy.get('table') // Start by getting the table
    .contains('td', 'George') // Find the cell with the specific text
    .parent('tr') // Move up to the parent row
    .within(() => { // Scope all further actions to this row
        cy.get('[data-test="delete"]').click(); // Find and click the button inside this specific row
    });

    */
    //cy.get('tbody').find('tr').its('length').should('eq', 5)
    //cy.get('tbody').find('tr').should('have.length', 5);
    //cy.get('button[data-test="delete"]').eq(0).click();
    //cy.get('tbody').find('tr').its('length').should('eq', 5)
    //cy.get('tbody').find('tr').should('have.length', 4);
    //cy.get('tr:nth-child(1) [data-test="delete"]').click({ force: true } );
    //cy.get('tbody tr').should('have.length', 4);

    //cy.get('button').contains('Submit').click();
    //const firstRow = cy.get('thead tr:first-child');
    //cy.log(firstRow);
    
    //equal(1).toBe
    //cy.get('tr').contains('George');
   })

   it.skip('should update a user', () => {
    cy.get('h1').contains(`Welcome ${user}!`);
   })
})