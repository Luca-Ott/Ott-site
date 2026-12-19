import React from 'react';
import { Platform, StyleSheet, Text, View, type StyleProp, type ViewStyle } from 'react-native';
import type { Href } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import NavigationLink from './NavigationLink';
import { colors, radii } from '../theme/tokens';

type Props = {
  id: string;
  title: string;
  compact?: boolean;
  style?: StyleProp<ViewStyle>;
  children: React.ReactNode;
};

export default function HiredCard({ id, title, compact, style, children }: Props) {
  return (
    <NavigationLink href={`/careers/${id}` as Href}
      accessibilityLabel={`${title} — Hired. Applications closed.`}
      style={[styles.card, compact && styles.compact, style]}>
      <View pointerEvents="none" aria-hidden={true} style={styles.blurred}>
        {children}
      </View>
      <View pointerEvents="none" style={[styles.overlay, compact && styles.smallOverlay]}>
        <View style={styles.banner}>
          <Ionicons name="checkmark" size={15} color="#072a27" />
          <Text style={styles.status}>HIRED</Text>
        </View>
        <Text style={[styles.title, compact && styles.smallTitle]}>{title}</Text>
      </View>
    </NavigationLink>
  );
}

const styles = StyleSheet.create({
  card: { position: 'relative', overflow: 'hidden', borderRadius: radii.md,
    borderWidth: 1, borderColor: colors.border, backgroundColor: 'rgba(255,255,255,0.04)',
    justifyContent: 'center', minHeight: 150 },
  compact: { minHeight: 90 },
  blurred: { opacity: 0.52, ...(Platform.OS === 'web' ? { filter: 'blur(3px)' } as any : {}) },
  overlay: { ...StyleSheet.absoluteFillObject, alignItems: 'center', justifyContent: 'center',
    backgroundColor: 'rgba(5,10,26,0.45)', gap: 10, paddingHorizontal: 8 },
  smallOverlay: { gap: 5 },
  banner: { flexDirection: 'row', alignItems: 'center', gap: 5, paddingVertical: 5,
    paddingHorizontal: 14, borderRadius: radii.pill, backgroundColor: '#73E6C6' },
  status: { fontWeight: '900', letterSpacing: 1.6, fontSize: 12, color: '#072a27' },
  title: { color: colors.text, fontSize: 18, fontWeight: '700', textAlign: 'center' },
  smallTitle: { fontSize: 14 },
});
