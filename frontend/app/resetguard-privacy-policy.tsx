import React from 'react';
import { Text, View } from 'react-native';
import PolicyPage, { PolicyLink, Section, styles } from '../src/components/PolicyPage';
import { ORG_SCHEMA, SITE_NAME } from '../src/data/siteIdentity';

const { email, address } = ORG_SCHEMA;

export default function ResetGuardPrivacyPolicyScreen() {
  return (
    <PolicyPage
      title="ResetGuard Privacy Policy"
      path="resetguard-privacy-policy"
      description="How ResetGuard handles device enrolment, security codes and emergency erase requests. Learn who can access your data, how to disconnect a phone and how to request deletion."
      updated="21 December 2026"
      lead="ResetGuard is in development for iOS and Android. This policy explains how we handle your data when you connect your phone, use the app or request a factory reset during testing."
    >
      <Section title="Before you connect a phone">
        <Text style={styles.body}>ResetGuard is for adults. Only connect a phone you own and use yourself. You choose whether to enrol it in mobile device management (MDM). The emergency erase feature needs this connection. Reserving an offer on our website does not enrol your phone.</Text>
        <View style={styles.card}>
          <Text accessibilityRole="header" aria-level={3} style={styles.cardTitle}>What device management allows</Text>
          <Text style={styles.body}>Read the permissions shown on your phone before you enrol. A management profile may grant more permissions than ResetGuard uses. An administrator with erase privileges may be able to erase your phone without asking you to confirm again. Your app PIN does not limit those privileges.</Text>
          <Text style={styles.body}>A factory reset can permanently delete photos, messages and other data on the device. It leaves separate cloud backups in place. If live erasure is enabled, using an emergency code even from a test notification can trigger a real reset.</Text>
        </View>
      </Section>

      <Section title="Who is responsible for your data?">
        <Text style={styles.body}>{SITE_NAME} is the data controller for ResetGuard. You can email us or write to {address.streetAddress}, {address.addressLocality} {address.postalCode}, Ireland. Please keep PINs, pairing codes and device passwords out of support messages.</Text>
        <PolicyLink href={`mailto:${email}`} label={email} />
      </Section>

      <Section title="What we collect and why">
        <Text style={styles.body}>We use the information you provide, together with records from your device and the management service, to connect the right phone, check access and handle your requests.</Text>
        <View style={styles.card}>
          <Text accessibilityRole="header" aria-level={3} style={styles.cardTitle}>Connecting your phone</Text>
          <Text style={styles.body}>We link a device label, operating system, ResetGuard ID and MDM device ID. We use the enrolment link, enrolment status and available permissions to check whether the device can receive an erase command. The MDM provider may also receive device details such as the model, OS version and hardware identifiers during enrolment.</Text>
        </View>
        <View style={styles.card}>
          <Text accessibilityRole="header" aria-level={3} style={styles.cardTitle}>Checking access</Text>
          <Text style={styles.body}>Our server processes a one-time pairing code, an authentication token, your app PIN and, if configured, an emergency code. It records which activation method you chose. Where a biometric check is available, your phone performs the check. ResetGuard only needs the result.</Text>
          <Text style={styles.body}>We use failed attempts, timestamps and a coded reference derived from your IP address to limit repeated attempts. Servers may also log connection details, including IP addresses, for security and troubleshooting.</Text>
        </View>
        <View style={styles.card}>
          <Text accessibilityRole="header" aria-level={3} style={styles.cardTitle}>Handling an erase request</Text>
          <Text style={styles.body}>When you use your configured emergency action, our server checks the connection and permissions. If the checks pass and live erasure is enabled, it sends the management service an erase request for the linked device. We record the device and request IDs, times, security checks and delivery status to prevent duplicate requests and investigate problems.</Text>
          <Text style={styles.body}>The service can accept a request before the phone receives it. An offline phone may receive it later. Acceptance alone does not confirm that the phone was erased.</Text>
        </View>
        <Text style={styles.body}>Sending an erase request does not require us to read or copy your photos, messages, contacts or documents.</Text>
        <Text style={styles.body}>We do not sell or rent app or MDM data. We do not use or disclose it for advertising, marketing, profiling or analytics. We do not allow third parties to use this data for their own purposes.</Text>
      </Section>

      <Section title="Who can access this information?">
        <Text style={styles.body}>Our administrators link device records and enable or disable live requests. Staff handling support or security incidents may review relevant device records, request history and any contact details or messages you send us.</Text>
        <Text style={styles.body}>The current integration uses ManageEngine Mobile Device Manager Plus Cloud for enrolment, permission checks and delivery of erase commands. It processes device identifiers, management information and command status. Hosting and database providers process records for storage and delivery. Our email provider handles support correspondence.</Text>
        <Text style={styles.body}>We may disclose information when required by law. If data is transferred outside the European Economic Area, we require an applicable adequacy decision or appropriate safeguards such as the European Commission’s standard contractual clauses. Contact us for details or a copy of the relevant safeguards.</Text>
      </Section>

      <Section title="How we protect and retain records">
        <Text style={styles.body}>We use HTTPS for service connections. The server stores salted hashes of PINs and emergency codes, and hashes of pairing codes and access tokens. These let the server check a value without storing the original code in the database. We limit repeated attempts and use separate service and device controls for live erasure.</Text>
        <Text style={styles.body}>Pairing codes are single-use and expire after ten minutes by default. Expiry stops a code from working. It does not erase the pairing record. We keep device and credential records while needed to maintain or disconnect the link.</Text>
        <Text style={styles.body}>We retain request and security records as needed to prevent duplicate commands, resolve uncertain outcomes and investigate incidents. We keep support messages until we finish handling your query and any follow-up. We may keep limited records longer to meet a legal obligation or establish, exercise or defend a legal claim.</Text>
      </Section>

      <Section title="Your choices and legal rights">
        <Text style={styles.body}>We process the details necessary to provide the service you request under our agreement with you. We rely on our legitimate interests in securing devices, preventing abuse and answering support requests. We also process information when the law requires it. Where we rely on consent, you can withdraw it at any time without affecting earlier lawful processing.</Text>
        <Text style={styles.body}>To stop using device management, follow the removal instructions on your phone. On an iPhone, check Settings › General › VPN &amp; Device Management. If removal is unavailable, contact us. Deleting the app alone may leave the management profile and server records in place. A command already sent may still take effect.</Text>
        <Text style={styles.body}>Email us to disconnect your device or request deletion of your ResetGuard records. Erasing a phone and deleting our records are separate actions. We may need to verify your identity before acting.</Text>
        <PolicyLink href={`mailto:${email}?subject=ResetGuard%20privacy%20request`} label="Email a ResetGuard privacy request" />
        <Text style={styles.body}>Under the GDPR, you can request access to your personal data and ask for corrections. Where applicable, you can request erasure, restriction or a portable copy, and object to processing based on legitimate interests. You can complain to Ireland’s Data Protection Commission or your local supervisory authority.</Text>
        <PolicyLink href="https://www.dataprotection.ie/" label="Data Protection Commission" />
      </Section>

      <Section title="Updates and website privacy">
        <Text style={styles.body}>We will update this page as the service changes and flag material changes before they take effect. Our website policy explains how we handle visits to this page, cookie choices and ResetGuard reservations.</Text>
        <PolicyLink href="/privacy-policy" label="Website privacy policy" />
        <PolicyLink href="/resetguard" label="Back to ResetGuard" />
      </Section>
    </PolicyPage>
  );
}
