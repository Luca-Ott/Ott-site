import assert from 'node:assert/strict';
import { beforeEach, after, test } from 'node:test';
import {
  CONSENT_KEY, CONSENT_VERSION, CONSENT_DURATION_MS, parseConsent,
  readConsent, saveConsent, clearSessionChoice, consentBeforeSend,
} from './cookieConsent.ts';

const originalWindow = globalThis.window;
let storage;
const event = { type: 'pageview', url: 'https://www.ott4future.com/contact?email=private%40example.com#message' };

beforeEach(() => {
  storage = new Map();
  globalThis.window = { localStorage: {
    getItem: (key) => storage.get(key) ?? null,
    setItem: (key, value) => storage.set(key, value),
    removeItem: (key) => storage.delete(key),
  } };
  clearSessionChoice();
});

after(() => {
  if (originalWindow === undefined) delete globalThis.window;
  else globalThis.window = originalWindow;
  clearSessionChoice();
});

test('no choice, malformed values and unsupported policy versions never permit measurement', () => {
  assert.equal(consentBeforeSend(event), null);
  for (const raw of ['{', 'null', 'true', '[]', '{}', JSON.stringify({ analytics: true })]) {
    storage.set(CONSENT_KEY, raw);
    assert.equal(readConsent(), null);
    assert.equal(consentBeforeSend(event), null);
  }
  const { consent } = saveConsent(true);
  for (const change of [
    { version: CONSENT_VERSION + 1 }, { necessary: false }, { analytics: 'true' },
    { updatedAt: Date.now() + 100_000 }, { expiresAt: consent.expiresAt + 1 },
    { updatedAt: 0, expiresAt: CONSENT_DURATION_MS },
  ]) assert.equal(parseConsent(JSON.stringify({ ...consent, ...change })), null);
});

test('explicit acceptance persists and sends only a query-free, fragment-free URL', () => {
  const { consent, persisted } = saveConsent(true);
  assert.equal(persisted, true);
  assert.equal(consent.expiresAt - consent.updatedAt, CONSENT_DURATION_MS);
  clearSessionChoice();
  assert.equal(readConsent()?.analytics, true);
  assert.deepEqual(consentBeforeSend(event), { type: 'pageview', url: 'https://www.ott4future.com/contact' });
  assert.ok(event.url.includes('private'), 'Must not mutate the SDK input');
  assert.equal(consentBeforeSend({ url: 'invalid' }), null);
});

test('rejection is remembered, including after reload, without permitting events', () => {
  saveConsent(false);
  clearSessionChoice();
  assert.equal(readConsent()?.analytics, false);
  assert.equal(consentBeforeSend(event), null);
});

test('the same SDK callback immediately blocks both analytics and vitals after withdrawal', () => {
  const retainedCallback = consentBeforeSend;
  saveConsent(true);
  assert.notEqual(retainedCallback(event), null);
  saveConsent(false);
  assert.equal(retainedCallback(event), null);
  assert.equal(retainedCallback({ ...event, type: 'vital' }), null);
});

test('another tab rejecting or clearing storage blocks events before any React update', () => {
  const { consent } = saveConsent(true);
  storage.set(CONSENT_KEY, JSON.stringify({ ...consent, analytics: false }));
  assert.equal(consentBeforeSend(event), null);
  storage.set(CONSENT_KEY, JSON.stringify(consent));
  assert.notEqual(consentBeforeSend(event), null);
  storage.clear();
  assert.equal(consentBeforeSend(event), null);
});

test('consent expires at the exact deadline; it is not extended by reading it', (t) => {
  const { consent } = saveConsent(true);
  t.mock.method(Date, 'now', () => consent.expiresAt - 1);
  assert.notEqual(consentBeforeSend(event), null);
  t.mock.method(Date, 'now', () => consent.expiresAt);
  assert.equal(consentBeforeSend(event), null);
  assert.equal(storage.has(CONSENT_KEY), false);
});

test('a failed storage write cannot preserve an old acceptance after withdrawal', () => {
  saveConsent(true);
  window.localStorage.setItem = () => { throw new Error('Storage blocked'); };
  const result = saveConsent(false);
  assert.equal(result.persisted, false);
  assert.equal(readConsent()?.analytics, false);
  assert.equal(consentBeforeSend(event), null);
  assert.equal(JSON.parse(storage.get(CONSENT_KEY)).analytics, true);
});

test('with storage unavailable an explicit choice works only in the current page session', () => {
  Object.defineProperty(window, 'localStorage', { get() { throw new Error('Unavailable'); } });
  assert.equal(consentBeforeSend(event), null);
  assert.equal(saveConsent(true).persisted, false);
  assert.notEqual(consentBeforeSend(event), null);
  clearSessionChoice();
  assert.equal(consentBeforeSend(event), null);
});

test('server rendering never reads storage or permits measurement', () => {
  delete globalThis.window;
  assert.equal(readConsent(), null);
  assert.equal(consentBeforeSend(event), null);
});
