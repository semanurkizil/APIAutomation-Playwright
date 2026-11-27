import { APIResponse, expect } from '@playwright/test';
import { BaseApi } from './BaseApi';
import { ADMIN, Credentials } from '../support/data';

export class AuthApi extends BaseApi {
  login(credentials: Partial<Credentials>): Promise<APIResponse> {
    return this.request.post('/auth', { data: credentials });
  }

  /** Logs in as admin and returns the token. */
  async getToken(credentials: Credentials = ADMIN): Promise<string> {
    const res = await this.login(credentials);
    expect(res.ok()).toBeTruthy();
    const { token } = await res.json();
    expect(token, 'auth token').toBeTruthy();
    return token;
  }

  ping(): Promise<APIResponse> {
    return this.request.get('/ping');
  }
}
