// Cypress E2E Support File
// Custom commands and global configurations

before(() => {
  cy.clearCookies()
  cy.clearLocalStorage()
})

beforeEach(() => {
  cy.viewport(1280, 720)
})

afterEach(function() {
  if (this.currentTest && this.currentTest.state === 'failed') {
    cy.screenshot(`failure-${this.currentTest.title}`)
  }
})

Cypress.Commands.add('getByTestId', (selector) => {
  return cy.get(`[data-testid="${selector}"]`)
})

Cypress.Commands.add('getByText', (text) => {
  return cy.contains(text)
})
