export interface Booking {
  id?: number;
  firstname: string;
  lastname: string;
  totalprice: number;
  depositpaid: boolean;
  bookingdates: {
    checkin: string;
    checkout: string;
  };
  additionalneeds?: string;
}

export interface BookingResponse {
  bookingid: number;
  booking: Booking;
}

export interface AuthToken {
  token: string;
}

export interface AuthCredentials {
  username: string;
  password: string;
}

export interface BookingFilter {
  firstname?: string;
  lastname?: string;
  checkin?: string;
  checkout?: string;
}

export interface APIResponse<T = any> {
  status: number;
  data: T;
  headers: Record<string, string>;
}
