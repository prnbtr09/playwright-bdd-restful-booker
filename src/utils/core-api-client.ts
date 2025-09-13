import { APIRequestContext } from '@playwright/test';
import { APIResponse } from '../types/booking.types';

export interface RequestOptions {
  headers?: Record<string, string>;
  data?: any;
  params?: Record<string, string>;
}

export class CoreAPIClient {
  protected request: APIRequestContext;
  protected baseURL: string;
  protected authToken?: string;

  constructor(request: APIRequestContext, baseURL: string) {
    this.request = request;
    this.baseURL = baseURL;
  }

  /**
   * Set authentication token for subsequent requests
   */
  setAuthToken(token: string): void {
    this.authToken = token;
  }

  /**
   * Get current authentication token
   */
  getAuthToken(): string | undefined {
    return this.authToken;
  }

  /**
   * Clear authentication token
   */
  clearAuthToken(): void {
    this.authToken = undefined;
  }

  /**
   * Build URL with query parameters
   */
  protected buildURL(endpoint: string, params?: Record<string, string>): string {
    const url = new URL(`${this.baseURL}${endpoint}`);
    
    if (params) {
      Object.entries(params).forEach(([key, value]) => {
        if (value) url.searchParams.append(key, value);
      });
    }

    return url.toString();
  }

  /**
   * Prepare headers with authentication if available
   */
  protected prepareHeaders(additionalHeaders?: Record<string, string>): Record<string, string> {
    const headers: Record<string, string> = {
      'Content-Type': 'application/json',
      'Accept': 'application/json',
      ...additionalHeaders
    };

    if (this.authToken) {
      headers['Cookie'] = `token=${this.authToken}`;
    }

    return headers;
  }

  /**
   * Generic GET request
   */
  async get<T>(endpoint: string, options?: RequestOptions): Promise<APIResponse<T>> {
    const url = this.buildURL(endpoint, options?.params);
    const headers = this.prepareHeaders(options?.headers);

    const response = await this.request.get(url, { headers });
    const data = await response.json();

    return {
      status: response.status(),
      data,
      headers: response.headers()
    };
  }

  /**
   * Generic GET request for text response
   */
  async getText(endpoint: string, options?: RequestOptions): Promise<APIResponse<string>> {
    const url = this.buildURL(endpoint, options?.params);
    const headers = this.prepareHeaders(options?.headers);

    const response = await this.request.get(url, { headers });
    const data = await response.text();

    return {
      status: response.status(),
      data,
      headers: response.headers()
    };
  }

  /**
   * Generic POST request
   */
  async post<T>(endpoint: string, options?: RequestOptions): Promise<APIResponse<T>> {
    const url = this.buildURL(endpoint, options?.params);
    const headers = this.prepareHeaders(options?.headers);

    const response = await this.request.post(url, {
      data: options?.data,
      headers
    });

    const data = await response.json();

    return {
      status: response.status(),
      data,
      headers: response.headers()
    };
  }

  /**
   * Generic PUT request
   */
  async put<T>(endpoint: string, options?: RequestOptions): Promise<APIResponse<T>> {
    const url = this.buildURL(endpoint, options?.params);
    const headers = this.prepareHeaders(options?.headers);

    const response = await this.request.put(url, {
      data: options?.data,
      headers
    });

    const data = await response.json();

    return {
      status: response.status(),
      data,
      headers: response.headers()
    };
  }

  /**
   * Generic PATCH request
   */
  async patch<T>(endpoint: string, options?: RequestOptions): Promise<APIResponse<T>> {
    const url = this.buildURL(endpoint, options?.params);
    const headers = this.prepareHeaders(options?.headers);

    const response = await this.request.patch(url, {
      data: options?.data,
      headers
    });

    const data = await response.json();

    return {
      status: response.status(),
      data,
      headers: response.headers()
    };
  }

  /**
   * Generic DELETE request
   */
  async delete<T = void>(endpoint: string, options?: RequestOptions): Promise<APIResponse<T>> {
    const url = this.buildURL(endpoint, options?.params);
    const headers = this.prepareHeaders(options?.headers);

    const response = await this.request.delete(url, { headers });

    return {
      status: response.status(),
      data: undefined as T,
      headers: response.headers()
    };
  }

  /**
   * Authenticate with the API
   */
  async authenticate<TCredentials, TAuthResponse>(
    endpoint: string, 
    credentials: TCredentials
  ): Promise<APIResponse<TAuthResponse>> {
    const response = await this.post<TAuthResponse>(endpoint, {
      data: credentials
    });

    if (response.status !== 200) {
      throw new Error(`Authentication failed with status ${response.status}`);
    }

    return response;
  }
}
