export type BookingPayload = {
  firstname: string;
  lastname: string;
  totalprice: number;
  depositpaid: boolean;
  bookingdates: {
    checkin: string;
    checkout: string;
  };
  additionalneeds?: string;
}

export const AUTH_CREDENTIALS = {
  username: process.env.BOOKER_USERNAME || 'admin',
  password: process.env.BOOKER_PASSWORD || 'password123',
};

export const NEW_BOOKING: BookingPayload = {
  firstname: 'Teeranat',
  lastname: 'Srikaew',
  totalprice: 250,
  depositpaid: true,
  bookingdates: {
    checkin: '2027-02-01',
    checkout: '2027-02-05',
  },
  additionalneeds: 'Late check-in',
};

export const UPDATED_BOOKING: BookingPayload = {
  firstname: 'Teeranat',
  lastname: 'Srikaew',
  totalprice: 380,
  depositpaid: false,
  bookingdates: {
    checkin: '2027-02-02',
    checkout: '2027-02-07',
  },
  additionalneeds: 'Breakfast',
};
