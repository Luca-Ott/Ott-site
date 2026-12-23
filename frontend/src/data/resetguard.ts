import campaign from './resetguard-campaign.json';

export const RESETGUARD_PROJECT = {
  promotion: campaign.enabled,
  premium: '/resetguard-premium.jpg',
  tripleTap: '/resetguard-triple-tap.webp',
  name: 'ResetGuard',
  route: '/resetguard' as const,
  url: 'https://www.ott4future.com/resetguard',
  status: 'Coming soon',
  platforms: 'Android & iOS',
  category: 'MOBILE SECURITY',
  tagline: campaign.enabled ? 'An upcoming Android and iOS app designed to protect personal data through an emergency factory reset, with secure access and guided setup. Reserve now for 40% off the list price.' : 'Prepare for an emergency reset on a compatible phone. Explore the Triple tap simulation for iPhone.',
  description: 'ResetGuard is an upcoming mobile security app for Android and iOS, designed to help protect personal data by requesting an emergency factory reset on a compatible device.',
  liveAnnouncement: campaign.enabled ? 'ResetGuard — Coming soon. Emergency reset for Android & iOS. Reserve now: 40% off.' : 'ResetGuard · Try the Triple tap simulation for iPhone',
  logo: '/resetguard-logo.webp',
  screenshot: '/resetguard-app-screen.webp',
  socialImage: campaign.enabled ? {
    url: 'https://www.ott4future.com/resetguard-social-quickly-20261117.jpg',
    width: 1672,
    height: 941,
    alt: 'ResetGuard. Your emergency button. Erase your phone’s data quickly. Coming soon for iOS and Android. Reserve the app and request your personal code for 40% off at ott4future.com.',
  } : {
    url: 'https://www.ott4future.com/resetguard-premium.jpg',
    width: 1600,
    height: 900,
    alt: 'ResetGuard shield above a ripple of electric blue light.',
  },
};
