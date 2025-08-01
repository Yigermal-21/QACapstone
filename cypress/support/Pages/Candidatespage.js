
export default class CandidatesPage {
  addCandidate(data) {
    cy.contains('button', 'Add').click();
    //cy.get('.orangehrm-header-container > .oxd-button').click();
    if (data.firstName) cy.get('.--name-grouped-field > :nth-child(1) > :nth-child(2) > .oxd-input').type(data.firstName);
    if(data.lastName)cy.get('.--name-grouped-field > :nth-child(3) > :nth-child(2) > .oxd-input')
  .type(data.lastName);
    if (data.email) cy.contains('label', 'Email').parents('.oxd-input-group').find('input').type(data.email);
    if (data.contact) cy.contains('label', 'Contact').parents('.oxd-input-group').find('input').type(data.contact);

    cy.get('.oxd-button--secondary').click();
  }
//Missing field test
addCandidate(data) {
    cy.contains('button', 'Add').click();
    //cy.get('.orangehrm-header-container > .oxd-button').click();
    if (data.firstName) cy.get('input.orangehrm-firstname[name="firstName"]').type(data.firstName);
    //if (data.firstName) cy.get('.--name-grouped-field > :nth-child(1) > :nth-child(2) > .oxd-input').type(data.firstName);
    if(data.lastName)cy.get('.--name-grouped-field > :nth-child(3) > :nth-child(2) > .oxd-input')
  .type(data.lastName);
    if (data.email) cy.contains('label', 'Email').parents('.oxd-input-group').find('input').type(data.email);
    cy.get('.oxd-button--secondary').click();
  }
 
searchByName(name) {
  cy.get('.oxd-autocomplete-text-input > input')
    .clear()
    .type(name.slice(0, 3));//this trigger autocomplete

    // Waits for and finds a dropdown option that contains the full name
  cy.contains('.oxd-autocomplete-option', name, { timeout: 6000 }).click();//The 6000ms timeout ensures Cypress retries long enough for the suggestion to appear.

  cy.get('.oxd-form-actions > .oxd-button--secondary').click();

  // Wait and verify candidate appears in results table
  cy.contains('.oxd-table-cell', name, { timeout: 10000 })
  .should('be.visible');

}

  filterByStatus(status) {
  // Click the dropdown to open the list
  cy.get(':nth-child(4) .oxd-select-text').click();

  // Click the matching status option from the dropdown
  cy.contains('.oxd-select-dropdown .oxd-select-option', status).click();

  // Submit the filter form
  cy.get('.oxd-form-actions > .oxd-button--secondary').click();
}

searchAndEditCandidateProfile(name) {
   cy.get('.oxd-autocomplete-text-input > input')
    .clear()
    .type(name.slice(0, 3));//this trigger autocomplete

    // Waits for and finds a dropdown option that contains the full name
  cy.contains('.oxd-autocomplete-option', name, { timeout: 6000 }).click();//The 6000ms timeout ensures Cypress retries long enough for the suggestion to appear.

  cy.get('.oxd-form-actions > .oxd-button--secondary').click();

  // Wait and verify candidate appears in results table
 cy.contains('.oxd-table-cell', name, { timeout: 10000 })
  .should('be.visible');


  // Find the candidate row in results table and click View button
  cy.contains('.oxd-table-cell', name, { timeout: 10000 }) // find cell with name
  .should('be.visible')
  .parents('.oxd-table-row') // go to the full row
  .within(() => {
    cy.get('.oxd-table-cell-actions button').first().click(); // click the first action (eye)
  });


  }


editCandidateInfo(firstName, email) {
  // 1. Enable Edit Mode
  cy.get('.oxd-switch-input').click({ force: true });

  // 2. Update First Name
  cy.get('input.orangehrm-firstname[name="firstName"]').should('not.be.disabled').clear().type(firstName);

  // 3. Update Email
  cy.get('label:contains("Email")')
    .parents('.oxd-input-group')
    .find('input')
    .should('not.be.disabled')
    .clear()
    .type(email);

  // 4. Save
  cy.get('button[type="submit"]').click();
}

}








