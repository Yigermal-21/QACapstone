
class VacanciesPage {
  addVacancy({ jobTitle, vacancyName, description, hiringManager, numberOfPositions }) {
    // Click Add and assert navigation to form (optional, if there's a URL change)
    cy.get('button').contains('Add').click();

    // Type vacancy name
    if (vacancyName) {
   cy.contains('label', 'Vacancy Name')        // find label with text "Vacancy Name"
  .parent()                                 // go to label wrapper div
  .siblings('div')                          // get sibling div that contains the input
  .find('input')                            // find the input inside that div
  .should('be.visible')
  .type(vacancyName);

    }
    // Select job title from dropdown
    if (jobTitle) {
      cy.get('.oxd-select-text').eq(0).click();
      cy.get('.oxd-select-dropdown').contains(jobTitle).click();
    }
    
    // Type description
    if (description) {
      cy.contains('label', 'Description')
  .parent()
  .siblings('div')
  .find('textarea')
  .should('be.visible')
  .clear()
  .type(description);

    }
    // Type hiring manager partial name to trigger autocomplete and select full name
    if (hiringManager) {
  const partialName = hiringManager.slice(0, 3); // first 3 letters

  cy.contains('label', 'Hiring Manager')
    .parent()
    .siblings('div')
    .find('input')
    .should('be.visible')
    .clear()
    .type(partialName);

  cy.get('.oxd-autocomplete-dropdown')
    .should('be.visible')
    .contains(hiringManager)
    .click({ force: true });
}
    // Type number of positions
    if (numberOfPositions) {
     cy.contains('label', 'Number of Positions')
  .parent()
  .siblings('div')
  .find('input')
  .should('be.visible')
  .clear()
  .type(numberOfPositions.toString());

    }

    // Click Save
    cy.get('button').contains('Save').click();
     //Assert success message
     //cy.contains('Successfully Saved').should('be.visible')

    //Assert success message appears (update selector/message based on your app)
    // cy.get('.oxd-toast-content')
    //   .should('be.visible')
    //   .and('contain.text', 'Successfully Added'); // or whatever success message

    // return this;
  }

  validateRequiredFieldErrors() {
    cy.get('.oxd-input-group__message').should('contain', 'Required');
  }
  searchVacancy({ jobTitle, hiringManager, status }) {
    // Job Title dropdown - first select
    if (jobTitle) {
      cy.get('.oxd-select-text').eq(0).click();
      cy.get('.oxd-select-dropdown').contains(jobTitle).click();
    }

    // Hiring Manager dropdown - third select (index 2)
    if (hiringManager) {
      cy.get('.oxd-select-text').eq(2).click();
      cy.get('.oxd-select-dropdown').contains(hiringManager).click();
    }

    // Status dropdown - fourth select (index 3)
    if (status) {
      cy.get('.oxd-select-text').eq(3).click();
      cy.get('.oxd-select-dropdown').contains(status).click();
    }

    // Click Search button
    cy.get('button').contains('Search').click();
  }

  // verifyVacancyInList(text) {
  //   cy.get('.oxd-table-body').should('contain.text', text);
  // }

verifyVacancyInList(expectedJobTitle) {
  // Wait for table body and ensure at least one row appears
  cy.get('.oxd-table-body', { timeout: 10000 }).should('exist');

  // Check if any row contains the expected job title in the correct column
  cy.get('.oxd-table-row').should('exist').then(rows => {
    const found = [...rows].some(row => {
      const jobTitleCell = Cypress.$(row).find('.oxd-table-cell').eq(2).text().trim(); // 2nd column (Vacancy, Job Title, Hiring Manager...)
      return jobTitleCell.includes(expectedJobTitle);
    });

    expect(found, `Expected vacancy list to contain job title: "${expectedJobTitle}"`).to.be.true;
  });
}

} 


export default VacanciesPage;
