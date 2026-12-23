import React, { useEffect, useRef, useState } from 'react';
import { View, Text, Image, StyleSheet, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';

import PageShell from '../src/components/PageShell';
import NavigationLink from '../src/components/NavigationLink';
import ResetGuardReservationForm from '../src/components/ResetGuardReservationForm';
import PageSEO, { breadcrumbsSchema } from '../src/components/PageSEO';
import { RESETGUARD_PROJECT as project } from '../src/data/resetguard';
import { SITE_NAME, SITE_URL } from '../src/data/siteIdentity';
import { colors, radii, space } from '../src/theme/tokens';
import useViewportWidth from '../src/hooks/useViewportWidth';

const FEATURES = [
  { icon: 'phone-portrait-outline', title: '01  Connect your iPhone', body: 'Use a phone you own and use yourself. Review the mobile device management (MDM) permissions, then install the profile from your invitation. It gives the management service permission to erase your phone remotely.' },
  { icon: 'shield-checkmark-outline', title: '02  Secure the app', body: 'Return to ResetGuard to verify the connection and set an access PIN. You can also enable biometrics on supported devices. The access PIN opens the app and protects its settings.' },
  { icon: 'options-outline', title: '03  Choose one mode', body: 'Select Emergency code or Triple tap. Choosing one turns the other off. Add the shield to the Lock Screen, check the permissions for your chosen mode and confirm that protection is active.' },
] as const;

const MODES = [
  { icon: 'keypad-outline', title: 'Emergency code', body: 'Use this mode if you want to confirm a request with a separate code. Enable Lock Screen notifications, then press and hold the shield to bring up the prompt. Entering your emergency code requests a real reset. Choose a code different from your app PIN.' },
  { icon: 'finger-print-outline', title: 'Triple tap', body: 'Use this mode when you need to act without typing. Three taps on the Lock Screen shield within five seconds request a reset without a PIN. Anyone with physical access to the configured control could trigger it. Practise only in Simulation.' },
] as const;

function TapDemo() {
  const [step, setStep] = useState(0);
  const started = useRef(0);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const clear = () => {
    if (timer.current !== null) clearTimeout(timer.current);
    timer.current = null;
  };
  useEffect(() => () => clear(), []);

  const tap = () => {
    const now = Date.now();
    if (step === 3) {
      setStep(0);
    } else if (step < 1 || now - started.current >= 5000) {
      clear();
      started.current = now;
      setStep(1);
      timer.current = setTimeout(() => setStep(-1), 5000);
    } else {
      if (step === 2) clear();
      setStep(step + 1);
    }
  };

  return (
    <View style={styles.demo}>
      <Text style={styles.eyebrow}>SIMULATION ONLY</Text>
      <Text style={styles.demoText}>Tap the button three times within five seconds. This demo runs in your browser and cannot erase any data.</Text>
      <View style={styles.progress}>
        {[1, 2, 3].map(n => <View key={n} style={[styles.segment, step >= n && styles.lit]} />)}
      </View>
      <TouchableOpacity onPress={tap} accessibilityRole="button" style={styles.tapButton}>
        <Ionicons name={step === 3 ? 'refresh' : 'finger-print-outline'} size={22} color="#fff" />
        <Text style={styles.primaryText}>{step === 3 ? 'Reset demo' : step === 2 ? 'Third tap' : step === 1 ? 'Second tap' : 'First tap'}</Text>
      </TouchableOpacity>
      <Text accessibilityLiveRegion="polite" style={styles.feedback}>
        {step === 3 ? 'Complete. No data was erased.' : step < 0 ? 'Time expired. Try again.' : step === 0 ? 'Ready when you are.' : step + ' of 3 taps'}
      </Text>
    </View>
  );
}

export default function ResetGuardScreen() {
  const desktop = useViewportWidth() >= 900;
  const demoRef = useRef<View>(null);
  const reservationRef = useRef<View>(null);
  const showReservation = () => {
    const element = reservationRef.current as unknown as HTMLElement | null;
    element?.scrollIntoView?.({ behavior: 'smooth', block: 'start' });
  };

  return (
    <PageShell>
      <PageSEO
        title={`ResetGuard — Android & iOS Security App | ${project.status}`}
        description={project.promotion ? `${project.description} Reserve now to receive a personal code for 40% off the list price.` : project.description}
        canonical={project.url}
        ogImage={project.socialImage.url}
        ogImageWidth={project.socialImage.width}
        ogImageHeight={project.socialImage.height}
        ogImageAlt={project.socialImage.alt}
        keywords="ResetGuard, Android security app, iOS security app, mobile device protection, emergency device reset, On Time Technology"
        schema={[
          breadcrumbsSchema([
            { name: 'Home', url: SITE_URL },
            { name: 'Special Projects', url: `${SITE_URL}special-projects` },
            { name: project.name, url: project.url },
          ]),
          {
            '@context': 'https://schema.org',
            '@type': 'WebPage',
            '@id': `${project.url}#webpage`,
            name: `${project.name} — ${project.status}`,
            description: project.description,
            url: project.url,
            isPartOf: { '@id': `${SITE_URL}#website` },
            publisher: { '@id': `${SITE_URL}#organization` },
          },
        ]}
      />

      <View style={styles.backWrap}>
        <NavigationLink href="/" replace style={styles.backLink}>
          <Ionicons name="arrow-back" size={16} color={colors.text} />
          <Text style={styles.backText}>Back to home</Text>
        </NavigationLink>
      </View>

      <View style={[styles.hero, desktop && styles.heroDesktop]}>
        <View style={[styles.heroCopy, desktop && { flex: 1 }]}>
          <View style={styles.brandRow}>
            <Image source={{ uri: project.logo }} style={styles.logo} resizeMode="contain" accessibilityLabel="ResetGuard app icon" />
            <View style={styles.brandMeta}>
              <Text style={styles.eyebrow}>{project.category}</Text>
              <View style={styles.status}>
                <View style={styles.statusDot} />
                <Text style={styles.statusText}>{project.status}</Text>
              </View>
            </View>
          </View>
          <Text role="heading" aria-level={1} style={[styles.title, !desktop && styles.titleMobile]}>{project.name}</Text>
          <Text style={[styles.headline, !desktop && styles.headlineMobile]}>Emergency reset for your phone</Text>
          <Text style={styles.description}>ResetGuard lets you request a factory reset from the Lock Screen of a configured iPhone. If you need to protect sensitive information while the phone is still in your hands, you can use the shield without navigating through Settings.</Text>
          <View style={styles.platforms}>
            <View style={styles.platform}><Ionicons name="logo-android" size={19} color={colors.cyan} /><Text style={styles.platformText}>Android</Text></View>
            <View style={styles.platform}><Ionicons name="logo-apple" size={19} color={colors.text} /><Text style={styles.platformText}>iOS</Text></View>
          </View>
          <Text style={styles.launchCopy}>The controls shown here are for iPhone. Android controls may differ.</Text>
          <View style={styles.actions}>
            {project.promotion ? (
            <TouchableOpacity onPress={showReservation} style={styles.primaryButton} accessibilityRole="button">
              <Text style={styles.primaryText}>Reserve &amp; save 40%</Text>
              <Ionicons name="arrow-forward" size={16} color="#fff" />
            </TouchableOpacity>
            ) : (
              <TouchableOpacity accessibilityRole="button" style={styles.primaryButton} onPress={() => (demoRef.current as unknown as HTMLElement | null)?.scrollIntoView?.({ block: 'start' })}>
                <Ionicons name="finger-print-outline" size={20} color="#fff" />
                <Text style={styles.primaryText}>Try Triple tap</Text>
              </TouchableOpacity>
            )}
            <NavigationLink href="/special-projects" style={styles.secondaryButton}>
              <Text style={styles.secondaryText}>Explore our projects</Text>
            </NavigationLink>
          </View>
        </View>

        <View style={[styles.art, desktop && { flex: 1.16 }]}>
          <Image source={{ uri: project.premium }} resizeMode="contain" style={styles.premium} accessibilityLabel="ResetGuard Premium shield" />
        </View>
      </View>

      <View style={styles.featuresSection}>
        <View ref={demoRef} nativeID="triple-tap" style={[styles.walkthrough, desktop && styles.wideWalkthrough]}>
          <LinearGradient colors={['#101F44', '#081125', '#080D1C']} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} style={StyleSheet.absoluteFill} />
          <View style={[styles.instructions, desktop && { flex: 1 }]}>
            <Text style={styles.eyebrow}>INSIDE THE APP  ·  iPHONE</Text>
            <Text role="heading" aria-level={2} style={styles.sectionTitle}>Three taps. Five seconds.</Text>
            <TapDemo />
            <Text style={styles.warning}>On a configured iPhone, three taps on the Lock Screen shield in Triple tap mode request permanent erasure without a PIN. Only practise in Simulation.</Text>
          </View>
        <View style={styles.previewColumn}>
          <Text style={styles.previewLabel}>TRIPLE TAP  ·  SIMULATION</Text>
          <View style={styles.phoneFrame}>
            <Image
              source={{ uri: project.tripleTap }}
              accessibilityLabel="ResetGuard on iPhone showing the Triple tap practice screen"
              resizeMode="contain"
              style={styles.screenshot}
            />
          </View>
          <Text style={styles.caption}>ResetGuard for iOS · App preview</Text>
        </View>
      </View>

      </View>
      {project.promotion && (
      <View ref={reservationRef} nativeID="reserve" style={styles.reservationSection}>
        <View style={[styles.reservationCard, desktop && styles.reservationDesktop]}>
          <View style={[styles.offerCopy, desktop && styles.offerColumn]}>
            <Text style={styles.eyebrow}>EARLY RESERVATION · NO PAYMENT REQUIRED</Text>
            <Text role="heading" aria-level={2} style={styles.offerTitle}>Reserve ResetGuard.{'\n'}Save 40%.</Text>
            <Text style={styles.offerBody}>Complete the form to receive your personal, unique discount code by email. Your code gives you 40% off the published ResetGuard list price.</Text>
            <Text style={styles.offerBody}>Keep your code and use the same email address when claiming the offer. Redemption instructions will be provided when the Android and iOS app launches.</Text>
          </View>
          <View style={desktop && styles.offerColumn}><ResetGuardReservationForm /></View>
        </View>
      </View>

      )}
      <View style={styles.featuresSection}>
        <Text style={styles.eyebrow}>ACTIVATION MODES</Text>
        <Text role="heading" aria-level={2} style={styles.sectionTitle}>Code or gesture?</Text>
        <View style={[styles.features, !desktop && styles.featuresMobile]}>
          {MODES.map((feature) => (
            <View key={feature.title} style={[styles.feature, !desktop && { flexBasis: 'auto' }]}>
              <LinearGradient colors={['rgba(34,211,238,0.12)', 'rgba(59,130,246,0.03)']} style={StyleSheet.absoluteFill} />
              <Ionicons name={feature.icon} size={26} color={colors.cyan} />
              <Text role="heading" aria-level={3} style={styles.featureTitle}>{feature.title}</Text>
              <Text style={styles.featureBody}>{feature.body}</Text>
            </View>
          ))}
        </View>
      </View>

      <View style={styles.featuresSection}>
        <Text style={styles.eyebrow}>BEFORE AN EMERGENCY</Text>
        <Text role="heading" aria-level={2} style={styles.sectionTitle}>Set up protection on your iPhone</Text>
        <View style={[styles.features, !desktop && styles.featuresMobile]}>
          {FEATURES.map(item => (
            <View key={item.title} style={[styles.feature, !desktop && { flexBasis: 'auto' }]}>
              <Ionicons name={item.icon} size={26} color={colors.cyan} />
              <Text role="heading" aria-level={3} style={styles.featureTitle}>{item.title}</Text>
              <Text style={styles.featureBody}>{item.body}</Text>
            </View>
          ))}
        </View>
      </View>

      <View style={styles.featuresSection}>
        <Text style={styles.eyebrow}>AFTER ACTIVATION</Text>
        <Text role="heading" aria-level={2} style={styles.sectionTitle}>What happens to my data?</Text>
        <View style={[styles.features, !desktop && styles.featuresMobile]}>
          <View style={[styles.feature, !desktop && { flexBasis: 'auto' }]}>
            <Text role="heading" aria-level={3} style={styles.featureTitle}>How does the request reach my phone?</Text>
            <Text style={styles.featureBody}>ResetGuard checks the device connection and permissions. If the checks pass and live erasure is enabled, the server sends the request to the management service. A phone that is offline may receive the command later. An accepted request alone does not confirm erasure.</Text>
          </View>
          <View style={[styles.feature, !desktop && { flexBasis: 'auto' }]}>
            <Text role="heading" aria-level={3} style={styles.featureTitle}>Can I recover my files?</Text>
            <Text style={styles.featureBody}>A factory reset can permanently erase apps, photos, messages and other data stored on your phone. Separate cloud backups remain in place. Before enabling protection, check that you have a current backup and can access it from another device.</Text>
          </View>
        </View>
        <Text style={styles.compatibility}>For adults using a compatible personal device. Available controls depend on your operating system and configuration. Never use a real emergency code to test protection.</Text>
        <NavigationLink href="/resetguard-privacy-policy" style={styles.privacyLink}>
          <Text style={styles.privacyText}>ResetGuard app privacy policy</Text>
        </NavigationLink>
        <Text style={styles.credit}>A project by {SITE_NAME}.</Text>
      </View>
    </PageShell>
  );
}

