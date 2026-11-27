import { test, expect } from '../support/fixtures';
import { ADMIN } from '../support/data';

test.describe('POST /auth', () => {
  test('valid credentials return a token', async ({ authApi }) => {
    const res = await authApi.login(ADMIN);
    expect(res.status()).toBe(200);
    const body = await res.json();
    expect(typeof body.token).toBe('string');
    expect(body.token.length).toBeGreaterThan(0);
  });

  test('wrong password returns "Bad credentials"', async ({ authApi }) => {
    const res = await authApi.login({ ...ADMIN, password: 'wrong' });
    expect(res.status()).toBe(200); // API returns 200 even on failure
    expect(await res.json()).toEqual({ reason: 'Bad credentials' });
  });

  test('unknown user returns "Bad credentials"', async ({ authApi }) => {
    const res = await authApi.login({ username: 'nobody', password: 'x' });
    expect(await res.json()).toEqual({ reason: 'Bad credentials' });
  });

  test('empty body returns "Bad credentials"', async ({ authApi }) => {
    const res = await authApi.login({});
    expect(await res.json()).toEqual({ reason: 'Bad credentials' });
  });
});
