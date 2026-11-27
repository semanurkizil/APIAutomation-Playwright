import { test, expect } from '../support/fixtures';
import { NON_EXISTENT_ID } from '../support/data';

test.describe('DELETE /booking/:id', () => {
  test('deletes with token cookie, then GET returns 404', async ({ bookingApi, createdBooking }) => {
    const res = await bookingApi.delete(createdBooking.id);
    expect(res.status()).toBe(201); // Restful-Booker returns 201 on delete

    const after = await bookingApi.getById(createdBooking.id);
    expect(after.status()).toBe(404);
  });

  test('deletes with Basic auth', async ({ bookingApi, createdBooking }) => {
    const res = await bookingApi.delete(createdBooking.id, 'basic');
    expect(res.status()).toBe(201);
  });

  test('without auth returns 403 and booking still exists', async ({ bookingApi, createdBooking }) => {
    const res = await bookingApi.delete(createdBooking.id, 'none');
    expect(res.status()).toBe(403);

    const after = await bookingApi.getById(createdBooking.id);
    expect(after.status()).toBe(200);
  });

  test('deleting non-existent booking returns 405', async ({ bookingApi }) => {
    const res = await bookingApi.delete(NON_EXISTENT_ID);
    expect(res.status()).toBe(405);
  });
});
