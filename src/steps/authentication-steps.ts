import { Given, When, Then } from '@cucumber/cucumber';
import { expect } from '@playwright/test';
import { CustomWorld } from '../hooks/world';
import { TestData } from '../data/test-data';


Given('I have valid authentication credentials', async function(this: CustomWorld) {
  expect(TestData.validCredentials.username).toBeDefined();
  expect(TestData.validCredentials.password).toBeDefined();
});

// Authentication steps
Given('I am authenticated', async function(this: CustomWorld) {
  this.authToken = await this.apiClient!.authenticateBooking(TestData.validCredentials);
  this.isAuthenticated = true;
  expect(this.authToken).toBeDefined();
});

Given('I am not authenticated', function(this: CustomWorld) {
  this.isAuthenticated = false;
  this.authToken = undefined;
});


When('I authenticate with the API', async function(this: CustomWorld) {
  try {
    this.authToken = await this.apiClient!.authenticateBooking(TestData.validCredentials);
      this.response = { status: 200, data: { token: this.authToken }, headers: {} };
  } catch (error: any) {
    this.errorMessage = error.message;
    this.response = { status: 400, data: null, headers: {} };
  }
});

Then('I should receive an authentication token', function(this: CustomWorld) {
  expect(this.authToken).toBeDefined();
  expect(this.authToken).not.toBe('');
});
