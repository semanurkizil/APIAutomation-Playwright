export interface Credentials {
  username: string;
  password: string;
}

export interface BookingDates {
  checkin: string;
  checkout: string;
}

export interface Booking {
  firstname: string;
  lastname: string;
  totalprice: number;
  depositpaid: boolean;
  bookingdates: BookingDates;
  additionalneeds?: string;
}

export const ADMIN: Credentials = { username: 'admin', password: 'password123' };

export const NON_EXISTENT_ID = 999999999;

/** Unique-ish booking so parallel tests don't collide on the shared public API. */
export function newBooking(overrides: Partial<Booking> = {}): Booking {
  const suffix = Math.random().toString(36).slice(2, 8);
  return {
    firstname: `Pw${suffix}`,
    lastname: `Test${suffix}`,
    totalprice: 150,
    depositpaid: true,
    bookingdates: { checkin: '2026-12-01', checkout: '2026-12-05' },
    additionalneeds: 'Breakfast',
    ...overrides,
  };
}
