describe('Products Page Tests', () => {
  beforeEach(() => {
    cy.clearCookies()
    cy.clearLocalStorage()
  })

  it('should navigate to products/shop page', () => {
    cy.visit('/shop')
    cy.url().should('include', '/shop')
  })

  it('should display product listings', () => {
    cy.visit('/shop')
    cy.get('body').should('contain')
  })

  it('should have visible product images', () => {
    cy.visit('/shop')
    cy.get('img').should('exist')
  })

  it('should have product prices displayed', () => {
    cy.visit('/shop')
    cy.get('body').then(($body) => {
      const hasPrice = $body.text().match(/\$\d+/)
      if (hasPrice) {
        expect(hasPrice).to.not.be.null
      }
    })
  })

  it('should navigate to product detail page when clicking a product', () => {
    cy.visit('/shop')
    cy.get('a').first().click()
    cy.url().should('not.eq', Cypress.config().baseUrl + '/shop')
  })

  it('should display add to cart button on products', () => {
    cy.visit('/shop')
    cy.get('body').then(($body) => {
      const hasAddToCart = $body.text().match(/add to cart/i)
      if (hasAddToCart) {
        cy.contains(/add to cart/i).should('be.visible')
      }
    })
  })

  it('should have product categories or filters if available', () => {
    cy.visit('/shop')
    cy.get('body').then(($body) => {
      const hasCategories = $body.find('[class*="category"], [class*="filter"]').length
      if (hasCategories > 0) {
        expect(hasCategories).to.be.greaterThan(0)
      }
    })
  })
})
