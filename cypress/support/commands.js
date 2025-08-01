// ***********************************************
// This example commands.js shows you how to
// create various custom commands and overwrite
// existing commands.
//
// For more comprehensive examples of custom
// commands please read more here:
// https://on.cypress.io/custom-commands
// ***********************************************
//
//
// -- This is a parent command --
// Cypress.Commands.add('login', (email, password) => { ... })
//
//
Cypress.Commands.add('login', () => {
  cy.visit('/web/index.php/auth/login');
  cy.get('input[name="username"]').type('Admin');
  cy.get('input[name="password"]').type('admin123');
  cy.get('button[type="submit"]').click();
});

// Cypress.Commands.add('verifyDashboardLoaded', () => {
//   //cy.url().should('include', '/dashboard');
//   cy.get('.oxd-topbar-header-breadcrumb', { timeout: 15000 })
//     .should('be.visible')
//     .and('contain.text', 'Dashboard');
// });



// Reusable login command with default parameters
// Cypress.Commands.add('login', () => {
//   cy.visit(Cypress.env('login_url'));
//   cy.get('input[name="username"]').type(Cypress.env('username'));
//   cy.get('input[name="password"]').type(Cypress.env('password'));
//   cy.get('button[type="submit"]').click();
// });

// Dynamic navigation command
Cypress.Commands.add('navigateTo', (path) => {
  cy.visit(`${Cypress.env('baseUrl')}${path}`);
});

// Command to capture screenshot on failure (invoked via afterEach)
Cypress.Commands.add('captureScreenshotOnFailure', (testTitle) => {
  const formattedTitle = testTitle.replace(/ /g, '_');
  cy.screenshot(`failure_${formattedTitle}`);
});
// -- This is a child command --
// Cypress.Commands.add('drag', { prevSubject: 'element'}, (subject, options) => { ... })
//
//
// -- This is a dual command --
// Cypress.Commands.add('dismiss', { prevSubject: 'optional'}, (subject, options) => { ... })
//
//
// -- This will overwrite an existing command --
// Cypress.Commands.overwrite('visit', (originalFn, url, options) => { ... })

// Example usage of the login command
// cy.login(); // default Admin
// cy.login('JaneDoe', 'wrongPass'); // custom values