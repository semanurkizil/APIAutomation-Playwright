import { test, expect } from '../support/fixtures';
import { newBooking } from '../support/data';

test.describe('POST /booking', () => {
  const created: number[] = [];

  test.afterEach(async ({ bookingApi }) => {
    while (created.length) {
      await bookingApi.delete(created.pop()!);
    }
  });

  test('creates a booking and echoes it back', async ({ bookingApi }) => {
    const booking = newBooking();
    const res = await bookingApi.create(booking);
    expect(res.status()).toBe(200);
    const body = await res.json();
    created.push(body.bookingid);

    expect(typeof body.bookingid).toBe('number');
    expect(body.booking).toEqual(booking);
  });

  test('created booking can be fetched by id', async ({ bookingApi }) => {
    const booking = newBooking();
    const id = await bookingApi.createAndGetId(booking);
    created.push(id);

    const res = await bookingApi.getById(id);
    expect(res.status()).toBe(200);
    expect(await res.json()).toEqual(booking);
  });

  test('creates a booking without additionalneeds', async ({ bookingApi }) => {
    const { additionalneeds, ...booking } = newBooking();
    const res = await bookingApi.create(booking);
    expect(res.status()).toBe(200);
    const body = await res.json();
    created.push(body.bookingid);
    expect(body.booking).toMatchObject(booking);
  });

  test('depositpaid false is stored correctly', async ({ bookingApi }) => {
    const res = await bookingApi.create(newBooking({ depositpaid: false }));
    const body = await res.json();
    created.push(body.bookingid);
    expect(body.booking.depositpaid).toBe(false);
  });

  test('missing required fields returns 500', async ({ bookingApi }) => {
    const res = await bookingApi.create({ firstname: 'OnlyName' });
    expect(res.status()).toBe(500);
  });

  test('empty body returns 500', async ({ bookingApi }) => {
    const res = await bookingApi.create({});
    expect(res.status()).toBe(500);
  });
});
