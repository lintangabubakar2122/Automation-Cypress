# Gin and Juice Shop - Cypress Test Suite

Automated E2E tests for https://ginandjuice.shop/ built with Cypress.

## Prerequisites

- Node.js 18+ installed
- npm or yarn package manager

## Installation

```bash
npm install
```

## Running Tests

### Run all tests (headless)
```bash
npm test
```

### Open Cypress Test Runner (interactive mode)
```bash
npm run test:open
```

### Run specific browser
```bash
npm run test:chrome
```

### Run in headed mode (see browser)
```bash
npm run test:headed
```

## Test Structure

- `cypress/e2e/homepage.cy.js` - Homepage functionality tests
- `cypress/e2e/navigation.cy.js` - Navigation and link tests
- `cypress/e2e/products.cy.js` - Product listing and details tests
- `cypress/e2e/cart.cy.js` - Shopping cart tests

## Configuration

Edit `cypress.config.js` to modify:
- Base URL
- Viewport settings
- Timeouts
- Screenshot/video behavior

## Test Coverage

- Homepage loading and rendering
- Navigation links functionality
- Product listing pages
- Shopping cart operations
- Responsive design verification
