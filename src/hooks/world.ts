import { World, IWorldOptions, setWorldConstructor, setDefaultTimeout } from '@cucumber/cucumber';
import { APIRequestContext, request } from '@playwright/test';
import { BookingAPIClient } from '../utils/booking-api-client';
import { Booking, BookingResponse, APIResponse } from '../types/booking.types';
import {ENV} from '../config/environment';

export interface ICustomWorld extends World {
  apiClient?: BookingAPIClient;
  request?: APIRequestContext;
  bookingData?: Booking;
  createdBookingId?: number;
  response?: APIResponse<any>;
  authToken?: string;
  bookingIds?: number[];
  isAuthenticated?: boolean;
  errorMessage?: string;
  context?: any;
}

export class CustomWorld extends World implements ICustomWorld {
  public apiClient?: BookingAPIClient;
  public request?: APIRequestContext;
  public bookingData?: Booking;
  public createdBookingId?: number;
  public response?: APIResponse<any>;
  public authToken?: string;
  public bookingIds?: number[];
  public isAuthenticated?: boolean;
  public errorMessage?: string;
  public context?: any;

  constructor(options: IWorldOptions) {
    super(options);
  }

  async init() {
    this.context = await request.newContext({
      baseURL: ENV.BASE_URL,
      extraHTTPHeaders: {
        'Content-Type': 'application/json',
        'Accept': 'application/json'
      }
    });
    this.request = this.context;
    this.apiClient = new BookingAPIClient(this.request!);
    this.isAuthenticated = false;
  }

  async cleanup() {
    if (this.context) {
      await this.context.dispose();
    }
  }
}

setWorldConstructor(CustomWorld);
setDefaultTimeout(30000); // 30 seconds
