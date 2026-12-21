import React from 'react';
import { Text, View } from 'react-native';
import PolicyPage, { CookieSettingsButton, PolicyLink, Section, styles } from '../src/components/PolicyPage';
import { ORG_SCHEMA, SITE_NAME } from '../src/data/siteIdentity';

const { email, address } = ORG_SCHEMA;

export default function PrivacyPolicyScreen() {
  return (
    <PolicyPage
      title="Privacy Policy"
      path="privacy-policy"
      description="How On Time Technology Ltd handles website visits, enquiries, resource requests, job applications and ResetGuard reservations, and how to exercise your privacy rights."
      updated="21 December 2026"
      lead="You can browse ott4future.com without giving us your name or agreeing to analytics. Here’s what happens when you visit, contact us or reserve a ResetGuard offer."
    >
      <Section title="Who is responsible for your data?">
        <Text style={styles.body}>{SITE_NAME} is the data controller for this website. You can write to us at {address.streetAddress}, {address.addressLocality} {address.postalCode}, Ireland, or email us with a question or a request about your data.</Text>
        <PolicyLink href={`mailto:${email}`} label={email} />
      </Section>

      <Section title="When you visit the site">
        <Text style={styles.body}>Your browser sends technical details such as your IP address, the page or file requested, the time and your browser type to the servers that deliver our pages and images. We rely on our legitimate interest in running a reliable website, diagnosing errors and preventing abuse.</Text>
        <Text style={styles.body}>We use essential local storage to remember your privacy choice for up to 180 days. Our legitimate interest is to respect that choice across visits.</Text>
        <Text style={styles.body}>Only with your consent, Vercel Web Analytics and Speed Insights measure visits and page performance. This can include the page address, referring site, approximate location, device, browser and loading times. The temporary analytics visitor reference expires after 24 hours.</Text>
        <Text style={styles.body}>To withdraw consent, open the settings below and choose “Reject optional”. You can still use the site and all its forms.</Text>
        <CookieSettingsButton />
        <PolicyLink href="/cookie-policy" label="Read the Cookie Policy" />
      </Section>

      <Section title="When you send us information">
        <Text style={styles.body}>Using our forms is optional. We need the required fields to respond or provide the service you request. Please include only the information relevant to your request.</Text>
        <View style={styles.card}>
          <Text accessibilityRole="header" aria-level={3} style={styles.cardTitle}>Contact and investor enquiries</Text>
          <Text style={styles.body}>We use your name, email and message to reply. For investor enquiries, we also ask for your company and phone number. We rely on our legitimate interest in answering business enquiries. If you ask us to take steps towards a contract with you, those steps are our legal basis.</Text>
        </View>
        <View style={styles.card}>
          <Text accessibilityRole="header" aria-level={3} style={styles.cardTitle}>Resource requests</Text>
          <Text style={styles.body}>We use your email address and the title you select to send the requested document in a single email. We rely on our legitimate interest in fulfilling your request. This does not sign you up for a newsletter.</Text>
        </View>
        <View style={styles.card}>
          <Text accessibilityRole="header" aria-level={3} style={styles.cardTitle}>Job applications</Text>
          <Text style={styles.body}>We review your name, email, chosen role, message and any LinkedIn, portfolio, GitHub or CV links you provide. We use this information to assess your application and contact you as steps you request before entering into a contract. The profile links are optional.</Text>
        </View>
        <View style={styles.card}>
          <Text accessibilityRole="header" aria-level={3} style={styles.cardTitle}>ResetGuard reservations</Text>
          <Text style={styles.body}>With your consent, we use your name, email and preferred platform to reserve your discount and email your confirmation, personal code and launch offer. We record your code, reservation status, consent and email delivery details. We do not collect payment details here.</Text>
          <Text style={styles.body}>You can withdraw consent at any time by emailing us from your reservation address. To limit repeated submissions, we also keep a coded reference derived from your IP address for two days. Our legal basis for this check is our legitimate interest in preventing misuse.</Text>
          <PolicyLink href="/resetguard-privacy-policy" label="Read the separate ResetGuard app privacy policy" />
        </View>
      </Section>

      <Section title="Who receives your data?">
        <Text style={styles.body}>Our team and service providers handle the data needed for their work. Vercel hosts the site and stores ResetGuard reservations privately. Our logo loads from assets.mywebsite-editor.com. Formspree processes contact, investor, careers and resource forms. Resend delivers ResetGuard emails. Our email provider handles correspondence.</Text>
        <Text style={styles.body}>Providers may process data outside the European Economic Area, including in the United States. For these transfers, we rely on an applicable European Commission adequacy decision or appropriate safeguards such as the Commission’s standard contractual clauses. Email us to ask which safeguards apply or to request a copy.</Text>
        <Text style={styles.body}>If you follow a link to a project website or social network, that service’s own privacy notice applies. This policy covers the website reservation form. The ResetGuard app is outside its scope.</Text>
      </Section>

      <Section title="How long do we keep information?">
        <Text style={styles.body}>We keep enquiries and resource requests until we have replied and dealt with any follow-up. We keep applications through the selection process and any review of the decision. For ResetGuard, we keep records while the offer is open and we need to issue or verify your code or handle a query.</Text>
        <Text style={styles.body}>We keep technical logs for as long as needed to investigate errors and security incidents. We may retain limited records for longer if a law requires it or if we need them to establish, exercise or defend a legal claim.</Text>
      </Section>

      <Section title="Your rights and choices">
        <Text style={styles.body}>Under the GDPR you can ask for access to your personal data and corrections. Where applicable, you can ask us to erase it, restrict its use or provide a portable copy. You can object to processing based on legitimate interests for reasons related to your situation. You can always object to direct marketing.</Text>
        <Text style={styles.body}>You can withdraw consent without affecting the lawfulness of processing before withdrawal. Cookie settings control website measurement only. For other requests, email us and tell us which form or interaction your request concerns.</Text>
        <PolicyLink href={`mailto:${email}`} label="Email us about your data" />
        <Text style={styles.body}>You may lodge a complaint with Ireland’s Data Protection Commission or the supervisory authority where you live, work or believe a breach occurred.</Text>
        <PolicyLink href="https://www.dataprotection.ie/" label="Data Protection Commission" />
      </Section>
    </PolicyPage>
  );
}
