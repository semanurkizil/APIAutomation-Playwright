import { APIRequestContext } from '@playwright/test';

export type AuthType = 'token' | 'basic' | 'none';

export abstract class BaseApi {
  constructor(protected readonly request: APIRequestContext) {}

  /** Builds the auth header Restful-Booker expects. */
  protected authHeaders(auth: AuthType, token?: string): Record<string, string> {
    switch (auth) {
      case 'token':
        if (!token) throw new Error('Token auth requested but no token was given');
        return { Cookie: `token=${token}` };
      case 'basic':
        return { Authorization: 'Basic ' + Buffer.from('admin:password123').toString('base64') };
      case 'none':
        return {};
    }
  }
}
