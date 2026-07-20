# Cypress Notes App Automation (M4ACE Assignment)

An automation suite for the Expand Testing Notes Application using Cypress with pure JavaScript and Page Object Model (POM).

## Getting Started

### Prerequisites
Make sure you have [Node.js](https://nodejs.org/) installed on your machine.

### Installation
1. Clone this repository and navigate into it:
```bash
   git clone https://github.com/Tavershima417/cypress-expanded-testing.git
   cd cypress-expanded-testing
```
2. Open the project in VS Code (optional):
```bash
   code .
```
3. Install the required dependencies:
```bash
   npm install
```

### Execution Instructions
Execute the automated test suite using either of the following methods:

1. Interactive Mode (Headed / Test Runner)
   To open the interactive Cypress Test Runner interface where you can pick and run individual specs visually:
   ```Bash
   npx cypress open

2. Headless Mode (CLI Execution)
   To run all automated test specs sequentially right inside your terminal:
   ```Bash
   npx cypress run

3. Run a Single Spec File
   To run one specific test file instead of the whole suite (useful during the review call):
```bash
   npx cypress run --spec "cypress/e2e/plain-tests/login.cy.js"
```

## Test Data Notes
Tests use a pre-registered test account defined in `cypress/fixtures/testData.json`. 

If running against a fresh environment, update this file with valid credentials for an account that already exists or create one with the link belowon.
```bash
(https://practice.expandtesting.com/notes/app/login)


