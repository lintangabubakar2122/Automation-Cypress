describe('Navigation Tests', () => {
  beforeEach(() => {
    cy.visit('/')
    cy.clearCookies()
    cy.clearLocalStorage()
  })

  it('should have clickable navigation links', () => {
    cy.get('nav').find('a').each(($link) => {
      expect($link).to.be.visible
    })
  })

  it('should navigate to Shop page', () => {
    cy.get('nav').contains(/shop/i).click()
    cy.url().should('include', '/shop')
  })

  it('should navigate to About page if available', () => {
    cy.get('nav').contains(/about/i).click()
    cy.url().should('include', '/about')
  })

  it('should navigate to Contact page if available', () => {
    cy.get('nav').contains(/contact/i).click()
    cy.url().should('include', '/contact')
  })

  it('should have working logo that returns to homepage', () => {
    cy.visit('/shop')
    cy.get('header').find('a').first().click()
    cy.url().should('eq', Cypress.config().baseUrl + '/')
  })

  it('should preserve page state when navigating', () => {
    cy.get('nav').contains(/shop/i).click()
    cy.url().should('include', '/shop')
    cy.go('back')
    cy.url().should('eq', Cypress.config().baseUrl + '/')
  })
})
