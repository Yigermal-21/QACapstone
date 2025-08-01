
import CandidatesPage from '../support/Pages/Candidatespage';
import candidateData from '../fixtures/candidateData.json';

describe('Candidate Module Tests', () => {
  let candidatePage;

  beforeEach(() => {
    cy.login(); // custom login command
    cy.visit('/web/index.php/recruitment/viewCandidates');
    candidatePage = new CandidatesPage();
  });
 afterEach(() => {
  // Always return to Candidate page by visiting URL (more reliable than clicking)
  cy.visit('/web/index.php/recruitment/viewCandidates');
});


  it('Add Candidate - Valid Data', () => {
    candidatePage.addCandidate(candidateData[0]);
    cy.contains('Successfully Saved').should('exist');
  });

  it('Add Candidate - Missing  Mandatory Fields', () => {
    candidatePage.addCandidate(candidateData[1]);
    cy.contains('Required').should('exist');
  });

  it('Search by Name', () => {
    candidatePage.searchByName(candidateData[2].searchName);
     cy.contains(candidateData[2].searchName).should('exist');
  });
  it('Search by Status', () => {
    candidatePage.filterByStatus(candidateData[3].searchStatus);
    cy.contains(candidateData[3].searchStatus).should('exist');
  });

it('should update candidate first name and email', () => {
  const candidate = candidateData[4];

  candidatePage.searchAndEditCandidateProfile(candidate.candidateName);
  candidatePage.editCandidateInfo(candidate.newFirstName, candidate.newEmail);

  cy.contains('Successfully Updated').should('exist');
});



});