const styles = StyleSheet.create({
  backWrap: { maxWidth: 1180, width: '100%', marginHorizontal: 'auto', paddingHorizontal: space.lg, paddingTop: space.lg },
  backLink: { flexDirection: 'row', alignItems: 'center', gap: 8, alignSelf: 'flex-start', paddingVertical: 10 },
  backText: { color: colors.text, fontSize: 13, fontWeight: '600' },
  hero: { maxWidth: 1180, width: '100%', marginHorizontal: 'auto', paddingHorizontal: space.lg, paddingTop: space.xl, paddingBottom: space.xxxl, gap: 48 },
  heroDesktop: { flexDirection: 'row', alignItems: 'center', gap: 40 },
  heroCopy: { flexGrow: 1, flexShrink: 1, minWidth: 0 },
  brandRow: { flexDirection: 'row', alignItems: 'center', gap: 16, marginBottom: 24 },
  logo: { width: 72, height: 72, borderRadius: 18 },
  brandMeta: { gap: 10 },
  eyebrow: { color: colors.cyan, fontSize: 11, lineHeight: 18, fontWeight: '800', letterSpacing: 1.8 },
  status: { alignSelf: 'flex-start', flexDirection: 'row', alignItems: 'center', gap: 7, borderRadius: radii.pill, paddingHorizontal: 12, paddingVertical: 6, backgroundColor: 'rgba(251,191,36,0.10)', borderWidth: 1, borderColor: 'rgba(251,191,36,0.30)' },
  statusDot: { width: 6, height: 6, borderRadius: 3, backgroundColor: '#FBBF24' },
  statusText: { color: '#FDE68A', fontSize: 12, fontWeight: '700' },
  title: { color: colors.text, fontSize: 64, lineHeight: 74, fontWeight: '900', letterSpacing: -2, marginBottom: 16 },
  titleMobile: { fontSize: 44, lineHeight: 52, letterSpacing: -1.2 },
  headline: { color: colors.cyan, fontSize: 34, lineHeight: 43, fontWeight: '700', letterSpacing: -0.7 },
  headlineMobile: { fontSize: 28, lineHeight: 36 },
  description: { color: colors.textMuted, fontSize: 17, lineHeight: 29, marginTop: 22, maxWidth: 590 },
  purpose: { color: colors.textMuted, fontSize: 15, lineHeight: 25, marginTop: 14, maxWidth: 590 },
  platforms: { flexDirection: 'row', flexWrap: 'wrap', gap: 10, marginTop: 24 },
  platform: { flexDirection: 'row', alignItems: 'center', gap: 8, borderWidth: 1, borderColor: colors.borderStrong, borderRadius: radii.pill, paddingHorizontal: 14, paddingVertical: 9, backgroundColor: colors.bgCard },
  platformText: { color: colors.text, fontSize: 14, fontWeight: '700' },
  launchCopy: { color: colors.textMuted, fontSize: 13, lineHeight: 21, marginTop: 16 },
  actions: { flexDirection: 'row', flexWrap: 'wrap', gap: 12, marginTop: 26 },
  primaryButton: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 10, borderRadius: radii.pill, backgroundColor: colors.accent, paddingHorizontal: 20, paddingVertical: 13 },
  primaryText: { color: '#fff', fontSize: 14, fontWeight: '700' },
  secondaryButton: { justifyContent: 'center', borderRadius: radii.pill, borderWidth: 1, borderColor: colors.borderStrong, paddingHorizontal: 18, paddingVertical: 12 },
  secondaryText: { color: colors.text, fontSize: 14, fontWeight: '600' },
  art: { width: '100%', overflow: 'hidden', borderRadius: 22, borderWidth: 1, borderColor: '#1C3763', backgroundColor: '#01040C' },
  premium: { aspectRatio: 16 / 9, width: '100%' },
  walkthrough: { padding: 18, gap: 30, overflow: 'hidden', borderRadius: 24, borderWidth: 1, borderColor: '#244576', ...({ scrollMarginTop: 105 } as any) },
  wideWalkthrough: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-evenly', padding: 36, gap: 52 },
  instructions: { maxWidth: 480, width: '100%', alignSelf: 'center' },
  demo: { padding: 18, borderRadius: 20, backgroundColor: '#0A1733', borderColor: '#304C7A', borderWidth: 1 },
  demoText: { color: '#E1EAFC', fontSize: 16, lineHeight: 24, marginTop: 10 },
  progress: { flexDirection: 'row', gap: 8, marginVertical: 20 },
  segment: { flex: 1, height: 5, borderRadius: 8, backgroundColor: '#2C4268' },
  lit: { backgroundColor: '#44ECA1' },
  tapButton: { backgroundColor: '#254FF4', borderRadius: 30, minHeight: 52, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 10 },
  feedback: { color: '#8EECCA', fontSize: 14, marginTop: 12, textAlign: 'center' },
  warning: { color: '#FFDBB0', fontSize: 14, lineHeight: 22, marginTop: 20 },
  previewColumn: { alignItems: 'center', alignSelf: 'center', gap: 14, width: '100%', maxWidth: 320 },
  previewLabel: { color: colors.cyan, fontSize: 10, fontWeight: '800', letterSpacing: 2 },
  phoneFrame: { width: '100%', maxWidth: 258, borderRadius: 32, borderWidth: 1, borderColor: 'rgba(125,220,255,0.25)', padding: 7, backgroundColor: '#020817', overflow: 'hidden' },
  screenshot: { width: '100%', aspectRatio: 1206 / 2622, borderRadius: 25 },
  caption: { color: colors.textDim, fontSize: 12, textAlign: 'center', lineHeight: 19 },
  reservationSection: { maxWidth: 1180, width: '100%', marginHorizontal: 'auto', paddingHorizontal: space.lg, paddingBottom: space.xxxl },
  reservationCard: { borderWidth: 1, borderColor: 'rgba(34,211,238,0.25)', backgroundColor: 'rgba(11,24,50,0.85)', borderRadius: radii.lg, padding: 24, gap: 32 },
  reservationDesktop: { flexDirection: 'row', alignItems: 'flex-start', padding: 36, gap: 48 },
  offerCopy: { gap: 16 },
  offerTitle: { color: colors.text, fontSize: 34, lineHeight: 43, fontWeight: '900', letterSpacing: -0.7 },
  offerBody: { color: colors.textMuted, fontSize: 15, lineHeight: 26 },
  offerColumn: { flex: 1, minWidth: 0 },
  featuresSection: { maxWidth: 1180, width: '100%', marginHorizontal: 'auto', paddingHorizontal: space.lg, paddingBottom: space.xxxl },
  sectionTitle: { color: colors.text, fontSize: 30, lineHeight: 39, fontWeight: '800', letterSpacing: -0.5, marginTop: 10, marginBottom: 24 },
  features: { flexDirection: 'row', flexWrap: 'wrap', gap: 16 },
  featuresMobile: { flexDirection: 'column' },
  feature: { flexGrow: 1, flexShrink: 1, flexBasis: 240, minWidth: 0, padding: 22, gap: 12, borderWidth: 1, borderColor: colors.border, borderRadius: radii.lg, overflow: 'hidden', backgroundColor: colors.bgCard },
  featureTitle: { color: colors.text, fontSize: 18, fontWeight: '800', lineHeight: 25 },
  featureBody: { color: colors.textMuted, fontSize: 14, lineHeight: 23 },
  compatibility: { color: colors.textMuted, fontSize: 13, lineHeight: 22, maxWidth: 850, marginTop: 26 },
  privacyLink: { alignSelf: 'flex-start', maxWidth: '100%', minHeight: 44, justifyContent: 'center', marginTop: 4 },
  privacyText: { color: '#8BDCED', fontSize: 14, lineHeight: 23, textDecorationLine: 'underline' },
  credit: { color: colors.textDim, fontSize: 12, marginTop: 14 },
});
