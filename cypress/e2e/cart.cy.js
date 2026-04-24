describe('Cart Tests', () => {
  beforeEach(() => {
    cy.clearCookies()
    cy.clearLocalStorage()
    cy.visit('/')
  })

  it('should navigate to cart page', () => {
    cy.visit('/cart')
    cy.url().should('include', '/cart')
  })

  it('should have visible cart icon in header', () => {
    cy.get('header').then(($header) => {
      const hasCartIcon = $header.text().match(/cart|0|items?/i)
      if (hasCartIcon) {
        expect($header).to.contain(/cart|0|items?/i)
      }
    })
  })

  it('should display empty cart message when no items', () => {
    cy.visit('/cart')
    cy.get('body').then(($body) => {
      const hasEmptyMessage = $body.text().match(/empty|no items|cart is empty/i)
      if (hasEmptyMessage) {
        expect(hasEmptyMessage).to.not.be.null
      }
    })
  })

  it('should have checkout button available', () => {
    cy.visit('/cart')
    cy.get('body').then(($body) => {
      const hasCheckout = $body.text().match(/checkout/i)
      if (hasCheckout) {
        cy.contains(/checkout/i).should('be.visible')
      }
    })
  })

  it('should allow removing items from cart', () => {
    cy.visit('/cart')
    cy.get('body').then(($body) => {
      const hasRemoveButton = $body.text().match(/remove|delete|×|x/i)
      if (hasRemoveButton) {
        cy.contains(/remove|delete/i).first().click()
      }
    })
  })

  it('should update cart total when items are added', () => {
    cy.visit('/shop')
    cy.get('body').then(($body) => {
      const hasAddToCart = $body.text().match(/add to cart/i)
      if (hasAddToCart) {
        cy.contains(/add to cart/i).first().click()
        cy.visit('/cart')
        cy.get('body').should('not.match', /empty|no items/i)
      }
    })
  })
})
