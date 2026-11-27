import { test, expect } from '../support/fixtures';
import { newBooking } from '../support/data';

test.describe('PUT /booking/:id', () => {
  test('full update with token cookie', async ({ bookingApi, createdBooking }) => {
    const updated = newBooking({ totalprice: 999, additionalneeds: 'Dinner' });
    const res = await bookingApi.update(createdBooking.id, updated);
    expect(res.status()).toBe(200);
    expect(await res.json()).toEqual(updated);

    const fetched = await (await bookingApi.getById(createdBooking.id)).json();
    expect(fetched).toEqual(updated);
  });

  test('full update with Basic auth', async ({ bookingApi, createdBooking }) => {
    const updated = newBooking({ totalprice: 321 });
    const res = await bookingApi.update(createdBooking.id, updated, 'basic');
    expect(res.status()).toBe(200);
    expect(await res.json()).toEqual(updated);
  });

  test('without auth returns 403', async ({ bookingApi, createdBooking }) => {
    const res = await bookingApi.update(createdBooking.id, newBooking(), 'none');
    expect(res.status()).toBe(403);
  });

  test('with invalid token returns 403', async ({ bookingApi, createdBooking }) => {
    const res = await bookingApi.update(createdBooking.id, newBooking(), 'token', 'invalid-token');
    expect(res.status()).toBe(403);
  });
});

test.describe('PATCH /booking/:id', () => {
  test('partial update changes only given fields', async ({ bookingApi, createdBooking }) => {
    const res = await bookingApi.partialUpdate(createdBooking.id, { firstname: 'Patched', totalprice: 42 });
    expect(res.status()).toBe(200);
    expect(await res.json()).toEqual({
      ...createdBooking.booking,
      firstname: 'Patched',
      totalprice: 42,
    });
  });

  test('partial update of booking dates', async ({ bookingApi, createdBooking }) => {
    const bookingdates = { checkin: '2027-01-10', checkout: '2027-01-15' };
    const res = await bookingApi.partialUpdate(createdBooking.id, { bookingdates });
    expect(res.status()).toBe(200);
    expect((await res.json()).bookingdates).toEqual(bookingdates);
  });

  test('without auth returns 403', async ({ bookingApi, createdBooking }) => {
    const res = await bookingApi.partialUpdate(createdBooking.id, { firstname: 'Hacker' }, 'none');
    expect(res.status()).toBe(403);
  });
});
