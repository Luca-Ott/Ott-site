import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Image, Animated, Platform, ScrollView } from 'react-native';
import { Link, usePathname, type Href } from 'expo-router';
import useViewportWidth from '../hooks/useViewportWidth';
import NavigationLink from './NavigationLink';
import { Ionicons } from '@expo/vector-icons';
import { colors, radii, space } from '../theme/tokens';
import { SITE_NAME } from '../data/siteIdentity';

const LOGO_URL = 'https://assets.mywebsite-editor.com/user/e54dca75-a95e-43bb-ac7f-e04a22ca9584/402f4cab-f3db-457d-9e4f-21ffd3914a68';

const NAV_ITEMS: { label: string; route: string }[] = [
  { label: 'Home', route: '/' },
  { label: 'Services', route: '/software-development' },
  { label: 'Projects', route: '/special-projects' },
  { label: 'AI Act', route: '/ai-act-compliance' },
  { label: 'Blog', route: '/blog' },
  { label: 'Careers', route: '/careers' },
  { label: 'Contact', route: '/contact' },
];

export default function SiteHeader() {
  const [showHat, setShowHat] = useState(false);
  useEffect(() => {
    if (Platform.OS !== 'web') return;
    const end = Date.parse('2027-01-07T00:00:00+01:00');
    const remaining = end - Date.now();
    if (remaining <= 0 || Date.now() < Date.parse('2026-12-01T00:00:00+01:00')) return;
    setShowHat(true);
    const timer = setTimeout(() => setShowHat(false), Math.min(remaining, 2147483647));
    return () => clearTimeout(timer);
  }, []);

  const pathname = usePathname();
  const width = useViewportWidth();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const menuAnim = React.useRef(new Animated.Value(0)).current;

  useEffect(() => {
    if (Platform.OS !== 'web') return;
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    Animated.timing(menuAnim, {
      toValue: menuOpen ? 1 : 0,
      duration: 260,
      useNativeDriver: false,
    }).start();
  }, [menuOpen, menuAnim]);

  const isDesktop = width >= 900;

  return (
    <View style={[styles.wrap, scrolled && styles.wrapScrolled]} pointerEvents="box-none">
      <View style={styles.inner}>
        <Link href="/" asChild>
          <TouchableOpacity style={styles.brand} activeOpacity={0.8} accessibilityLabel={`${SITE_NAME} — Home`}>
            <View>
              <Image source={{ uri: LOGO_URL }} style={styles.logo} resizeMode="contain" accessibilityLabel={SITE_NAME} />
              {showHat && (
                <svg aria-hidden="true" focusable="false" width="32" height="24" viewBox="0 0 32 24"
                  style={{ position: 'absolute', top: -13, left: -9, pointerEvents: 'none', filter: 'drop-shadow(0 1px 1px #07152a55)' }}>
                  <path fill="#ed253e" d="M3 16Q4 1 13 1Q20 0 30 12L9 20L9 9Z" />
                  <path fill="#b81130" d="M5 15L12 6L10 15Q19 9 27 9L30 12L9 20Z" />
                  <path fill="#ff6470" d="M6 9Q10 -2 19 4Q12 2 6 9" />
                  <path fill="#fff" stroke="#dee8f4" d="M8 16Q17 10 28 9C31 8 33 14 29 15Q19 16 11 22C8 24 5 18 8 16Z" />
                  <circle cx="4" cy="16" r="3.6" fill="#fff" />
                </svg>
              )}
            </View>
            <View style={styles.brandText}>
              <Text style={styles.brandName}>{SITE_NAME}</Text>
              <Text style={styles.brandTagline}>Innovating Tomorrow’s Solutions</Text>
            </View>
          </TouchableOpacity>
        </Link>

        {isDesktop ? (
          <View style={styles.navRow}>
            {NAV_ITEMS.map((item) => {
              const active = pathname === item.route || (item.route !== '/' && pathname.startsWith(item.route));
              return (
                <NavigationLink key={item.route} href={item.route as Href} style={styles.navItem}>
                  <Text style={[styles.navText, active && styles.navTextActive]}>{item.label}</Text>
                  {active && <View style={styles.navDot} />}
                </NavigationLink>
              );
            })}
            <NavigationLink style={styles.ctaBtn} href="/investor-inquiry">
              <Text style={styles.ctaBtnText}>Investor Inquiry</Text>
              <Ionicons name="arrow-forward" size={14} color="#fff" />
            </NavigationLink>
          </View>
        ) : (
          <TouchableOpacity style={styles.menuBtn} onPress={() => setMenuOpen(!menuOpen)}>
            <Ionicons name={menuOpen ? 'close' : 'menu'} size={26} color={colors.text} />
          </TouchableOpacity>
        )}
      </View>

      {!isDesktop && (
        <Animated.View
          style={[
            styles.mobileMenu,
            {
              maxHeight: menuAnim.interpolate({ inputRange: [0, 1], outputRange: [0, 520] }),
              opacity: menuAnim,
            },
          ]}
        >
          <ScrollView>
            {NAV_ITEMS.map((item) => (
              <NavigationLink key={item.route} href={item.route as Href} style={styles.mobileItem} onPress={() => setMenuOpen(false)}>
                <Text style={styles.mobileItemText}>{item.label}</Text>
                <Ionicons name="chevron-forward" size={18} color={colors.textMuted} />
              </NavigationLink>
            ))}
            <NavigationLink href="/investor-inquiry" style={[styles.ctaBtn, { alignSelf: 'flex-start', marginTop: 8 }]} onPress={() => setMenuOpen(false)}>
              <Text style={styles.ctaBtnText}>Investor Inquiry</Text>
              <Ionicons name="arrow-forward" size={14} color="#fff" />
            </NavigationLink>
          </ScrollView>
        </Animated.View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    position: Platform.OS === 'web' ? ('sticky' as any) : 'absolute',
    top: 0,
    left: 0,
    right: 0,
    zIndex: 100,
    paddingHorizontal: space.lg,
    paddingTop: space.md,
    paddingBottom: space.sm,
    backgroundColor: 'transparent',
    ...(Platform.OS === 'web' && ({
      backdropFilter: 'blur(12px)',
      WebkitBackdropFilter: 'blur(12px)',
      transition: 'background-color 0.3s ease, border-color 0.3s ease',
    } as any)),
  },
  wrapScrolled: {
    backgroundColor: 'rgba(5, 6, 15, 0.75)',
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  inner: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    maxWidth: 1280,
    marginHorizontal: 'auto',
    width: '100%',
  },
  brand: { flexDirection: 'row', alignItems: 'center', gap: 12, flexShrink: 1 },
  brandText: { flexShrink: 1 },
  logo: { width: 40, height: 40, borderRadius: 8 },
  brandName: { color: colors.text, fontSize: 14, fontWeight: '800', letterSpacing: 0.5, textTransform: 'uppercase' },
  brandTagline: { color: colors.textMuted, fontSize: 11, marginTop: 2 },
  navRow: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  navItem: { paddingHorizontal: 12, paddingVertical: 6, alignItems: 'center' },
  navText: { color: colors.textMuted, fontSize: 14, fontWeight: '500' },
  navTextActive: { color: colors.text },
  navDot: { width: 4, height: 4, borderRadius: 4, backgroundColor: colors.cyan, marginTop: 4 },
  ctaBtn: {
    flexDirection: 'row', alignItems: 'center', gap: 8,
    backgroundColor: '#3B82F6', paddingHorizontal: 16, paddingVertical: 9,
    borderRadius: radii.pill, marginLeft: 12,
    ...(Platform.OS === 'web' && { boxShadow: '0 8px 24px rgba(59,130,246,0.45)' } as any),
  },
  ctaBtnText: { color: '#fff', fontSize: 13, fontWeight: '700' },
  menuBtn: { padding: 8, borderRadius: radii.md, borderWidth: 1, borderColor: colors.border, backgroundColor: colors.bgCard },
  mobileMenu: {
    overflow: 'hidden',
    marginTop: 12,
    backgroundColor: 'rgba(11,13,27,0.95)',
    borderRadius: radii.md,
    borderWidth: 1,
    borderColor: colors.border,
    paddingHorizontal: 12,
    paddingVertical: 6,
  },
  mobileItem: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingVertical: 12, borderBottomWidth: 1, borderBottomColor: 'rgba(255,255,255,0.04)' },
  mobileItemText: { color: colors.text, fontSize: 15, fontWeight: '600' },
});
