
import LoginPage from '../support/pages/LoginPage';
import loginData from '../fixtures/loginData.json';

describe('Login Scenarios', () => {
  const loginPage = new LoginPage();

  beforeEach(() => {
    cy.visit('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');
  });

  loginData.forEach((data) => {
    it(`${data.id}: ${data.description}`, () => {
      if (data.username !== '') {
        loginPage.enterUsername(data.username);
      }

      if (data.password !== '') {
        loginPage.enterPassword(data.password);
      }

      loginPage.submit();

     if (data.expectedResult === 'Dashboard') {
      // Wait for dashboard header text after successful login
        cy.get('h6.oxd-text--h6.oxd-topbar-header-breadcrumb-module', { timeout: 15000 })
    .should('not.have.text', '') // Wait for rendering
    .should('contain.text', 'Dashboard');
     cy.url().should('include', '/dashboard/index');

      } else if (data.expectedResult === 'Invalid credentials') {
        cy.get('.oxd-alert-content-text', { timeout: 10000 })
          .should('contain.text', 'Invalid credentials');
      } else if (data.expectedResult === 'Required') {
        // Username required?
        if (data.username === '') {
          cy.get('input[name="username"]')
            .parents('.oxd-input-group')
            .within(() => {
              cy.contains('Required').should('be.visible');
            });
        }

        // Password required?
        if (data.password === '') {
          cy.get('input[name="password"]')
            .parents('.oxd-input-group')
            .within(() => {
              cy.contains('Required').should('be.visible');
            });
        }
      }
    });
  });
  

  it.skip ('data.id: Account Lockout After Multiple Invalid Attempts', () => {
  const username = 'user1234'; // Use the username from your fixture
  const invalidPassword = 'wrongPassword';

  // Repeat invalid login attempts
  for (let i = 0; i < 11; i++) {
    cy.visit('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');

    cy.get('input[name="username"]').clear().type(username);
    cy.get('input[name="password"]').clear().type(invalidPassword);
    cy.get('button[type="submit"]').click();

    cy.wait(1000); // wait for error message to show
  }

  // After last failed attempt, check if "Account locked" message is shown
  cy.get('.oxd-alert-content-text', { timeout: 10000 })
    .should('contain.text', 'Account locked');
});
});
