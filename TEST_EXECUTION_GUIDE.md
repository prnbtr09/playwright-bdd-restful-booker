# How to Execute Test Cases

## Overview

This project contains comprehensive API test cases for the Restful Booker API. You can execute tests in multiple ways:

## 1. Regular Playwright API Tests (Recommended)

### Run All API Tests
```bash
npx playwright test
```

### Run Specific Test Files
```bash
# Authentication tests
npx playwright test authentication.spec.ts

# CRUD operations tests  
npx playwright test booking-crud.spec.ts

# Edge cases and validation tests
npx playwright test booking-edge-cases.spec.ts

# Health check tests
npx playwright test health-check.spec.ts
```

### Run Tests by Grep Pattern
```bash
# Run all create tests
npx playwright test --grep "create"

# Run all authentication tests
npx playwright test --grep "authentication"

# Run all CRUD tests
npx playwright test --grep "CRUD"

# Run smoke tests (if tagged)
npx playwright test --grep "smoke"
```

### Run Tests in Different Modes
```bash
# Run in headed mode (see browser)
npx playwright test --headed

# Run in debug mode
npx playwright test --debug

# Run in UI mode
npx playwright test --ui

# Run with specific browser
npx playwright test --project=chromium
```

### Run Specific Test Suites
```bash
# Run only API tests project
npx playwright test --project=api-tests

# Run tests from specific directory
npx playwright test tests/api/
```

## 2. BDD Tests from Feature Files (Advanced)

### Prerequisites for BDD
```bash
# Install dependencies
npm install

# Install Playwright browsers
npx playwright install
```

### Basic BDD Commands
```bash
# Run all BDD tests
npm run test:bdd

# Run with HTML report
npm run test:bdd:html

# Run with JSON report  
npm run test:bdd:json
```

### Run BDD Tests by Tags
```bash
# Run smoke tests only
npm run test:bdd -- --tags "@smoke"

# Run CRUD tests only
npm run test:bdd -- --tags "@create or @read or @update or @delete"

# Run authentication tests
npm run test:bdd -- --tags "@auth"

# Run negative tests
npm run test:bdd -- --tags "@negative"

# Exclude negative tests
npm run test:bdd -- --tags "not @negative"
```

### Run Specific Feature Files
```bash
# Run authentication feature
npx cucumber-js tests/bdd/features/authentication.feature

# Run booking CRUD feature
npx cucumber-js tests/bdd/features/booking-crud.feature

# Run health check feature
npx cucumber-js tests/bdd/features/health-check.feature
```

### Run Specific Scenarios
```bash
# Run scenario by name
npx cucumber-js tests/bdd/features/booking-crud.feature --name "Create a new booking successfully"

# Run scenarios matching pattern
npx cucumber-js tests/bdd/features/ --name "authentication.*valid"
```

## 3. Test Execution Examples

### Complete Test Suite Execution
```bash
# Run all tests
npm test

# Run with reports
npm test && npx playwright show-report
```

### Targeted Testing
```bash
# Test specific functionality
npx playwright test --grep "create.*booking"

# Test error scenarios
npx playwright test --grep "invalid|error|fail"

# Test performance scenarios  
npx playwright test --grep "performance|timeout"
```

### Development Testing
```bash
# Run tests in watch mode (if configured)
npx playwright test --watch

# Run failed tests only
npx playwright test --last-failed

# Run tests with retries
npx playwright test --retries=3
```

## 4. Available Test Categories

### Authentication Tests
- ✅ Valid credentials authentication
- ✅ Invalid credentials handling
- ✅ Missing credentials validation

### CRUD Operations
- **Create**: New booking creation, validation, edge cases
- **Read**: Booking retrieval, filtering, non-existent records
- **Update**: Full/partial updates, authorization, validation
- **Delete**: Booking deletion, authorization, cleanup

### Edge Cases
- ✅ Boundary value testing
- ✅ Special character handling
- ✅ Unicode support
- ✅ Concurrency testing
- ✅ Performance validation

### Health Checks
- ✅ API availability
- ✅ Response validation

## 5. Test Reports and Output

### View HTML Reports
```bash
# After test execution
npx playwright show-report

# Or open directly
start playwright-report/index.html  # Windows
open playwright-report/index.html   # Mac
```

### Report Locations
- **Playwright Reports**: `playwright-report/`
- **Test Results**: `test-results/`
- **BDD Reports**: `reports/`

## 6. Environment Configuration

### Set Custom Base URL
```bash
# PowerShell
$env:BASE_URL="https://restful-booker.herokuapp.com"
npx playwright test

# Bash
BASE_URL=https://restful-booker.herokuapp.com npx playwright test
```

### Debug Mode
```bash
# Enable debug logging
$env:DEBUG="pw:api"
npx playwright test
```

## 7. Continuous Integration

### CI Commands
```bash
# Install dependencies
npm ci

# Install browsers
npx playwright install --with-deps

# Run tests
npm test

# Generate reports
npx playwright show-report
```

## 8. Quick Commands Reference

| Command | Description |
|---------|-------------|
| `npm test` | Run all Playwright tests |
| `npm run test:bdd` | Run all BDD tests |
| `npx playwright test --headed` | Run tests with browser UI |
| `npx playwright test --debug` | Run tests in debug mode |
| `npx playwright test --ui` | Run tests in Playwright UI mode |
| `npx playwright test --grep "auth"` | Run tests containing "auth" |
| `npx playwright show-report` | View test report |

## 9. Troubleshooting

### Common Issues
1. **Module not found**: Run `npm install`
2. **Browser not found**: Run `npx playwright install`
3. **TypeScript errors**: Check `tsconfig.json` configuration
4. **API timeouts**: Increase timeout in `playwright.config.ts`

### Debug Failed Tests
```bash
# Run specific failing test with debug
npx playwright test booking-crud.spec.ts --debug

# View trace file
npx playwright show-trace test-results/[test-name]/trace.zip
```

## 10. Best Practices

1. **Start with Playwright tests** - They're simpler and more reliable
2. **Use grep patterns** for targeted testing
3. **Run in headed mode** when debugging
4. **Check reports** after test execution
5. **Use tags and descriptions** for better organization
6. **Clean up test data** to avoid interference

Choose the execution method that best fits your needs:
- **Playwright API tests** for comprehensive API testing
- **BDD tests** for business-readable scenarios
- **Specific test files** for focused testing
- **Grep patterns** for cross-cutting concerns
