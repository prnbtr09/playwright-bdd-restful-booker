import { Booking } from '../types/booking.types';

export const TestData = {
  // Valid booking data
  validBooking: {
    firstname: "John",
    lastname: "Doe",
    totalprice: 150,
    depositpaid: true,
    bookingdates: {
      checkin: "2024-01-01",
      checkout: "2024-01-05"
    },
    additionalneeds: "Breakfast"
  } as Booking,

  // Updated booking data
  updatedBooking: {
    firstname: "Jane",
    lastname: "Smith",
    totalprice: 200,
    depositpaid: false,
    bookingdates: {
      checkin: "2024-02-01",
      checkout: "2024-02-07"
    },
    additionalneeds: "Lunch"
  } as Booking,

  // Partial update data
  partialUpdate: {
    firstname: "Updated John",
    totalprice: 175
  } as Partial<Booking>,



  // Authentication credentials
  validCredentials: {
    username: "admin",
    password: "password123"
  }


};

export const generateRandomBooking = (): Booking => {
  const randomId = Math.floor(Math.random() * 1000);
  return {
    firstname: `TestUser${randomId}`,
    lastname: `LastName${randomId}`,
    totalprice: Math.floor(Math.random() * 500) + 50,
    depositpaid: Math.random() > 0.5,
    bookingdates: {
      checkin: "2024-03-01",
      checkout: "2024-03-07"
    },
    additionalneeds: "WiFi"
  };
};
