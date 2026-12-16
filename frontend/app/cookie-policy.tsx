import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import PageShell from '../src/components/PageShell';
import PageSEO from '../src/components/PageSEO';
import NavigationLink from '../src/components/NavigationLink';
import useViewportWidth from '../src/hooks/useViewportWidth';
import { SITE_NAME } from '../src/data/siteIdentity';
import { openCookieSettings } from '../src/privacy/cookieConsent';
import { colors, radii, space } from '../src/theme/tokens';

export default function CookiePolicyScreen() {
  const width = useViewportWidth();
  return (
    <PageShell particleDensity={20}>
      <PageSEO title={`Cookie Policy | ${SITE_NAME}`} description="How On Time Technology Ltd uses essential browser storage and optional analytics. Accept, reject or change your cookie preferences at any time." canonical="https://www.ott4future.com/cookie-policy" />
      <View style={styles.wrap}>
        <Text style={styles.eyebrow}>PRIVACY &amp; CONTROL</Text>
        <Text accessibilityRole="header" aria-level={1} style={[styles.title, width >= 700 && { fontSize: 48, lineHeight: 56 }]}>Cookie Policy</Text>
        <Text style={styles.updated}>Last updated: 16 December 2026 · Policy version 1</Text>
        <Text style={styles.lead}>Your choice matters. Optional measurement stays off until you agree, and you can change your preferences whenever you want.</Text>
        <TouchableOpacity onPress={openCookieSettings} accessibilityRole="button" style={styles.button}>
          <Text style={styles.buttonText}>Manage cookie preferences</Text>
        </TouchableOpacity>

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
          <Text style={styles.body}>Contact, investor and careers forms send information to Formspree when you submit them. ResetGuard reservation requests are sent to our own website service. Cookie preferences do not disable these functions you choose to use. This policy does not cover the separate processing of information you submit in a form.</Text>
          <Text style={styles.body}>Links to our projects, social networks and other external websites take you to services with their own privacy and cookie policies. Choices here apply to ott4future.com only.</Text>
        </Section>

        <Section title="Questions or concerns">
          <Text style={styles.body}>Contact us at Info@ott4future.com for questions about these technologies or to exercise your data-protection rights. You can also raise a concern with Ireland’s Data Protection Commission.</Text>
          <PolicyLink href="https://www.dataprotection.ie/" label="Data Protection Commission" />
        </Section>
      </View>
    </PageShell>
  );
}

function Section({ title, children }: React.PropsWithChildren<{ title: string }>) {
  return <View style={styles.section}>
    <Text accessibilityRole="header" aria-level={2} style={styles.sectionTitle}>{title}</Text>
    {children}
  </View>;
}

function PolicyLink({ href, label }: { href: string; label: string }) {
  return <NavigationLink href={href as any} style={styles.link}><Text style={styles.linkText}>{label} ↗</Text></NavigationLink>;
}

const styles = StyleSheet.create({
  wrap: { width: '100%', maxWidth: 920, marginHorizontal: 'auto', paddingHorizontal: space.lg, paddingTop: 140, paddingBottom: 80 },
  eyebrow: { color: colors.cyan, fontSize: 12, fontWeight: '800', letterSpacing: 2, marginBottom: 16 },
  title: { color: colors.text, fontSize: 36, lineHeight: 44, fontWeight: '900', letterSpacing: -1 },
  updated: { color: colors.textMuted, fontSize: 13, lineHeight: 21, marginTop: 12 },
  lead: { color: '#CBD5E1', fontSize: 19, lineHeight: 30, marginTop: 24 },
  button: { alignSelf: 'flex-start', marginTop: 24, backgroundColor: '#245CBB', borderWidth: 1, borderColor: '#6395E8', borderRadius: radii.sm, paddingHorizontal: 20, paddingVertical: 14, minHeight: 48 },
  buttonText: { color: colors.text, fontSize: 15, fontWeight: '700' },
  section: { marginTop: 40, gap: 14 },
  sectionTitle: { color: colors.text, fontSize: 24, lineHeight: 32, fontWeight: '700' },
  body: { color: '#B9C6D9', fontSize: 16, lineHeight: 27 },
  card: { padding: 22, borderWidth: 1, borderColor: '#334155', backgroundColor: '#10172A', borderRadius: radii.md, gap: 14 },
  cardTitle: { color: colors.text, fontSize: 19, lineHeight: 27, fontWeight: '700' },
  detail: { color: '#8BDCED', fontSize: 13, lineHeight: 21 },
  link: { minHeight: 44, justifyContent: 'center', alignSelf: 'flex-start' },
  linkText: { color: '#8BDCED', fontSize: 14, lineHeight: 23, textDecorationLine: 'underline' },
});
