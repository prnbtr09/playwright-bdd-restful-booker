# Restful Booker API Test Suite

This project contains comprehensive API test cases for the Restful Booker API using Playwright with TypeScript.

## Overview

The Restful Booker API is a RESTful web service that provides booking management functionality including:
- Creating new bookings
- Retrieving booking information
- Updating existing bookings
- Deleting bookings
- Authentication for secure operations

## Project Structure

```
RestFulPlaywright/
├── tests/
│   ├── api/
│   │   ├── authentication.spec.ts      # Authentication tests
│   │   ├── booking-crud.spec.ts        # CRUD operation tests
│   │   ├── booking-edge-cases.spec.ts  # Edge cases and validation tests
│   │   └── health-check.spec.ts        # API health check tests
│   └── bdd/
│       ├── features/                   # BDD feature files (Gherkin)
│       └── step-definitions/           # BDD step definitions
├── utils/
│   ├── booking-api-client.ts          # API client wrapper
│   └── test-data.ts                   # Test data and utilities
├── types/
│   └── booking.types.ts               # TypeScript type definitions
├── playwright.config.ts               # Playwright configuration
├── package.json                       # Dependencies and scripts
└── tsconfig.json                     # TypeScript configuration
```

## Test Coverage

### Authentication Tests
- ✅ Successful authentication with valid credentials
- ✅ Authentication failure with invalid credentials
- ✅ Authentication failure with missing credentials

### CRUD Operations Tests

#### Create Booking
- ✅ Create booking with valid data
- ✅ Create booking with minimal required fields
- ✅ Create booking with additional needs
- ✅ Handle invalid booking data

#### Read Booking
- ✅ Retrieve all booking IDs
- ✅ Retrieve specific booking by ID
- ✅ Handle non-existent booking ID
- ✅ Filter bookings by firstname and lastname
- ✅ Filter bookings by check-in and check-out dates

#### Update Booking
- ✅ Complete booking update (PUT)
- ✅ Partial booking update (PATCH)
- ✅ Update without authentication (should fail)
- ✅ Update non-existent booking (should fail)

#### Delete Booking
- ✅ Delete existing booking
- ✅ Delete without authentication (should fail)
- ✅ Delete non-existent booking (should fail)

### Edge Cases and Validation Tests
- ✅ Bookings with very long names
- ✅ Bookings with zero/negative prices
- ✅ Bookings with invalid date ranges
- ✅ Bookings with special characters
- ✅ Bookings with unicode characters
- ✅ Concurrent booking creation
- ✅ Performance validation

### Health Check Tests
- ✅ API ping/health check

## Installation and Setup

1. Install dependencies:
```bash
npm install
```

2. Install Playwright browsers:
```bash
npx playwright install
```

## Running Tests

### Run all tests
```bash
npm test
```

### Run tests in headed mode
```bash
npm run test:headed
```

### Run tests with debug mode
```bash
npm run test:debug
```

### Run specific test file
```bash
npx playwright test authentication.spec.ts
```

### Run tests with specific tag/grep
```bash
npx playwright test --grep "create"
npx playwright test --grep "authentication"
```

### Run tests in UI mode
```bash
npm run test:ui
```

## Test Reports

### View HTML report
```bash
npm run test:report
```

Reports are generated in the `playwright-report` directory and include:
- Test execution results
- Screenshots on failure
- Video recordings on failure
- Trace files for debugging

## API Endpoints Tested

Base URL: `https://restful-booker.herokuapp.com`

| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|---------------|
| GET | `/ping` | Health check | No |
| POST | `/auth` | Authentication | No |
| GET | `/booking` | Get all booking IDs | No |
| GET | `/booking/{id}` | Get booking by ID | No |
| POST | `/booking` | Create new booking | No |
| PUT | `/booking/{id}` | Update booking | Yes |
| PATCH | `/booking/{id}` | Partial update booking | Yes |
| DELETE | `/booking/{id}` | Delete booking | Yes |

## Test Data

Default test credentials:
- Username: `admin`
- Password: `password123`

Test data includes:
- Valid booking objects
- Invalid booking objects for negative testing
- Boundary value test cases
- Performance test scenarios

## Configuration

### Playwright Configuration
- Base URL: `https://restful-booker.herokuapp.com`
- Retry: 2 times in CI, 0 locally
- Parallel execution enabled
- Screenshots on failure
- Video on failure
- Trace on first retry

### TypeScript Configuration
- Target: ES2020
- Module: NodeNext
- Strict mode enabled
- Types: node, @playwright/test

## Best Practices Implemented

1. **Page Object Model**: API client abstraction for reusable methods
2. **Test Data Management**: Centralized test data with utilities
3. **Error Handling**: Proper error handling and assertions
4. **Test Isolation**: Each test is independent with proper setup/teardown
5. **Type Safety**: Full TypeScript implementation with proper types
6. **Reporting**: Comprehensive reporting with multiple formats
7. **Configuration Management**: Environment-based configuration
8. **Code Organization**: Logical file structure and separation of concerns

## Known API Behaviors

1. The API resets itself every 10 minutes to default state
2. Some operations may have eventual consistency
3. Invalid data is often accepted (minimal server-side validation)
4. Authentication token has limited lifetime
5. Concurrent operations are supported

## Troubleshooting

### Common Issues

1. **Authentication failures**: Ensure correct credentials are used
2. **Timeout errors**: API may be slow, increase timeout in config
3. **404 errors**: Booking may have been deleted or doesn't exist
4. **Rate limiting**: Space out requests if hitting rate limits

### Debug Mode
Use `--debug` flag to step through tests:
```bash
npx playwright test --debug authentication.spec.ts
```

### Trace Analysis
Traces are captured on first retry. Use Playwright trace viewer:
```bash
npx playwright show-trace test-results/path-to-trace.zip
```
