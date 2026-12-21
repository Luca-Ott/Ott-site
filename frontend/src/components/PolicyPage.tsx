import React from 'react';
import type { Href } from 'expo-router';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import PageShell from './PageShell';
import PageSEO from './PageSEO';
import NavigationLink from './NavigationLink';
import useViewportWidth from '../hooks/useViewportWidth';
import { SITE_NAME, SITE_URL } from '../data/siteIdentity';
import { openCookieSettings } from '../privacy/cookieConsent';
import { colors, radii, space } from '../theme/tokens';

type PolicyProps = React.PropsWithChildren<{
  title: string;
  path: 'cookie-policy' | 'privacy-policy' | 'resetguard-privacy-policy';
  description: string;
  updated: string;
  lead: string;
}>;

export default function PolicyPage({ title, path, description, updated, lead, children }: PolicyProps) {
  const width = useViewportWidth();
  return (
    <PageShell particleDensity={20}>
      <PageSEO title={`${title} | ${SITE_NAME}`} description={description} canonical={`${SITE_URL}${path}`} />
      <View style={styles.surface}>
        <View style={styles.wrap}>
          <Text style={styles.eyebrow}>PRIVACY &amp; CONTROL</Text>
          <Text accessibilityRole="header" aria-level={1} style={[styles.title, width >= 700 && { fontSize: 48, lineHeight: 56 }]}>{title}</Text>
          <Text style={styles.updated}>Last updated {updated}</Text>
          <Text style={styles.lead}>{lead}</Text>
          {children}
        </View>
      </View>
    </PageShell>
  );
}

export function CookieSettingsButton() {
  return (
    <TouchableOpacity onPress={openCookieSettings} accessibilityRole="button" style={styles.button}>
      <Text style={styles.buttonText}>Manage cookie preferences</Text>
    </TouchableOpacity>
  );
}

export function Section({ title, children }: React.PropsWithChildren<{ title: string }>) {
  return <View style={styles.section}>
    <Text accessibilityRole="header" aria-level={2} style={styles.sectionTitle}>{title}</Text>
    {children}
  </View>;
}

export function PolicyLink({ href, label }: { href: Href; label: string }) {
  return <NavigationLink href={href} style={styles.link}><Text style={styles.linkText}>{label}</Text></NavigationLink>;
}

export const styles = StyleSheet.create({
  surface: { backgroundColor: 'rgba(5,6,15,0.64)' },
  wrap: { width: '100%', maxWidth: 920, marginHorizontal: 'auto', paddingHorizontal: space.lg, paddingTop: 56, paddingBottom: 80 },
  eyebrow: { color: colors.cyan, fontSize: 12, fontWeight: '800', letterSpacing: 2, marginBottom: 16 },
  title: { color: colors.text, fontSize: 36, lineHeight: 44, fontWeight: '900', letterSpacing: -1 },
  updated: { color: colors.textMuted, fontSize: 13, lineHeight: 21, marginTop: 12 },
  lead: { color: '#CBD5E1', fontSize: 19, lineHeight: 30, marginTop: 24 },
  button: { alignSelf: 'flex-start', backgroundColor: '#245CBB', borderWidth: 1, borderColor: '#6395E8', borderRadius: radii.sm, paddingHorizontal: 20, paddingVertical: 14, minHeight: 48 },
  buttonText: { color: colors.text, fontSize: 15, fontWeight: '700' },
  section: { marginTop: 40, gap: 14 },
  sectionTitle: { color: colors.text, fontSize: 24, lineHeight: 32, fontWeight: '700' },
  body: { color: '#B9C6D9', fontSize: 16, lineHeight: 27 },
  card: { padding: 22, borderWidth: 1, borderColor: '#334155', backgroundColor: '#10172A', borderRadius: radii.md, gap: 14 },
  cardTitle: { color: colors.text, fontSize: 19, lineHeight: 27, fontWeight: '700' },
  detail: { color: '#8BDCED', fontSize: 13, lineHeight: 21 },
  link: { maxWidth: '100%', minHeight: 44, justifyContent: 'center', alignSelf: 'flex-start' },
  linkText: { color: '#8BDCED', fontSize: 14, lineHeight: 23, textDecorationLine: 'underline' },
});
