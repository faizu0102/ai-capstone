/**
 * Tests for the Settings Form feature.
 *
 * Covers:
 * - Case 1: empty name + empty email => validation errors, no submission
 * - Case 2: name "A" (too short) + invalid email => validation errors
 * - Case 3: valid name "Faizaan" + valid email => success state
 * - Edge cases: whitespace-only name, whitespace-only email,
 *               name exactly 2 characters (boundary), missing fields
 */

const request = require('supertest');
const { app, validateSettings } = require('../src/app');

// ─── Unit tests for validateSettings helper ────────────────────────────────

describe('validateSettings()', () => {
  // Case 1: both fields empty
  test('returns errors for empty name and empty email', () => {
    const { errors, isValid } = validateSettings('', '');
    expect(isValid).toBe(false);
    expect(errors.name).toBe('Name is required.');
    expect(errors.email).toBe('Email is required.');
  });

  // Case 2: name too short, email invalid format
  test('returns error when name is 1 character', () => {
    const { errors, isValid } = validateSettings('A', 'wrong-email');
    expect(isValid).toBe(false);
    expect(errors.name).toBe('Name must be at least 2 characters.');
    expect(errors.email).toBe('Email must be a valid email address.');
  });

  // Case 3: valid input
  test('returns no errors for valid name and email', () => {
    const { errors, isValid } = validateSettings('Faizaan', 'faizaan@example.com');
    expect(isValid).toBe(true);
    expect(errors).toEqual({});
  });

  // Edge case: whitespace-only name
  test('treats whitespace-only name as empty', () => {
    const { errors } = validateSettings('   ', 'user@example.com');
    expect(errors.name).toBe('Name is required.');
  });

  // Edge case: whitespace-only email
  test('treats whitespace-only email as empty', () => {
    const { errors } = validateSettings('Alice', '   ');
    expect(errors.email).toBe('Email is required.');
  });

  // Edge case: name exactly 2 characters is valid
  test('accepts name with exactly 2 characters', () => {
    const { errors, isValid } = validateSettings('Al', 'al@example.com');
    expect(isValid).toBe(true);
    expect(errors.name).toBeUndefined();
  });

  // Edge case: email without domain extension
  test('rejects email missing top-level domain', () => {
    const { errors } = validateSettings('Alice', 'alice@nodomain');
    expect(errors.email).toBe('Email must be a valid email address.');
  });
});

// ─── Integration tests via HTTP ───────────────────────────────────────────

describe('POST /settings', () => {
  // Case 1: empty name and empty email → 400 with both errors
  test('Case 1: rejects empty name and empty email with 400', async () => {
    const res = await request(app)
      .post('/settings')
      .send({ name: '', email: '' })
      .set('Content-Type', 'application/json');

    expect(res.status).toBe(400);
    expect(res.body.success).toBe(false);
    expect(res.body.errors.name).toBe('Name is required.');
    expect(res.body.errors.email).toBe('Email is required.');
  });

  // Case 2: name "A" (too short) and invalid email → 400 with both errors
  test('Case 2: rejects single-char name and invalid email with 400', async () => {
    const res = await request(app)
      .post('/settings')
      .send({ name: 'A', email: 'wrong-email' })
      .set('Content-Type', 'application/json');

    expect(res.status).toBe(400);
    expect(res.body.success).toBe(false);
    expect(res.body.errors.name).toBe('Name must be at least 2 characters.');
    expect(res.body.errors.email).toBe('Email must be a valid email address.');
  });

  // Case 3: valid name "Faizaan" and valid email → 200 success
  test('Case 3: accepts valid name and email with 200 success', async () => {
    const res = await request(app)
      .post('/settings')
      .send({ name: 'Faizaan', email: 'faizaan@example.com' })
      .set('Content-Type', 'application/json');

    expect(res.status).toBe(200);
    expect(res.body.success).toBe(true);
    expect(res.body.message).toBe('Settings saved successfully.');
  });

  // Edge case: missing fields entirely (no body keys)
  test('rejects request with missing name and email fields', async () => {
    const res = await request(app)
      .post('/settings')
      .send({})
      .set('Content-Type', 'application/json');

    expect(res.status).toBe(400);
    expect(res.body.errors.name).toBeDefined();
    expect(res.body.errors.email).toBeDefined();
  });

  // Edge case: whitespace-only name
  test('rejects whitespace-only name', async () => {
    const res = await request(app)
      .post('/settings')
      .send({ name: '   ', email: 'user@example.com' })
      .set('Content-Type', 'application/json');

    expect(res.status).toBe(400);
    expect(res.body.errors.name).toBe('Name is required.');
  });

  // Edge case: name exactly 2 characters passes
  test('accepts name with exactly 2 characters', async () => {
    const res = await request(app)
      .post('/settings')
      .send({ name: 'Jo', email: 'jo@example.com' })
      .set('Content-Type', 'application/json');

    expect(res.status).toBe(200);
    expect(res.body.success).toBe(true);
  });
});

// ─── GET /settings ────────────────────────────────────────────────────────

describe('GET /settings', () => {
  test('serves the settings HTML page', async () => {
    const res = await request(app).get('/settings');
    expect(res.status).toBe(200);
    expect(res.headers['content-type']).toMatch(/text\/html/);
  });
});
