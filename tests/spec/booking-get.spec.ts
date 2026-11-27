import { test, expect } from '../support/fixtures';
import { NON_EXISTENT_ID } from '../support/data';

test.describe('GET /booking', () => {
  test('returns a list of booking ids', async ({ bookingApi }) => {
    const res = await bookingApi.getAll();
    expect(res.status()).toBe(200);
    const list = await res.json();
    expect(Array.isArray(list)).toBeTruthy();
    expect(list.length).toBeGreaterThan(0);
    for (const item of list.slice(0, 10)) {
      expect(typeof item.bookingid).toBe('number');
    }
  });

  test('filter by firstname and lastname finds created booking', async ({ bookingApi, createdBooking }) => {
    const { firstname, lastname } = createdBooking.booking;
    const res = await bookingApi.getAll({ firstname, lastname });
    expect(res.status()).toBe(200);
    const ids = (await res.json()).map((b: { bookingid: number }) => b.bookingid);
    expect(ids).toContain(createdBooking.id);
  });

  test('filter with unknown name returns empty list', async ({ bookingApi }) => {
    const res = await bookingApi.getAll({ firstname: 'NoSuchName_zzz_123' });
    expect(res.status()).toBe(200);
    expect(await res.json()).toEqual([]);
  });
});

test.describe('GET /booking/:id', () => {
  test('returns the booking details', async ({ bookingApi, createdBooking }) => {
    const res = await bookingApi.getById(createdBooking.id);
    expect(res.status()).toBe(200);
    expect(await res.json()).toEqual(createdBooking.booking);
  });

  test('response has the expected field types', async ({ bookingApi, createdBooking }) => {
    const body = await (await bookingApi.getById(createdBooking.id)).json();
    expect(typeof body.firstname).toBe('string');
    expect(typeof body.lastname).toBe('string');
    expect(typeof body.totalprice).toBe('number');
    expect(typeof body.depositpaid).toBe('boolean');
    expect(body.bookingdates.checkin).toMatch(/^\d{4}-\d{2}-\d{2}$/);
    expect(body.bookingdates.checkout).toMatch(/^\d{4}-\d{2}-\d{2}$/);
  });

  test('non-existent id returns 404', async ({ bookingApi }) => {
    const res = await bookingApi.getById(NON_EXISTENT_ID);
    expect(res.status()).toBe(404);
  });

  test('non-numeric id returns 404', async ({ bookingApi }) => {
    const res = await bookingApi.getById('abc');
    expect(res.status()).toBe(404);
  });
});
