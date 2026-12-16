export const CONSENT_KEY = 'ott.cookie-consent.v1';
export const CONSENT_VERSION = 1;
export const CONSENT_DURATION_MS = 180 * 24 * 60 * 60 * 1000;
export const OPEN_COOKIE_SETTINGS = 'ott:open-cookie-settings';

export type CookieConsent = {
  version: number;
  necessary: true;
  analytics: boolean;
  updatedAt: number;
  expiresAt: number;
};

// Used only when the browser refuses to persist an explicit choice. In
// particular, an unsaved rejection must override any older stored acceptance.
let sessionChoice: CookieConsent | null = null;

export function parseConsent(raw: string | null, now = Date.now()): CookieConsent | null {
  if (!raw) return null;
  try {
    const value = JSON.parse(raw);
    if (
      value?.version !== CONSENT_VERSION || value.necessary !== true ||
      typeof value.analytics !== 'boolean' ||
      !Number.isSafeInteger(value.updatedAt) || value.updatedAt < 0 || value.updatedAt > now ||
      !Number.isSafeInteger(value.expiresAt) ||
      value.expiresAt !== value.updatedAt + CONSENT_DURATION_MS || value.expiresAt <= now
    ) return null;
    return value;
  } catch {
    return null;
  }
}

export function readConsent(): CookieConsent | null {
  if (typeof window === 'undefined') return null;
  if (sessionChoice) return parseConsent(JSON.stringify(sessionChoice));
  try {
    const raw = window.localStorage.getItem(CONSENT_KEY);
    const consent = parseConsent(raw);
    if (raw && !consent) window.localStorage.removeItem(CONSENT_KEY);
    return consent;
  } catch {
    return null;
  }
}

export function saveConsent(analytics: boolean): { consent: CookieConsent; persisted: boolean } {
  const updatedAt = Date.now();
  const consent: CookieConsent = {
    version: CONSENT_VERSION, necessary: true, analytics,
    updatedAt, expiresAt: updatedAt + CONSENT_DURATION_MS,
  };
  sessionChoice = consent;
  try {
    window.localStorage.setItem(CONSENT_KEY, JSON.stringify(consent));
    sessionChoice = null;
    return { consent, persisted: true };
  } catch {
    return { consent, persisted: false };
  }
}

export function clearSessionChoice() {
  sessionChoice = null;
}

// The SDKs retain listeners after their React components unmount. Check the
// current consent on EVERY event, including after withdrawal, expiry, clearing
// storage or a change in another tab. Never rely on a captured React boolean.
export function consentBeforeSend<T extends { url: string }>(event: T): T | null {
  if (!readConsent()?.analytics) return null;
  try {
    const url = new URL(event.url);
    url.search = '';
    url.hash = '';
    return { ...event, url: url.toString() };
  } catch {
    return null;
  }
}

export function openCookieSettings() {
  if (typeof window !== 'undefined') window.dispatchEvent(new Event(OPEN_COOKIE_SETTINGS));
}
