import { test, expect } from '../support/fixtures';

test.describe('Health check', () => {
  test('GET /ping returns 201', async ({ authApi }) => {
    const res = await authApi.ping();
    expect(res.status()).toBe(201);
  });
});
