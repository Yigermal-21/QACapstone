
import VacanciesPage from '../support/Pages/VacanciesPage';
import vacanciesData from '../fixtures/vacancyData.json';

const vacancyPage = new VacanciesPage(); // FIX: was wrongly called `VacancyPage`

describe('Recruitment - Vacancy Tests', () => {
  beforeEach(() => {
    cy.login(); // Assumes custom Cypress command for login exists
    cy.visit('/web/index.php/recruitment/viewJobVacancy');
  });

  it('TC_VAC_001 - should add a new vacancy successfully', () => {
  const vacancy = vacanciesData[0];
  vacancyPage.addVacancy(vacancy);
  // vacancyPage.verifyVacancyInList(vacancy.vacancyName);
 
});

 it('TC_VAC_002 - Validate Mandatory Fields', () => {
  vacancyPage.addVacancy(vacanciesData[1]); // VacancyData[1] has empty fields
  vacancyPage.validateRequiredFieldErrors();
});

it('TC_VAC_003 - should return correct search results for filters', () => {
  const filter = vacanciesData[2].filter;  // index 2 for TC_VAC_003
  vacancyPage.searchVacancy(filter);
  vacancyPage.verifyVacancyInList(filter.jobTitle);
});


});
