import { expect, test } from '@playwright/test';
import { AUTH_CREDENTIALS, NEW_BOOKING, UPDATED_BOOKING } from '../../fixtures/bookingData';

test.describe('Restful-Booker REST API Suite', () => {
  test('TC-API-01: healthcheck endpoint responds 201 Created', async ({ request }) => {
    const res = await request.get('/ping');
    expect(res.status()).toBe(201);
  });

  test('TC-API-02: auth returns a token for valid credentials', async ({ request }) => {
    const res = await request.post('/auth', { data: AUTH_CREDENTIALS });
    expect(res.status()).toBe(200);

    const body = await res.json();
    expect(typeof body.token).toBe('string');
    expect(body.token.length).toBeGreaterThan(0);
  });

  test('TC-API-03: auth rejects invalid credentials with Bad credentials reason', async ({ request }) => {
    const res = await request.post('/auth', {
      data: { username: 'wrong', password: 'wrong' },
    });
    expect(res.status()).toBe(200);

    const body = await res.json();
    expect(body.token).toBeUndefined();
    expect(body.reason).toBe('Bad credentials');
  });

  test('TC-API-04: GET /booking returns a list of booking IDs', async ({ request }) => {
    const res = await request.get('/booking');
    expect(res.status()).toBe(200);

    const bookings = await res.json();
    expect(Array.isArray(bookings)).toBe(true);
    expect(bookings.length).toBeGreaterThan(0);
    expect(bookings[0]).toHaveProperty('bookingid');
  });

  test('TC-API-05: GET /booking/:id returns 404 for non-existent booking ID', async ({ request }) => {
    const res = await request.get('/booking/999999999');
    expect(res.status()).toBe(404);
  });

  test('TC-API-06: full CRUD lifecycle (Create -> Read -> Update -> Patch -> Delete)', async ({ request }) => {
    // 1. Obtain auth token
    const authRes = await request.post('/auth', { data: AUTH_CREDENTIALS });
    expect(authRes.status()).toBe(200);
    const { token } = await authRes.json();
    const authHeaders = { Cookie: `token=${token}` };

    // 2. Create booking (POST)
    const createRes = await request.post('/booking', { data: NEW_BOOKING });
    expect(createRes.status()).toBe(200);
    const created = await createRes.json();
    expect(typeof created.bookingid).toBe('number');
    expect(created.booking).toMatchObject(NEW_BOOKING);
    const bookingId: number = created.bookingid;

    // 3. Read booking (GET)
    const getRes = await request.get(`/booking/${bookingId}`);
    expect(getRes.status()).toBe(200);
    expect(await getRes.json()).toMatchObject(NEW_BOOKING);

    // 4. Reject unauthorized update without token (403)
    const unauthRes = await request.put(`/booking/${bookingId}`, { data: UPDATED_BOOKING });
    expect(unauthRes.status()).toBe(403);

    // 5. Full update (PUT)
    const putRes = await request.put(`/booking/${bookingId}`, {
      headers: authHeaders,
      data: UPDATED_BOOKING,
    });
    expect(putRes.status()).toBe(200);
    expect(await putRes.json()).toMatchObject(UPDATED_BOOKING);

    // 6. Partial update (PATCH)
    const patchRes = await request.patch(`/booking/${bookingId}`, {
      headers: authHeaders,
      data: { totalprice: 420, additionalneeds: 'Late check-out' },
    });
    expect(patchRes.status()).toBe(200);
    const patched = await patchRes.json();
    expect(patched.totalprice).toBe(420);
    expect(patched.additionalneeds).toBe('Late check-out');
    expect(patched.firstname).toBe(UPDATED_BOOKING.firstname);

    // 7. Delete booking (DELETE — Restful-Booker returns 201 Created)
    const deleteRes = await request.delete(`/booking/${bookingId}`, { headers: authHeaders });
    expect(deleteRes.status()).toBe(201);

    // 8. Verify deletion (GET returns 404)
    const verifyRes = await request.get(`/booking/${bookingId}`);
    expect(verifyRes.status()).toBe(404);
  });
});
