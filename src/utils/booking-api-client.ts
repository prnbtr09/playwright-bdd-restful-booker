import { APIRequestContext, expect } from '@playwright/test';
import { ENV } from '../config/environment';
import { CoreAPIClient } from './core-api-client';

import { 
  Booking, 
  BookingResponse, 
  AuthToken, 
  AuthCredentials, 
  BookingFilter,
  APIResponse 
} from '../types/booking.types';

export class BookingAPIClient extends CoreAPIClient {
  constructor(request: APIRequestContext, baseURL = ENV.BASE_URL) {
    super(request, baseURL);
  }

  /**
   * Authenticate with booking API credentials
   */
  async authenticateBooking(credentials: AuthCredentials): Promise<string> {
    const response = await super.authenticate<AuthCredentials, AuthToken>('/auth', credentials);
    
    if (!response.data.token) {
      throw new Error('Authentication failed: No token received');
    }
    
    this.setAuthToken(response.data.token);
    return response.data.token;
  }

  /**
   * Get all booking IDs with optional filtering
   */
  async getAllBookingIds(filter?: BookingFilter): Promise<number[]> {
    const params: Record<string, string> = {};
    
    if (filter) {
      Object.entries(filter).forEach(([key, value]) => {
        if (value) params[key] = value;
      });
    }

    const response = await this.get<Array<{ bookingid: number }>>('/booking', { params });
    expect(response.status).toBe(200);
    
    return response.data.map(booking => booking.bookingid);
  }

  /**
   * Get booking details by ID
   */
  async getBookingById(bookingId: number): Promise<APIResponse<Booking>> {
    return await this.get<Booking>(`/booking/${bookingId}`);
  }

  /**
   * Create a new booking
   */
  async createBooking(booking: Booking): Promise<APIResponse<BookingResponse>> {
    return await this.post<BookingResponse>('/booking', { data: booking });
  }

  /**
   * Update existing booking (requires authentication)
   */
  async updateBooking(bookingId: number, booking: Booking): Promise<APIResponse<Booking>> {
    if (!this.getAuthToken()) {
      throw new Error('Authentication required for updating booking');
    }

    return await this.put<Booking>(`/booking/${bookingId}`, { data: booking });
  }

  /**
   * Partially update booking (requires authentication)
   */
  async partialUpdateBooking(bookingId: number, partialBooking: Partial<Booking>): Promise<APIResponse<Booking>> {
    if (!this.getAuthToken()) {
      throw new Error('Authentication required for updating booking');
    }

    return await this.patch<Booking>(`/booking/${bookingId}`, { data: partialBooking });
  }

  /**
   * Delete booking (requires authentication)
   */
  async deleteBooking(bookingId: number): Promise<APIResponse<void>> {
    if (!this.getAuthToken()) {
      throw new Error('Authentication required for deleting booking');
    }

    return await this.delete<void>(`/booking/${bookingId}`);
  }

  /**
   * Health check endpoint
   */
  async ping(): Promise<APIResponse<string>> {
    return await this.getText('/ping');
  }

  /**
   * Convenience method to check if authenticated
   */
  isAuthenticated(): boolean {
    return !!this.getAuthToken();
  }

  /**
   * Logout by clearing the auth token
   */
  logout(): void {
    this.clearAuthToken();
  }
}
