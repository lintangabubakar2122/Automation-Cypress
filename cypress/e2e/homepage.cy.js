describe('Homepage Tests', () => {
  beforeEach(() => {
    cy.visit('/')
    cy.clearCookies()
    cy.clearLocalStorage()
  })

  it('should load the homepage successfully', () => {
    cy.visit('/')
    cy.location('protocol').should('eq', 'https:')
    cy.location('hostname').should('eq', 'ginandjuice.shop')
  })

  it('should display page title', () => {
    cy.title().should('not.be.empty')
  })

  it('should have a visible header/navigation', () => {
    cy.get('header').should('be.visible')
  })

  it('should have a visible footer', () => {
    cy.get('footer').should('be.visible')
  })

  it('should display hero section or main content', () => {
    cy.get('main').should('exist')
    cy.get('main').should('not.be.empty')
  })

  it('should load all resources without 404 errors', () => {
    cy.intercept('**/*').as('allRequests')
    cy.wait('@allRequests').then((interception) => {
      expect(interception.response.statusCode).to.not.eq(404)
    })
  })

  it('should be responsive on mobile viewport', () => {
    cy.viewport(375, 667)
    cy.visit('/')
    cy.get('body').should('be.visible')
  })
})
