import { Before, After, BeforeAll, AfterAll } from '@cucumber/cucumber';
import { CustomWorld } from './world';

BeforeAll(async function() {
  console.log('Starting BDD Test Suite...');
});

Before(async function(this: CustomWorld) {
  await this.init();
});

After(async function(this: CustomWorld) {
  // Cleanup created bookings
  if (this.createdBookingId && this.apiClient && this.isAuthenticated) {
    try {
      await this.apiClient.deleteBooking(this.createdBookingId);
    } catch (error) {
      console.log(`Cleanup failed for booking ${this.createdBookingId}:`, error);
    }
  }
  
  await this.cleanup();
});

AfterAll(async function() {
  console.log('BDD Test Suite completed.');
});
