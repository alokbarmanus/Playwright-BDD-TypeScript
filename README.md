# Playwright-BDD-TypeScript

This project is a Playwright BDD framework using TypeScript, following the Page Object Model (POM) pattern for maintainability and reusability.

## Features
- Playwright Native Page Object Model
- Cucumber BDD with hooks
- BasePage class for shared actions
- Application properties in a separate config file
- Data-driven testing with JSON

## Folder Structure
- `src/pages/` - Page Object classes (TypeScript)
- `src/tests/features/` - Gherkin feature files
- `src/tests/step-definitions/` - Step definitions (TypeScript)
- `src/utils/` - Hooks and config (TypeScript)
- `data/` - Test data JSON

## Demo Application
[OrangeHRM Demo](https://opensource-demo.orangehrmlive.com/web/index.php)

## Getting Started
1. Install dependencies:
   ```bash
   npm install
   ```
2. Run tests (TypeScript):
   ```bash
   npm test
   ```
