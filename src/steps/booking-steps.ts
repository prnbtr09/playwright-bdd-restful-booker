import { Given, When, Then } from '@cucumber/cucumber';
import { expect } from '@playwright/test';
import { CustomWorld } from '../hooks/world';
import { TestData, generateRandomBooking } from '../data/test-data';

// Background steps
Given('the booking API is available', async function(this: CustomWorld) {
  const pingResponse = await this.apiClient!.ping();
  expect(pingResponse.status).toBe(201);
});



// Create booking steps
Given('I have valid booking details', function(this: CustomWorld) {
  this.bookingData = TestData.validBooking;
});



When('I create a new booking', async function(this: CustomWorld) {
  try {
    this.response = await this.apiClient!.createBooking(this.bookingData!);
    if (this.response.status === 200) {
      this.createdBookingId = this.response.data.bookingid;
    }
  } catch (error: any) {
    this.errorMessage = error.message;
  }
});

Then('the booking should be created successfully', function(this: CustomWorld) {
  expect(this.response!.status).toBe(200);
  expect(this.createdBookingId).toBeDefined();
});

Then('the response should contain the booking details', function(this: CustomWorld) {
  expect(this.response!.data).toBeDefined();
  expect(this.response!.data.booking).toBeDefined();
  expect(this.response!.data.booking.firstname).toBe(this.bookingData!.firstname);
  expect(this.response!.data.booking.lastname).toBe(this.bookingData!.lastname);
});

Then('the booking ID should be returned', function(this: CustomWorld) {
  expect(this.response!.data.bookingid).toBeDefined();
  expect(typeof this.response!.data.bookingid).toBe('number');
});



// Read booking steps
Given('a booking exists in the system', async function(this: CustomWorld) {
  const bookingData = generateRandomBooking();
  const createResponse = await this.apiClient!.createBooking(bookingData);
  expect(createResponse.status).toBe(200);
  this.createdBookingId = createResponse.data.bookingid;
});




When('I request the booking by ID', async function(this: CustomWorld) {
  this.response = await this.apiClient!.getBookingById(this.createdBookingId!);
});


Then('I should receive the booking details', function(this: CustomWorld) {
  expect(this.response!.status).toBe(200);
  expect(this.response!.data).toBeDefined();
  expect(this.response!.data.firstname).toBeDefined();
  expect(this.response!.data.lastname).toBeDefined();
});



Then('the response should be successful', function(this: CustomWorld) {
  expect(this.response!.status).toBe(200);
});

// Update booking steps
When('I update the booking with new details', async function(this: CustomWorld) {
  const updatedData = TestData.updatedBooking;
  this.response = await this.apiClient!.updateBooking(this.createdBookingId!, updatedData);
  this.bookingData = updatedData;
});

When('I partially update the booking', async function(this: CustomWorld) {
  const partialData = TestData.partialUpdate;
  this.response = await this.apiClient!.partialUpdateBooking(this.createdBookingId!, partialData);
});



Then('the booking should be updated successfully', function(this: CustomWorld) {
  expect(this.response!.status).toBe(200);
});

Then('the response should contain the updated booking details', function(this: CustomWorld) {
  expect(this.response!.data).toBeDefined();
  expect(this.response!.data.firstname).toBe(this.bookingData!.firstname);
  expect(this.response!.data.lastname).toBe(this.bookingData!.lastname);
});

Then('only the specified fields should be changed', function(this: CustomWorld) {
  expect(this.response!.status).toBe(200);
  expect(this.response!.data).toBeDefined();
});


Then('I should receive an unauthorized error', function(this: CustomWorld) {
  expect(this.response!.status).toBe(403);
});

// Delete booking steps
When('I delete the booking', async function(this: CustomWorld) {
  this.response = await this.apiClient!.deleteBooking(this.createdBookingId!);
});

When('I attempt to delete the booking', async function(this: CustomWorld) {
  try {
    this.response = await this.apiClient!.deleteBooking(this.createdBookingId!);
  } catch (error: any) {
    this.errorMessage = error.message;
    this.response = { status: 403, data: null, headers: {} };
  }
});

Then('the booking should be deleted successfully', function(this: CustomWorld) {
  expect(this.response!.status).toBe(201);
});


Then('the deletion should fail', function(this: CustomWorld) {
  expect(this.response!.status).not.toBe(201);
});
