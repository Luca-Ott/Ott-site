import React from 'react';
import { Link } from 'expo-router';
import { StyleSheet } from 'react-native';

// Keep the form and any unsent input in the original tab.
export default function FormPrivacyLink() {
  return (
    <Link href="/privacy-policy" target="_blank" rel="noopener noreferrer" style={styles.link} accessibilityLabel="Privacy Policy (opens in a new tab)">
      Privacy Policy
    </Link>
  );
}

const styles = StyleSheet.create({
  link: { alignSelf: 'flex-start', color: '#8BDCED', fontSize: 14, lineHeight: 22, paddingVertical: 8, textDecorationLine: 'underline' },
});
