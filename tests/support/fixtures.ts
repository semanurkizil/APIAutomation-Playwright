import { test as base, expect } from '@playwright/test';
import { AuthApi } from '../page/AuthApi';
import { BookingApi } from '../page/BookingApi';
import { Booking, newBooking } from './data';

type Fixtures = {
  authApi: AuthApi;
  /** Admin token from POST /auth */
  token: string;
  /** BookingApi that sends the admin token by default */
  bookingApi: BookingApi;
  /** A booking created before the test and deleted after it */
  createdBooking: { id: number; booking: Booking };
};

export const test = base.extend<Fixtures>({
  authApi: async ({ request }, use) => {
    await use(new AuthApi(request));
  },

  token: async ({ authApi }, use) => {
    await use(await authApi.getToken());
  },

  bookingApi: async ({ request, token }, use) => {
    await use(new BookingApi(request, token));
  },

  createdBooking: async ({ bookingApi }, use) => {
    const booking = newBooking();
    const id = await bookingApi.createAndGetId(booking);

    await use({ id, booking });

    // Cleanup; ignore result (the test itself may have deleted it)
    await bookingApi.delete(id);
  },
});

export { expect };
