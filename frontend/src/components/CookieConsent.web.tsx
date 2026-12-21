import React, { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { usePathname } from 'expo-router';
import { Analytics } from '@vercel/analytics/react';
import { SpeedInsights } from '@vercel/speed-insights/react';
import {
  CONSENT_KEY, OPEN_COOKIE_SETTINGS, clearSessionChoice, consentBeforeSend,
  readConsent, saveConsent, type CookieConsent as ConsentRecord,
} from '../privacy/cookieConsent';

export default function CookieConsent() {
  const pathname = usePathname();
  const [consent, setConsent] = useState<ConsentRecord | null | undefined>(undefined);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [analytics, setAnalytics] = useState(false);
  const [notice, setNotice] = useState('');
  const dialog = useRef<HTMLDialogElement>(null);
  const launcher = useRef<HTMLButtonElement>(null);
  const opener = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const refresh = () => setConsent(readConsent());
    const sync = (event: StorageEvent) => {
      if (event.key === CONSENT_KEY || event.key === null) {
        clearSessionChoice();
        refresh();
      }
    };
    const open = () => {
      opener.current = document.activeElement instanceof HTMLElement ? document.activeElement : null;
      setAnalytics(readConsent()?.analytics ?? false);
      setSettingsOpen(true);
      setNotice('');
    };
    refresh();
    window.addEventListener('storage', sync);
    window.addEventListener('focus', refresh);
    window.addEventListener('pageshow', refresh);
    window.addEventListener(OPEN_COOKIE_SETTINGS, open);
    document.addEventListener('visibilitychange', refresh);
    // Keep an open tab's UI in sync with expiry. beforeSend checks the exact
    // deadline independently, so it blocks immediately, even in a sleeping tab.
    const interval = window.setInterval(refresh, 60_000);
    return () => {
      window.removeEventListener('storage', sync);
      window.removeEventListener('focus', refresh);
      window.removeEventListener('pageshow', refresh);
      window.removeEventListener(OPEN_COOKIE_SETTINGS, open);
      document.removeEventListener('visibilitychange', refresh);
      window.clearInterval(interval);
    };
  }, []);

  useEffect(() => {
    if (!settingsOpen) return;
    // A native modal dialog provides keyboard focus containment and makes the
    // underlying page inert, without changing the site's scrolling containers.
    const element = dialog.current;
    element?.showModal();
    return () => element?.close();
  }, [settingsOpen]);

  const showSettings = () => {
    opener.current = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    setAnalytics(readConsent()?.analytics ?? false);
    setSettingsOpen(true);
    setNotice('');
  };
  const closeSettings = () => {
    setSettingsOpen(false);
    requestAnimationFrame(() => {
      const target = opener.current?.isConnected ? opener.current : launcher.current;
      target?.focus({ preventScroll: true });
    });
  };
  const choose = (enabled: boolean) => {
    const result = saveConsent(enabled);
    setConsent(result.consent);
    setNotice(result.persisted
      ? `Preferences saved. Optional measurement is ${enabled ? 'on' : 'off'}.`
      : 'Your browser could not save this choice. It applies to this page; you will be asked again on your next visit.');
    closeSettings();
  };

  if (consent === undefined) return null;
  // The policy is readable without dismissing a banner or making a choice.
  const isAppPolicy = pathname === '/resetguard-privacy-policy';
  const showBanner = consent === null && !isAppPolicy && pathname !== '/cookie-policy' && pathname !== '/privacy-policy';

  return <>
    {consent?.analytics && <>
      <Analytics beforeSend={consentBeforeSend} />
      <SpeedInsights beforeSend={consentBeforeSend} />
    </>}
    {createPortal(<div className="ott-cookie-ui">
      <style>{styles}</style>
      {showBanner && <section className="ott-cookie-banner" role="region" aria-labelledby="ott-cookie-heading">
        <div className="ott-cookie-intro">
          <span className="ott-cookie-eyebrow">PRIVACY PREFERENCES</span>
          <h2 id="ott-cookie-heading">Your privacy, your choice.</h2>
          <p>We use essential browser storage to remember your choice. With your permission, Vercel Web Analytics and Speed Insights help us understand visits and improve performance. Optional measurement stays off until you agree.</p>
          <a href="/cookie-policy">Cookie Policy</a> · <a href="/privacy-policy">Privacy Policy</a>
        </div>
        <div className="ott-cookie-actions">
          <button type="button" className="ott-cookie-button" onClick={() => choose(true)}>Accept all</button>
          <button type="button" className="ott-cookie-button" onClick={() => choose(false)}>Reject optional</button>
          <button type="button" className="ott-cookie-button ott-cookie-outline" onClick={showSettings}>Preferences</button>
        </div>
      </section>}
      {!showBanner && !isAppPolicy && <button ref={launcher} type="button" className="ott-cookie-launcher" onClick={showSettings} aria-haspopup="dialog">
        <span aria-hidden="true">☷</span> Cookie settings
      </button>}
      {notice && <div className="ott-cookie-notice">
        <p role="status">{notice}</p>
        <button type="button" onClick={() => setNotice('')} aria-label="Dismiss notification">×</button>
      </div>}
      {settingsOpen && <dialog ref={dialog} className="ott-cookie-dialog" aria-labelledby="ott-cookie-dialog-title" aria-describedby="ott-cookie-dialog-description" onCancel={(event) => { event.preventDefault(); closeSettings(); }}>
        <div className="ott-cookie-dialog-header">
          <div>
            <span className="ott-cookie-eyebrow">YOU ARE IN CONTROL</span>
            <h2 id="ott-cookie-dialog-title">Cookie preferences</h2>
          </div>
          <button type="button" className="ott-cookie-close" onClick={closeSettings} aria-label="Close cookie preferences">×</button>
        </div>
        <p id="ott-cookie-dialog-description">Choose whether to allow optional measurement. You can use the entire site with it switched off and change your choice at any time.</p>
        <div className="ott-cookie-category">
          <div className="ott-cookie-category-header"><h3>Essential storage</h3><span className="ott-cookie-badge">Always on</span></div>
          <p>Remembers your privacy choice on this browser for 180 days. It does not track your visits or identify you.</p>
        </div>
        <div className="ott-cookie-category">
          <label className="ott-cookie-toggle" htmlFor="ott-cookie-analytics">
            <span>Analytics &amp; performance</span>
            <input id="ott-cookie-analytics" type="checkbox" checked={analytics} onChange={(event) => setAnalytics(event.target.checked)} aria-describedby="ott-cookie-analytics-description" />
          </label>
          <p id="ott-cookie-analytics-description">Allows Vercel Web Analytics and Speed Insights to measure page visits and loading performance. These services do not use tracking cookies. They only load on this site after you opt in.</p>
        </div>
        <p className="ott-cookie-small">Your choice lasts up to 180 days. Turn this option off and save to withdraw consent. <a href="/cookie-policy">Full Cookie Policy</a></p>
        <div className="ott-cookie-dialog-actions">
          <button type="button" className="ott-cookie-button" onClick={() => choose(true)}>Accept all</button>
          <button type="button" className="ott-cookie-button" onClick={() => choose(false)}>Reject optional</button>
          <button type="button" className="ott-cookie-button ott-cookie-outline" onClick={() => choose(analytics)}>Save preferences</button>
        </div>
      </dialog>}
    </div>, document.body)}
  </>;
}

