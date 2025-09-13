# BDD Test Execution Guide

## Overview

This project supports both traditional Playwright API tests and BDD (Behavior Driven Development) tests using Cucumber with Gherkin syntax.

## Setup

### 1. Install Dependencies

```bash
npm install
```

### 2. Install Playwright Browsers

```bash
npx playwright install
```

## Running BDD Tests from Feature Files

### Basic Commands

#### Run All BDD Tests
```bash
npm run test:bdd
```

#### Run BDD Tests with HTML Report
```bash
npm run test:bdd:html
```

#### Run BDD Tests with JSON Report
```bash
npm run test:bdd:json
```

### Running Tests by Tags

#### Run Only Smoke Tests
```bash
npm run test:bdd -- --tags "@smoke"
```

#### Run Only CRUD Tests
```bash
npm run test:bdd -- --tags "@create or @read or @update or @delete"
```

#### Run Authentication Tests
```bash
npm run test:bdd -- --tags "@auth"
```

#### Run Negative Tests
```bash
npm run test:bdd -- --tags "@negative"
```

#### Run Tests with Multiple Tags
```bash
# Run smoke AND create tests
npm run test:bdd -- --tags "@smoke and @create"

# Run smoke OR auth tests  
npm run test:bdd -- --tags "@smoke or @auth"

# Exclude negative tests
npm run test:bdd -- --tags "not @negative"
```

### Running Specific Feature Files

#### Run Single Feature File
```bash
npx cucumber-js tests/bdd/features/authentication.feature
```

#### Run Multiple Feature Files
```bash
npx cucumber-js tests/bdd/features/authentication.feature tests/bdd/features/health-check.feature
```

#### Run All Features in Directory
```bash
npx cucumber-js tests/bdd/features/
```

### Running Specific Scenarios

#### Run Scenario by Name
```bash
npx cucumber-js tests/bdd/features/booking-crud.feature --name "Create a new booking successfully"
```

#### Run Scenarios Matching Pattern
```bash
npx cucumber-js tests/bdd/features/ --name "authentication.*valid"
```

### Advanced Execution Options

#### Parallel Execution
```bash
npm run test:bdd -- --parallel 2
```

#### Dry Run (Check Syntax)
```bash
npm run test:bdd -- --dry-run
```

#### Verbose Output
```bash
npm run test:bdd -- --format progress-bar --format summary
```

#### Step-by-Step Execution
```bash
npm run test:bdd -- --fail-fast
```

### Profile-Based Execution

The project includes predefined profiles in `cucumber.js`:

#### Run Smoke Test Profile
```bash
npx cucumber-js --profile smoke
```

#### Run Regression Test Profile
```bash
npx cucumber-js --profile regression
```

#### Run Default Profile
```bash
npx cucumber-js
```

## Feature File Structure

### Available Feature Files

1. **authentication.feature** - Authentication scenarios
   - Valid credentials
   - Invalid credentials
   - Missing credentials

2. **booking-crud.feature** - CRUD operations
   - Create bookings
   - Read bookings
   - Update bookings
   - Delete bookings
   - Filtering operations

3. **health-check.feature** - API health validation
   - Ping endpoint testing

### Example Execution Commands

```bash
# Run all authentication tests
npm run test:bdd -- tests/bdd/features/authentication.feature

# Run only create booking scenarios
npm run test:bdd -- --tags "@create"

# Run smoke tests with HTML report
npm run test:bdd:html -- --tags "@smoke"

# Run all tests except negative ones
npm run test:bdd -- --tags "not @negative"

# Run specific scenario
npx cucumber-js tests/bdd/features/booking-crud.feature --name "Create a new booking successfully"
```

## Environment Variables

You can set environment variables to customize test execution:

```bash
# Set base URL
export BASE_URL=https://restful-booker.herokuapp.com

# Set timeout
export CUCUMBER_TIMEOUT=30000

# Run tests
npm run test:bdd
```

## Reports and Output

### Report Locations

- **HTML Report**: `reports/cucumber-report.html`
- **JSON Report**: `reports/cucumber-report.json`
- **Console Output**: Real-time progress and results

### Viewing Reports

```bash
# Open HTML report in browser
start reports/cucumber-report.html  # Windows
open reports/cucumber-report.html   # Mac
xdg-open reports/cucumber-report.html  # Linux
```

## Debugging BDD Tests

### Debug Mode
```bash
# Add debugging information
npm run test:bdd -- --format json:reports/debug.json --format progress-bar
```

### Step Definitions Debugging
Add console.log statements in step definitions:

```typescript
When('I create a new booking', async function(this: CustomWorld) {
  console.log('Creating booking with data:', this.bookingData);
  // ... rest of step
});
```

### World State Inspection
Access the world object to inspect state between steps:

```typescript
Then('the booking should be created successfully', function(this: CustomWorld) {
  console.log('Current world state:', {
    createdBookingId: this.createdBookingId,
    response: this.response,
    isAuthenticated: this.isAuthenticated
  });
  // ... assertions
});
```

## Common Issues and Solutions

### 1. Module Resolution Issues
```bash
# Ensure ts-node is properly configured
npm install --save-dev ts-node @types/node
```

### 2. Step Definition Not Found
- Check that step definitions match exactly with feature file text
- Verify cucumber.js configuration includes correct paths
- Ensure step definition files are in the correct directory

### 3. Authentication Failures
- Verify API is accessible
- Check credentials in test-data.ts
- Ensure authentication step is called before protected operations

### 4. Timeout Issues
```bash
# Increase timeout
npm run test:bdd -- --timeout 60000
```

## Best Practices

1. **Tag Organization**: Use meaningful tags for test categorization
2. **Data Management**: Keep test data centralized in test-data.ts
3. **Step Reusability**: Write generic, reusable step definitions
4. **Error Handling**: Include proper error handling in step definitions
5. **Cleanup**: Ensure proper cleanup in hooks to avoid test interference

## Continuous Integration

For CI/CD pipelines, use these commands:

```bash
# Install dependencies
npm ci

# Install browsers
npx playwright install --with-deps

# Run tests with JSON output for CI
npm run test:bdd:json

# Generate reports
npm run test:bdd:html
```

## Custom Configurations

You can create custom configuration profiles by modifying `cucumber.js`:

```javascript
myCustomProfile: {
  require: ['tests/bdd/step-definitions/**/*.ts'],
  format: ['progress-bar'],
  paths: ['tests/bdd/features/booking-crud.feature'],
  tags: '@smoke and @create'
}
```

Then run:
```bash
npx cucumber-js --profile myCustomProfile
```
