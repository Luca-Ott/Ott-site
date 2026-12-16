import React from 'react';
import { View, Text } from 'react-native';
import PolicyPage, { CookieSettingsButton, PolicyLink, Section, styles } from '../src/components/PolicyPage';
import { SITE_NAME } from '../src/data/siteIdentity';

export default function CookiePolicyScreen() {
  return (
    <PolicyPage
      title="Cookie Policy"
      path="cookie-policy"
      description="How On Time Technology Ltd uses essential browser storage and optional analytics. Accept, reject or change your cookie preferences at any time."
      updated="16 December 2026 · Policy version 1"
      lead="Your choice matters. Optional measurement stays off until you agree, and you can change your preferences whenever you want."
    >
      <CookieSettingsButton />

      <Section title="Who operates this website?">
        <Text style={styles.body}>{SITE_NAME} operates ott4future.com. Our address is The Black Church, St Mary’s Place, Dublin D07 P4AX, Ireland. For questions about this policy or your privacy, contact Info@ott4future.com.</Text>
        <PolicyLink href="mailto:Info@ott4future.com" label="Contact us about privacy" />
      </Section>

      <Section title="Cookies and similar technologies">
        <Text style={styles.body}>Cookies are small files saved by a website in your browser. Local storage is another way to keep a setting on your device. This policy covers both, as well as the optional measurement tools described below.</Text>
        <Text style={styles.body}>We do not currently use advertising cookies, marketing pixels or embedded social-media tracking on this website. The optional Vercel tools are cookieless; we still give you control over whether they load and send measurements.</Text>
      </Section>

      <Section title="What this site uses">
        <View style={styles.card}>
          <Text accessibilityRole="header" aria-level={3} style={styles.cardTitle}>Essential: your privacy preference</Text>
          <Text style={styles.detail}>Provider: On Time Technology Ltd · Always active</Text>
          <Text style={styles.body}>The local-storage entry ott.cookie-consent.v1 records your choice, the policy version, the time you made the choice and its expiry. It contains no advertising identifier and is used only to remember your privacy settings.</Text>
          <Text style={styles.body}>Validity: 180 days from your latest choice. After that, optional measurement is disabled and we ask again. Expired entries are cleared the next time the site reads your settings; you can also delete them through your browser. If your browser blocks storage, the choice applies only to the current page session and we explain that it could not be saved.</Text>
        </View>
        <View style={styles.card}>
          <Text accessibilityRole="header" aria-level={3} style={styles.cardTitle}>Optional: analytics &amp; performance</Text>
          <Text style={styles.detail}>Provider: Vercel Inc. · Off by default</Text>
          <Text style={styles.body}>Vercel Web Analytics helps us understand which pages are visited. Measurements can include the page address, referring site, approximate location, browser and device type. Vercel uses a temporary visitor reference derived from the request, discarded after 24 hours, rather than a tracking cookie.</Text>
          <Text style={styles.body}>Vercel Speed Insights measures page loading and responsiveness. Measurements can include the page address, performance timings, connection speed, browser, device type and country. It does not use a tracking cookie to recognise you across pages.</Text>
          <Text style={styles.body}>Both tools are loaded only after you enable this category. Our integration removes query parameters and fragments from the page address sent with measurements. These settings do not authorise advertising or tracking on other websites.</Text>
          <PolicyLink href="https://vercel.com/docs/analytics/privacy-policy" label="Vercel Web Analytics privacy information" />
          <PolicyLink href="https://vercel.com/docs/speed-insights/privacy-policy" label="Vercel Speed Insights privacy information" />
        </View>
      </Section>

      <Section title="Accept, reject or change your mind">
        <Text style={styles.body}>“Accept all” enables optional analytics and performance measurement. “Reject optional” keeps it off. In “Preferences”, you can review the category, switch it on or off, then select “Save preferences”. Scrolling, browsing or closing the preferences window does not grant consent.</Text>
        <Text style={styles.body}>Use “Cookie settings”, available on every page and in the footer, to reopen the controls. To withdraw consent, select “Reject optional”, or turn the category off and save. Further measurement events are blocked immediately, including when you continue navigating. Withdrawing does not undo measurements already sent while consent was active.</Text>
        <Text style={styles.body}>Your choice is specific to this browser and website address. Changes also apply to other open tabs on the same address. Clearing browser storage, using another device or a material update to this policy may prompt a new choice. You can also clear or block storage through your browser settings.</Text>
      </Section>

      <Section title="Site delivery, forms and external links">
        <Text style={styles.body}>Hosting and delivery of pages, fonts and images involve technical requests to our hosting and content providers, including Vercel. These requests are needed to display the site and are separate from optional visitor measurement.</Text>
        <Text style={styles.body}>Contact, investor, resource request and careers forms send information to Formspree when you submit them. ResetGuard reservation requests are sent to our own website service. Cookie preferences do not disable these functions you choose to use. Our Privacy Policy explains how we use the information you submit.</Text>
        <PolicyLink href="/privacy-policy" label="Read our Privacy Policy" />
        <Text style={styles.body}>Links to our projects, social networks and other external websites take you to services with their own privacy and cookie policies. Choices here apply to ott4future.com only.</Text>
      </Section>

      <Section title="Questions or concerns">
        <Text style={styles.body}>Contact us at Info@ott4future.com for questions about these technologies or to exercise your data-protection rights. You can also raise a concern with Ireland’s Data Protection Commission.</Text>
        <PolicyLink href="https://www.dataprotection.ie/" label="Data Protection Commission" />
      </Section>
    </PolicyPage>
  );
}