const styles = `
.ott-cookie-ui { color: #f8fafc; font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif; font-size: 15px; line-height: 1.55; }
.ott-cookie-ui *, .ott-cookie-ui *::before, .ott-cookie-ui *::after { box-sizing: border-box; }
.ott-cookie-ui h2, .ott-cookie-ui h3, .ott-cookie-ui p { margin: 0; }
.ott-cookie-ui h2 { font-size: 24px; line-height: 1.25; letter-spacing: -.5px; font-weight: 750; }
.ott-cookie-ui p { color: #bdc9db; }
.ott-cookie-ui a { color: #8bdced; text-decoration: underline; text-underline-offset: 3px; }
.ott-cookie-ui button { font: inherit; cursor: pointer; }
.ott-cookie-ui button:focus-visible, .ott-cookie-ui a:focus-visible, .ott-cookie-ui input:focus-visible { outline: 3px solid #67e8f9; outline-offset: 4px; }
.ott-cookie-banner { position: fixed; z-index: 10000; left: 24px; right: 24px; bottom: max(24px, env(safe-area-inset-bottom)); max-width: 1232px; margin: auto; padding: 26px 28px; border: 1px solid #344463; border-radius: 20px; background: #10172a; box-shadow: 0 16px 70px #0009; display: flex; gap: 32px; align-items: center; max-height: 60dvh; overflow-y: auto; }
.ott-cookie-intro { flex: 1; min-width: 0; }
.ott-cookie-eyebrow { color: #67e8f9; font-size: 10px; font-weight: 800; letter-spacing: 1.6px; display: block; margin-bottom: 8px; }
.ott-cookie-intro p { margin: 10px 0 8px; max-width: 760px; font-size: 14px; }
.ott-cookie-intro a { font-size: 13px; }
.ott-cookie-actions { display: grid; gap: 8px; flex: 0 0 188px; }
.ott-cookie-button { color: #fff; background: #245cbb; border: 1px solid #6395e8; border-radius: 10px; min-height: 44px; padding: 11px 16px; font-weight: 650 !important; text-align: center; }
.ott-cookie-button:hover { background: #316dce; }
.ott-cookie-outline { background: transparent; border-color: #708098; }
.ott-cookie-outline:hover { background: #26334b; }
.ott-cookie-launcher { position: fixed; z-index: 9999; bottom: max(16px, env(safe-area-inset-bottom)); left: 16px; display: flex; gap: 8px; align-items: center; min-height: 44px; padding: 10px 15px; background: #10172a; border: 1px solid #53637d; border-radius: 999px; color: #e2e8f0; box-shadow: 0 4px 20px #0005; font-size: 13px !important; }
.ott-cookie-launcher span { font-size: 19px; line-height: 1; color: #67e8f9; }
.ott-cookie-notice { position: fixed; z-index: 10001; left: 16px; bottom: 76px; max-width: min(440px, calc(100vw - 32px)); padding: 14px 16px; border: 1px solid #53637d; border-radius: 12px; background: #10172a; display: flex; gap: 12px; box-shadow: 0 4px 24px #0005; font-size: 13px; }
.ott-cookie-notice button, .ott-cookie-close { flex-shrink: 0; width: 44px; height: 44px; border-radius: 9px; border: 1px solid #53637d; background: transparent; color: #f8fafc; font-size: 25px !important; }
.ott-cookie-dialog { color: #f8fafc; background: #10172a; border: 1px solid #53637d; border-radius: 20px; width: min(600px, calc(100vw - 32px)); max-height: calc(100dvh - 32px); padding: 28px; margin: auto; overflow-y: auto; box-shadow: 0 24px 100px #0009; }
.ott-cookie-dialog::backdrop { background: #020617b8; }
.ott-cookie-dialog-header { display: flex; gap: 16px; align-items: center; justify-content: space-between; margin-bottom: 16px; }
.ott-cookie-category { border: 1px solid #3b4a63; border-radius: 12px; padding: 18px; margin-top: 16px; }
.ott-cookie-category p { font-size: 14px; margin-top: 10px; }
.ott-cookie-category-header { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 8px; }
.ott-cookie-category h3, .ott-cookie-toggle { font-size: 16px; font-weight: 650; }
.ott-cookie-badge { font-size: 11px; color: #b7e9d8; background: #164c40; padding: 4px 10px; border-radius: 30px; }
.ott-cookie-toggle { display: flex; align-items: center; justify-content: space-between; gap: 16px; min-height: 44px; cursor: pointer; }
.ott-cookie-toggle input { flex-shrink: 0; width: 24px; height: 24px; accent-color: #3b82f6; cursor: pointer; }
.ott-cookie-small { font-size: 13px; margin-top: 18px !important; }
.ott-cookie-dialog-actions { display: flex; flex-wrap: wrap; gap: 8px; margin-top: 24px; }
.ott-cookie-dialog-actions button { flex: 1; }
@media (max-width: 700px) {
  .ott-cookie-banner { left: 12px; right: 12px; bottom: max(12px, env(safe-area-inset-bottom)); padding: 20px; gap: 18px; flex-direction: column; align-items: stretch; }
  .ott-cookie-ui h2 { font-size: 21px; }
  .ott-cookie-intro p { font-size: 13px; }
  .ott-cookie-actions { grid-template-columns: repeat(2, minmax(0, 1fr)); flex-basis: auto; }
  .ott-cookie-actions button:last-child { grid-column: 1 / -1; }
  .ott-cookie-button { font-size: 13px !important; padding: 11px 8px; }
  .ott-cookie-dialog { padding: 20px; }
  .ott-cookie-dialog-actions { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); }
  .ott-cookie-dialog-actions button:last-child { grid-column: 1 / -1; }
}
`;
