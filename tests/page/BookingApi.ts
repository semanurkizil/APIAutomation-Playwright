import { APIRequestContext, APIResponse } from '@playwright/test';
import { AuthType, BaseApi } from './BaseApi';
import { Booking } from '../support/data';

export interface BookingFilter {
  firstname?: string;
  lastname?: string;
  checkin?: string;
  checkout?: string;
}

export class BookingApi extends BaseApi {
  constructor(request: APIRequestContext, private readonly token?: string) {
    super(request);
  }

  getAll(filter?: BookingFilter): Promise<APIResponse> {
    return this.request.get('/booking', { params: filter as Record<string, string> });
  }

  getById(id: number | string): Promise<APIResponse> {
    return this.request.get(`/booking/${id}`);
  }

  create(booking: Partial<Booking>): Promise<APIResponse> {
    return this.request.post('/booking', { data: booking });
  }

  update(id: number, booking: Booking, auth: AuthType = 'token', token = this.token): Promise<APIResponse> {
    return this.request.put(`/booking/${id}`, { data: booking, headers: this.authHeaders(auth, token) });
  }

  partialUpdate(id: number, fields: Partial<Booking>, auth: AuthType = 'token', token = this.token): Promise<APIResponse> {
    return this.request.patch(`/booking/${id}`, { data: fields, headers: this.authHeaders(auth, token) });
  }

  delete(id: number, auth: AuthType = 'token', token = this.token): Promise<APIResponse> {
    return this.request.delete(`/booking/${id}`, { headers: this.authHeaders(auth, token) });
  }

  /** Creates a booking and returns its id. */
  async createAndGetId(booking: Booking): Promise<number> {
    const res = await this.create(booking);
    if (!res.ok()) throw new Error(`Create booking failed: ${res.status()}`);
    return (await res.json()).bookingid;
  }
}
