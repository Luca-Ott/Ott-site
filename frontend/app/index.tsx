import React, { useEffect, useRef, useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  Animated,
  Platform,
  Image,
  type ImageSourcePropType,
  Linking,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Link, useRouter, type Href } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';

import MeshBackground from '../src/components/MeshBackground';
import ParticleField from '../src/components/ParticleField';
import CustomCursor from '../src/components/CustomCursor';
import ScrollReveal from '../src/components/ScrollReveal';
import AnimatedCounter from '../src/components/AnimatedCounter';
import GlassCard from '../src/components/GlassCard';
import GradientText from '../src/components/GradientText';
import SiteHeader from '../src/components/SiteHeader';
import SiteFooter from '../src/components/SiteFooter';
import HiredCard from '../src/components/HiredCard';
import { getPosition } from '../src/data/careers';
import NavigationLink from '../src/components/NavigationLink';
import OrbitVisual from '../src/components/OrbitVisual';
import PageSEO, { softwareAppSchema } from '../src/components/PageSEO';
import { getAllArticles, formatDate } from '../src/data/blog';
import { SMARTTRUST_LOGO_URL, SMARTTRUST_PLATFORM_URL } from '../src/data/smarttrust';
import { RESETGUARD_PROJECT } from '../src/data/resetguard';
import { colors, radii, space } from '../src/theme/tokens';
import { HOME_DESCRIPTION, HOME_TITLE, SITE_NAME, SITE_URL } from '../src/data/siteIdentity';
import useViewportWidth from '../src/hooks/useViewportWidth';

const newsItems = [
  { text: RESETGUARD_PROJECT.liveAnnouncement, href: RESETGUARD_PROJECT.route },
  { text: 'SmartTrust Protocol is now LIVE — Multi-asset trust governance and custody.', href: SMARTTRUST_PLATFORM_URL, external: true },
  { text: 'NoMoreFakeNews — AI-powered platform to eliminate misinformation, open for investors', href: '/nomorefakenews' },
  { text: 'Custodiy v2.0 — OTC trading, escrow and secure document custody. Now live.', href: 'https://custodiy.com', external: true },
  { text: 'Freety — Digital infrastructure for global commodity & energy trading', href: '/freety' },
  { text: 'Cyber Security Projects — Advanced protection for enterprise', href: '/research-development' },
  { text: 'R&D division expanding with cutting-edge AI innovation', href: '/research-development' },
  { text: 'New enterprise software design & development solutions available', href: '/software-development' },
];

export default function HomeScreen() {
  const router = useRouter();
  const width = useViewportWidth();
  const articles = getAllArticles().slice(0, 3);

  const isDesktop = width >= 900;
  const isTablet = width >= 640;
  const isWideHero = width >= 1100;

  // Responsive type scale to avoid overflow on small phones
  const heroFs = isWideHero ? Math.min(68, Math.round(52 + (width - 1100) * 0.06)) : isDesktop ? 76 : width < 400 ? 32 : width < 600 ? 40 : 52;
  const heroLh = Math.round(heroFs * 1.12);
  const heroLs = isWideHero ? -1.5 : isDesktop ? -2 : width < 400 ? -0.5 : -1;
  const sectionFs = isDesktop ? 48 : width < 400 ? 26 : width < 600 ? 32 : 40;
  const sectionLh = Math.round(sectionFs * 1.18);
  const sectionLs = isDesktop ? -1.2 : width < 400 ? -0.4 : -0.8;
  const ctaFs = isDesktop ? 44 : width < 400 ? 26 : 34;
  const ctaLh = Math.round(ctaFs * 1.18);
  const ctaLs = isDesktop ? -1 : -0.5;

  // Hero parallax & breathing animation
  const pulse = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.loop(
      Animated.sequence([
        Animated.timing(pulse, { toValue: 1, duration: 2400, useNativeDriver: false }),
        Animated.timing(pulse, { toValue: 0, duration: 2400, useNativeDriver: false }),
      ])
    ).start();
  }, [pulse]);

  // Ticker — rotating box (one news at a time, fade + slide)
  const [tickerIndex, setTickerIndex] = useState(0);
  const tickerFade = useRef(new Animated.Value(1)).current;
  const tickerSlide = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    const interval = setInterval(() => {
      // Fade out + slide up
      Animated.parallel([
        Animated.timing(tickerFade, { toValue: 0, duration: 350, useNativeDriver: true }),
        Animated.timing(tickerSlide, { toValue: -14, duration: 350, useNativeDriver: true }),
      ]).start(() => {
        setTickerIndex((i) => (i + 1) % newsItems.length);
        tickerSlide.setValue(14);
        // Fade in + slide down to 0
        Animated.parallel([
          Animated.timing(tickerFade, { toValue: 1, duration: 350, useNativeDriver: true }),
          Animated.timing(tickerSlide, { toValue: 0, duration: 350, useNativeDriver: true }),
        ]).start();
      });
    }, 4200);
    return () => clearInterval(interval);
  }, [tickerFade, tickerSlide]);

  return (
    <View style={styles.root}>
      <PageSEO
        title={HOME_TITLE}
        description={HOME_DESCRIPTION}
        canonical={SITE_URL}
        siteName={SITE_NAME}
        keywords="On Time Technology, Irish AI software company, Dublin IT company, EU AI Act compliance, AI fake news detector, NoMoreFakeNews, Custodiy, SmartTrust, Freety, ResetGuard, Android security app, iOS security app, custodial wallet Ireland, tokenized commodities trading"
        schema={[
          softwareAppSchema({
            name: 'NoMoreFakeNews',
            url: 'https://www.ott4future.com/nomorefakenews',
            description: 'AI-powered platform to detect, flag and dismantle disinformation in real time.',
            applicationSubCategory: 'AI Trust Infrastructure',
          }),
          softwareAppSchema({
            name: 'SmartTrust',
            url: 'https://www.ott4future.com/smarttrust',
            description: 'Multi-asset trust management and custody technology for governance, legal and compliance reviews, beneficiary access and controlled distributions.',
            applicationSubCategory: 'Institutional Trust Management Platform',
          }),
          softwareAppSchema({
            name: 'Freety',
            url: 'https://www.ott4future.com/freety',
            description: 'Digital infrastructure for global commodity & energy trading with AI tooling.',
            applicationSubCategory: 'Commodities Trading Platform',
          }),
          softwareAppSchema({
            name: 'Custodiy',
            url: 'https://custodiy.com',
            description: 'Modular OTC trading, escrow, marketplace and document custody platform.',
            applicationSubCategory: 'Custodial Wallet & Web3',
          }),
        ]}
      />

      <MeshBackground />
      <ParticleField density={70} />
      <CustomCursor />

      <SafeAreaView style={{ flex: 1, zIndex: 1 } as any} edges={['top']}>
        <SiteHeader />

        <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
          {/* ============================ HERO ============================ */}
          <View style={[styles.hero, !isDesktop && styles.heroMobile]}>
            <View style={[styles.heroLayout, isWideHero && styles.heroLayoutWide]}>
              <View style={[styles.heroContent, isWideHero && styles.heroContentWide]}>
                <View style={styles.eyebrow}>
                  <Animated.View
                    style={[
                      styles.eyebrowDot,
                      {
                        opacity: pulse.interpolate({ inputRange: [0, 1], outputRange: [0.4, 1] }),
                      },
                    ]}
                  />
                  <Text style={styles.eyebrowText}>IRELAND · IT COMPANY · EST. 2010</Text>
                </View>

                <Text style={[styles.heroTitle, { fontSize: heroFs, lineHeight: heroLh, letterSpacing: heroLs }]}>
                  Building the digital{'\n'}
                  <GradientText style={{ fontSize: heroFs, lineHeight: heroLh, letterSpacing: heroLs, fontWeight: '900' }} colors={['#60A5FA', '#A855F7', '#22D3EE']}>
                    infrastructure of tomorrow
                  </GradientText>
                </Text>

                <Text style={[styles.heroSub, !isDesktop && styles.heroSubMobile]}>
                  We architect software, R&D programmes and visionary special projects for organisations that intend
                  to lead the next decade — from AI-native platforms to programmable trust infrastructure.
                </Text>

                <View style={styles.heroCtas}>
                  <TouchableOpacity style={styles.primaryBtn} onPress={() => router.push('/special-projects')}>
                    <Text style={styles.primaryBtnText}>Explore our projects</Text>
                    <Ionicons name="arrow-forward" size={16} color="#fff" />
                  </TouchableOpacity>
                  <TouchableOpacity style={styles.ghostBtn} onPress={() => router.push('/contact')}>
                    <Text style={styles.ghostBtnText}>Get in touch</Text>
                  </TouchableOpacity>
                </View>

                <View style={styles.heroBadges}>
                  <View style={styles.heroBadge}>
                    <Ionicons name="shield-checkmark" size={14} color={colors.cyan} />
                    <Text style={styles.heroBadgeText}>Irish Registered</Text>
                  </View>
                  <View style={styles.heroBadge}>
                    <Ionicons name="rocket" size={14} color={colors.purple} />
                    <Text style={styles.heroBadgeText}>R&D Driven</Text>
                  </View>
                  <View style={styles.heroBadge}>
                    <Ionicons name="sparkles" size={14} color={colors.accent} />
                    <Text style={styles.heroBadgeText}>AI Native</Text>
                  </View>
                </View>
              </View>

              <View style={[styles.featuredHiringWrap, isWideHero && styles.featuredHiringAside]}>
                <GlassCard glow="cyan" style={styles.featuredHiringCard}>
                  <LinearGradient
                    colors={['rgba(34,211,238,0.14)', 'rgba(59,130,246,0.10)', 'rgba(168,85,247,0.14)']}
                    start={{ x: 0, y: 0 }}
                    end={{ x: 1, y: 1 }}
                    style={StyleSheet.absoluteFill}
                  />
                  <View style={styles.featuredHiringContent}>
                    <View style={styles.featuredHiringCopy}>
                      <Text style={styles.featuredHiringEyebrow}>WE’RE HIRING · SMARTTRUST PROTOCOL</Text>
                      <Text role="heading" aria-level={2} style={styles.featuredHiringTitle}>
                        Freelance Sales Manager — Europe
                      </Text>
                      <Text style={styles.featuredHiringBody}>
                        Introduce SmartTrust Protocol to banks, trust companies, fiduciaries and family offices across Europe.
                      </Text>
                      <Text style={styles.featuredHiringMeta}>Freelance · Remote · B2B software sales</Text>
                    </View>
                    <NavigationLink
                      href="/careers/freelance-sales-manager-europe"
                      accessibilityLabel="View Freelance Sales Manager Europe role and apply"
                      style={[styles.primaryBtn, styles.featuredHiringButton]}
                    >
                      <Text style={styles.primaryBtnText}>View role &amp; apply</Text>
                      <Ionicons name="arrow-forward" size={16} color="#fff" />
                    </NavigationLink>
                  </View>
                </GlassCard>
              </View>
            </View>

            {/* Floating orbit visual (desktop only) */}
            {isDesktop && <OrbitVisual size={520} />}

            {/* Scroll indicator */}
            <View style={styles.scrollHint}>
              <Animated.View
                style={[
                  styles.scrollDot,
                  {
                    transform: [
                      { translateY: pulse.interpolate({ inputRange: [0, 1], outputRange: [0, 10] }) },
                    ],
                  },
                ]}
              />
              <Text style={styles.scrollHintText}>SCROLL</Text>
            </View>
          </View>

          {/* ============================ TICKER ============================ */}
          <View style={styles.ticker}>
            <View style={styles.tickerLabel}>
              <Animated.View
                style={[
                  styles.tickerPulse,
                  { opacity: pulse.interpolate({ inputRange: [0, 1], outputRange: [0.3, 1] }) },
                ]}
              />
              <Text style={styles.tickerLabelText}>LIVE</Text>
            </View>
            <View style={styles.tickerTrack}>
              <Animated.View
                style={[
                  {
                    opacity: tickerFade,
                    transform: [{ translateY: tickerSlide }],
                  },
                ]}
              >
                <Link
                  href={newsItems[tickerIndex].href as Href}
                  target={newsItems[tickerIndex].external ? '_blank' : undefined}
                  rel={newsItems[tickerIndex].external ? 'noopener noreferrer' : undefined}
                  style={styles.tickerText}
                  numberOfLines={2}
                >
                  ◆  {newsItems[tickerIndex].text}
                </Link>
              </Animated.View>
            </View>
            <View style={styles.tickerDots}>
              {newsItems.map((_, i) => (
                <View
                  key={i}
                  style={[
                    styles.tickerDot,
                    i === tickerIndex && styles.tickerDotActive,
                  ]}
                />
              ))}
            </View>
          </View>

          {/* ============================ MISSION ============================ */}
          <View style={styles.section}>
            <ScrollReveal>
              <Text style={styles.sectionLabel}>OUR MISSION</Text>
              <Text style={[styles.sectionTitle, { fontSize: sectionFs, lineHeight: sectionLh, letterSpacing: sectionLs }]}>
                Engineering tomorrow,{'\n'}
                <GradientText style={{ fontSize: sectionFs, lineHeight: sectionLh, letterSpacing: sectionLs, fontWeight: '900' }} colors={['#22D3EE', '#3B82F6']}>
                  delivered today
                </GradientText>
              </Text>
            </ScrollReveal>

            <View style={[styles.missionGrid, !isDesktop && styles.missionGridMobile]}>
              {[
                {
                  icon: 'flash' as const,
                  title: 'Velocity',
                  body: 'We ship production-grade software at startup speed, with the discipline of an enterprise R&D lab.',
                  glow: 'blue' as const,
                },
                {
                  icon: 'lock-closed' as const,
                  title: 'Trust',
                  body: 'Security, verifiability and resilience are designed into the architecture — not patched on afterwards.',
                  glow: 'cyan' as const,
                },
                {
                  icon: 'planet' as const,
                  title: 'Vision',
                  body: 'Our special projects sit at the frontier of AI, Web3 and global infrastructure for the next decade.',
                  glow: 'purple' as const,
                },
              ].map((m, idx) => (
                <ScrollReveal key={m.title} delay={idx * 120} style={{ flex: 1, minWidth: 260 }}>
                  <GlassCard glow={m.glow} style={styles.missionCard}>
                    <View style={[styles.missionIcon, { backgroundColor: m.glow === 'blue' ? 'rgba(59,130,246,0.18)' : m.glow === 'cyan' ? 'rgba(34,211,238,0.18)' : 'rgba(168,85,247,0.18)' }]}>
                      <Ionicons name={m.icon} size={22} color={m.glow === 'blue' ? colors.accentBright : m.glow === 'cyan' ? colors.cyan : colors.purple} />
                    </View>
                    <Text style={styles.missionTitle}>{m.title}</Text>
                    <Text style={styles.missionBody}>{m.body}</Text>
                  </GlassCard>
                </ScrollReveal>
              ))}
            </View>
          </View>

          {/* ============================ TECH STACK ============================ */}
          <View style={styles.section}>
            <ScrollReveal>
              <Text style={styles.sectionLabel}>TECH STACK</Text>
              <Text style={[styles.sectionTitle, { fontSize: sectionFs, lineHeight: sectionLh, letterSpacing: sectionLs }]}>
                The frameworks behind{'\n'}
                <GradientText style={{ fontSize: sectionFs, lineHeight: sectionLh, letterSpacing: sectionLs, fontWeight: '900' }} colors={['#A855F7', '#EC4899']}>
                  our craft
                </GradientText>
              </Text>
            </ScrollReveal>

            <View style={styles.stackGrid}>
              {[
                { name: 'React Native', icon: 'logo-react' as const },
                { name: 'Python · FastAPI', icon: 'logo-python' as const },
                { name: 'TypeScript', icon: 'code-slash' as const },
                { name: 'MongoDB', icon: 'server-outline' as const },
                { name: 'AWS · Vercel', icon: 'cloud-outline' as const },
                { name: 'OpenAI · LLMs', icon: 'sparkles-outline' as const },
                { name: 'AI Agents · RAG', icon: 'hardware-chip-outline' as const },
                { name: 'Ethereum · Web3', icon: 'cube-outline' as const },
                { name: 'Smart Contracts · Solidity', icon: 'link-outline' as const },
                { name: 'Docker · Kubernetes', icon: 'layers-outline' as const },
                { name: 'PostgreSQL · Redis', icon: 'server-outline' as const },
                { name: 'CI / CD', icon: 'git-branch-outline' as const },
              ].map((s, idx) => (
                <ScrollReveal key={s.name} delay={idx * 60} style={{ flex: 1, minWidth: 150 }}>
                  <View style={styles.stackChip}>
                    <Ionicons name={s.icon} size={20} color={colors.accentBright} />
                    <Text style={styles.stackChipText}>{s.name}</Text>
                  </View>
                </ScrollReveal>
              ))}
            </View>
          </View>

          {/* ============================ PROJECTS ============================ */}
          <View style={styles.section}>
            <ScrollReveal>
              <Text style={styles.sectionLabel}>FEATURED PROJECTS</Text>
              <Text style={[styles.sectionTitle, { fontSize: sectionFs, lineHeight: sectionLh, letterSpacing: sectionLs }]}>
                Special projects with{'\n'}
                <GradientText style={{ fontSize: sectionFs, lineHeight: sectionLh, letterSpacing: sectionLs, fontWeight: '900' }} colors={['#60A5FA', '#22D3EE']}>
                  outsized ambition
                </GradientText>
              </Text>
            </ScrollReveal>

            <View style={[styles.projectsGrid, !isDesktop && styles.projectsGridMobile]}>
              <ProjectCard
                title="NoMoreFakeNews"
                href="/nomorefakenews"
                category="AI · TRUST"
                tagline="An AI-powered platform engineered to identify, flag and dismantle disinformation in real time."
                gradient={['#3B82F6', '#A855F7']}
                image="https://www.ott4future.com/nomorefakenews-hero.jpg"
                status="Open for investors"
                onPress={() => router.push('/nomorefakenews')}
                isDesktop={isDesktop}
              />
              <ProjectCard
                title="Custodiy"
                href="https://custodiy.com"
                logo={require('../assets/custodiy-logo.png')}
                logoVariant="icon"
                category="WEB3 · COMMERCE"
                tagline="A modular platform for OTC trading, escrow, marketplaces and secure document custody."
                gradient={['#06B6D4', '#3B82F6']}
                status="v2.0 live"
                onPress={() => Linking.openURL('https://custodiy.com')}
                isDesktop={isDesktop}
                external
              />
              <ProjectCard
                title="SmartTrust"
                href="/smarttrust"
                logo={{ uri: SMARTTRUST_LOGO_URL }}
                platformHref={SMARTTRUST_PLATFORM_URL}
                category="MULTI-ASSET TRUST · GOVERNANCE"
                tagline="Trust governance and custody technology for physical assets, bank accounts and stablecoin wallets, with legal reviews, compliance evidence and controlled beneficiary distributions."
                gradient={['#6366F1', '#8B5CF6']}
                status="Live"
                onPress={() => router.push('/smarttrust')}
                isDesktop={isDesktop}
              />
              <ProjectCard
                title="Freety"
                href="/freety"
                logo={require('../assets/freety-logo-transparent.png')}
                category="COMMODITIES · AI"
                tagline="Digital infrastructure for global commodity & energy trading, with cargo tokenisation and AI tooling."
                gradient={['#10B981', '#22D3EE']}
                status="Active"
                onPress={() => router.push('/freety')}
                isDesktop={isDesktop}
              />
              <NavigationLink
                href={RESETGUARD_PROJECT.route}
                accessibilityLabel="Discover ResetGuard"
                style={[styles.projectCard, styles.guardCard, !isDesktop && styles.projectCardMobile, !isDesktop && { flex: 0, flexBasis: "auto" }]}
              >
                <Image source={{ uri: RESETGUARD_PROJECT.premium }} style={styles.guardArt} resizeMode="cover" accessibilityLabel="ResetGuard Premium shield" />
                <View style={styles.guardBody}>
                  <View style={styles.guardTop}>
                    <Text style={styles.guardLabel}>iOS  /  ANDROID</Text>
                    <Text style={styles.guardStatus}>{RESETGUARD_PROJECT.status}</Text>
                  </View>
                  <Text style={styles.guardTitle}>ResetGuard</Text>
                  <Text style={styles.projectTagline}>{RESETGUARD_PROJECT.promotion ? RESETGUARD_PROJECT.tagline : 'Emergency reset for your phone. Practise Triple tap in a safe simulation.'}</Text>
                  <View style={styles.guardCta}>
                    <Ionicons name="finger-print-outline" size={19} color="#7CDAFF" />
                    <Text style={styles.guardLink}>Explore ResetGuard</Text>
                    <Ionicons name="arrow-forward" size={16} color="#7CDAFF" />
                  </View>
                </View>
              </NavigationLink>
              <ProjectCard
                title="Cyber Security"
                href="/research-development"
                category="ENTERPRISE · DEFENCE"
                tagline="Advanced protection programmes for businesses and individuals exposed to next-gen threats."
                gradient={['#F472B6', '#A855F7']}
                status="In R&D"
                onPress={() => router.push('/research-development')}
                isDesktop={isDesktop}
              />
            </View>

            <View style={styles.sectionFooter}>
              <TouchableOpacity style={styles.ghostBtn} onPress={() => router.push('/special-projects')}>
                <Text style={styles.ghostBtnText}>View all projects</Text>
                <Ionicons name="arrow-forward" size={14} color={colors.text} />
              </TouchableOpacity>
            </View>
          </View>

          {/* ============================ STATS ============================ */}
          <View style={styles.section}>
            <GlassCard style={styles.statsCard}>
              <View style={[styles.statsRow, !isTablet && styles.statsRowStacked]}>
                <StatItem to={15} suffix="+" label="Years of Engineering" />
                <StatItem to={50} suffix="+" label="Specialists Network" />
                <StatItem to={20} suffix="+" label="Active Clients" />
                <StatItem to={6} suffix="" label="Special Projects" />
              </View>
            </GlassCard>
          </View>

          {/* ============================ BLOG TEASER ============================ */}
          <View style={styles.section}>
            <ScrollReveal>
              <View style={styles.blogHeader}>
                <View>
                  <Text style={styles.sectionLabel}>INSIGHTS</Text>
                  <Text style={[styles.sectionTitle, { fontSize: sectionFs, lineHeight: sectionLh, letterSpacing: sectionLs }]}>
                    From the{' '}
                    <GradientText style={{ fontSize: sectionFs, lineHeight: sectionLh, letterSpacing: sectionLs, fontWeight: '900' }} colors={['#22D3EE', '#A855F7']}>
                      OTT lab
                    </GradientText>
                  </Text>
                </View>
                <TouchableOpacity style={styles.ghostBtn} onPress={() => router.push('/blog')}>
                  <Text style={styles.ghostBtnText}>All articles</Text>
                  <Ionicons name="arrow-forward" size={14} color={colors.text} />
                </TouchableOpacity>
              </View>
            </ScrollReveal>

            <View style={[styles.blogGrid, !isDesktop && styles.blogGridMobile]}>
              {articles.map((a, idx) => (
                <ScrollReveal key={a.slug} delay={idx * 100} style={{ flex: 1, minWidth: 260 }}>
                  <NavigationLink
                    activeOpacity={0.85}
                    href={`/blog/${a.slug}`}
                    style={styles.blogCard}
                  >
                    <LinearGradient
                      colors={a.cover_gradient as any}
                      start={{ x: 0, y: 0 }}
                      end={{ x: 1, y: 1 }}
                      style={styles.blogCover}
                    >
                      <Text style={styles.blogCoverCategory}>{a.category.toUpperCase()}</Text>
                      <View style={styles.blogCoverIcon}>
                        <Ionicons name="newspaper" size={28} color="rgba(255,255,255,0.9)" />
                      </View>
                    </LinearGradient>
                    <View style={styles.blogBody}>
                      <Text style={styles.blogTitle} numberOfLines={2}>{a.title}</Text>
                      <Text style={styles.blogExcerpt} numberOfLines={3}>{a.excerpt}</Text>
                      <View style={styles.blogMeta}>
                        <Text style={styles.blogMetaText}>{formatDate(a.published_at)}</Text>
                        <Text style={styles.blogMetaText}>·</Text>
                        <Text style={styles.blogMetaText}>{a.read_time} min read</Text>
                      </View>
                    </View>
                  </NavigationLink>
                </ScrollReveal>
              ))}
            </View>
          </View>

          {/* ============================ CAREERS TEASER ============================ */}
          <View style={styles.section}>
            <ScrollReveal>
              <View style={styles.blogHeader}>
                <View>
                  <Text style={styles.sectionLabel}>WORK WITH US</Text>
                  <Text style={[styles.sectionTitle, { fontSize: sectionFs, lineHeight: sectionLh, letterSpacing: sectionLs }]}>
                    Join the{' '}
                    <GradientText style={{ fontSize: sectionFs, lineHeight: sectionLh, letterSpacing: sectionLs, fontWeight: '900' }} colors={['#22D3EE', '#A855F7']}>
                      mission
                    </GradientText>
                  </Text>
                </View>
                <NavigationLink href="/careers" style={styles.ghostBtn}>
                  <Text style={styles.ghostBtnText}>All positions</Text>
                  <Ionicons name="arrow-forward" size={14} color={colors.text} />
                </NavigationLink>
              </View>
            </ScrollReveal>

            <ScrollReveal>
              <GlassCard glow="cyan" style={styles.careersCard}>
                <LinearGradient
                  colors={['rgba(34,211,238,0.10)', 'rgba(59,130,246,0.10)', 'rgba(168,85,247,0.10)']}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 1, y: 1 }}
                  style={StyleSheet.absoluteFill}
                />
                <Text style={styles.careersIntro}>
                  We’re hiring a Freelance Sales Manager to bring SmartTrust Protocol to European markets.
                </Text>
                <View style={[styles.careersGrid, !isDesktop && styles.careersGridMobile]}>
                  {[
                    { id: 'freelance-sales-manager-europe', t: 'Freelance Sales Manager — Europe', s: 'SmartTrust Protocol · European markets', icon: 'briefcase' as const, c: '#22D3EE' },
                    { id: 'senior-ai-engineer', t: 'Senior AI Engineer', s: 'Python · PyTorch · LLMs · RAG', icon: 'sparkles' as const, c: '#60A5FA' },
                    { id: 'react-developer', t: 'React Developer', s: 'React · React Native · Expo · TS', icon: 'logo-react' as const, c: '#22D3EE' },
                    { id: 'blockchain-engineer', t: 'Blockchain Engineer', s: 'Solidity · EVM · Smart Contracts', icon: 'cube' as const, c: '#A855F7' },
                  ].map((p) => getPosition(p.id)?.filled ? (
                    <HiredCard key={p.id} id={p.id} title={p.t} compact
                      style={isDesktop ? { flex: 1, minWidth: 240 } : { width: '100%' }}>
                      <View style={styles.careerChipCard}>
                        <View style={[styles.careerChipIcon, { backgroundColor: p.c + '24' }]}>
                          <Ionicons name={p.icon} size={20} color={p.c} />
                        </View>
                        <View style={{ flex: 1 }}>
                          <Text style={styles.careerChipTitle}>{p.t}</Text>
                          <Text style={styles.careerChipSub}>{p.s}</Text>
                        </View>
                      </View>
                    </HiredCard>
                  ) : (
                    <NavigationLink
                      key={p.id}
                      activeOpacity={0.85}
                      href={`/careers/${p.id}`}
                      accessibilityLabel={`View ${p.t} details`}
                      style={[styles.careerChipCard, p.id === 'freelance-sales-manager-europe' && styles.featuredCareerChip, { flex: 1, minWidth: isTablet ? 240 : 0 }]}
                    >
                      <View style={[styles.careerChipIcon, { backgroundColor: `${p.c}24` }]}>
                        <Ionicons name={p.icon} size={20} color={p.c} />
                      </View>
                      <View style={{ flex: 1 }}>
                        <Text style={styles.careerChipTitle}>{p.t}</Text>
                        <Text style={styles.careerChipSub}>{p.s}</Text>
                      </View>
                      <Ionicons name="arrow-forward" size={16} color={colors.textMuted} />
                    </NavigationLink>
                  ))}
                </View>
                <View style={styles.careersFooter}>
                  <NavigationLink style={styles.primaryBtn} href="/careers/freelance-sales-manager-europe">
                    <Text style={styles.primaryBtnText}>View sales role</Text>
                    <Ionicons name="arrow-forward" size={16} color="#fff" />
                  </NavigationLink>
                  <TouchableOpacity style={styles.ghostBtn} onPress={() => Linking.openURL('mailto:info@ott4future.com?subject=Application%20%E2%80%94%20On%20Time%20Technology')}>
                    <Ionicons name="mail-outline" size={14} color={colors.text} />
                    <Text style={styles.ghostBtnText}>info@ott4future.com</Text>
                  </TouchableOpacity>
                </View>
              </GlassCard>
            </ScrollReveal>
          </View>

          {/* ============================ CTA ============================ */}
          <View style={[styles.section, styles.ctaSection]}>
            <ScrollReveal>
              <GlassCard glow="purple" style={styles.ctaCard}>
                <LinearGradient
                  colors={['rgba(59,130,246,0.15)', 'rgba(168,85,247,0.15)', 'rgba(34,211,238,0.15)']}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 1, y: 1 }}
                  style={StyleSheet.absoluteFill}
                />
                <Text style={[styles.ctaTitle, { fontSize: ctaFs, lineHeight: ctaLh, letterSpacing: ctaLs }]}>
                  Have a vision that needs{' '}
                  <GradientText style={{ fontSize: ctaFs, lineHeight: ctaLh, letterSpacing: ctaLs, fontWeight: '900' }} colors={['#22D3EE', '#A855F7']}>
                    elite engineering?
                  </GradientText>
                </Text>
                <Text style={styles.ctaSub}>
                  Whether you are launching a transformative product, scaling an enterprise platform, or seeking
                  an investor-grade R&D partner — we are ready when you are.
                </Text>
                <View style={styles.ctaButtons}>
                  <TouchableOpacity style={styles.primaryBtn} onPress={() => router.push('/contact')}>
                    <Text style={styles.primaryBtnText}>Start a conversation</Text>
                    <Ionicons name="arrow-forward" size={16} color="#fff" />
                  </TouchableOpacity>
                  <TouchableOpacity style={styles.ghostBtn} onPress={() => router.push('/investor-inquiry')}>
                    <Text style={styles.ghostBtnText}>Investor inquiry</Text>
                  </TouchableOpacity>
                </View>
              </GlassCard>
            </ScrollReveal>
          </View>

          <SiteFooter />
        </ScrollView>
      </SafeAreaView>
    </View>
  );
}

function StatItem({ to, suffix, label, delay = 400 }: { to: number; suffix?: string; label: string; delay?: number }) {
  return (
    <View style={styles.statItem}>
      <AnimatedCounter to={to} suffix={suffix} startDelay={delay} style={styles.statValue} />
      <Text style={styles.statLabel}>{label}</Text>
    </View>
  );
}

function ProjectCard({
  title,
  href,
  category,
  tagline,
  gradient,
  image,
  logo,
  logoVariant,
  platformHref,
  status,
  onPress,
  isDesktop,
  external,
}: {
  title: string;
  href: Href;
  category: string;
  tagline: string;
  gradient: string[];
  image?: string;
  logo?: ImageSourcePropType;
  logoVariant?: 'icon';
  platformHref?: string;
  status: string;
  onPress: () => void;
  isDesktop: boolean;
  external?: boolean;
}) {
  return (
    <TouchableOpacity activeOpacity={0.9} onPress={onPress} style={[styles.projectCard, image && styles.projectImageCard, !isDesktop && styles.projectCardMobile]}>
      {image ? (
        <Image source={{ uri: image }} style={styles.projectImage} resizeMode="contain" accessibilityLabel={title} />
      ) : (
        <LinearGradient colors={gradient as any} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} style={styles.projectGradient} />
      )}
      <View style={[styles.projectOverlay, image && styles.projectImageOverlay]} />
      <View style={styles.projectInner}>
        <View style={styles.projectTop}>
          <Text style={styles.projectCategory}>{category}</Text>
          <View style={styles.projectStatus}>
            <View style={styles.projectStatusDot} />
            <Text style={styles.projectStatusText}>{status}</Text>
          </View>
        </View>
        <View style={[styles.projectContent, image && styles.projectContentBottom]}>
          {logo ? (
            platformHref ? (
              <Link href={platformHref} target="_blank" rel="noopener noreferrer" asChild>
                <TouchableOpacity
                  style={styles.projectLogoPanel}
                  accessibilityLabel={`Open the ${title} platform`}
                  onPress={(event) => event.stopPropagation()}
                >
                  <Image source={logo} style={styles.projectLogoPanelImage} resizeMode="contain" accessibilityLabel={title} />
                </TouchableOpacity>
              </Link>
            ) : logoVariant === 'icon' ? (
              <View style={styles.projectBrand}>
                <Image source={logo} style={styles.projectLogoIcon} resizeMode="contain" accessibilityLabel={title} />
                <Text style={styles.projectTitle}>{title}</Text>
              </View>
            ) : (
              <Image source={logo} style={styles.projectLogo} resizeMode="contain" accessibilityLabel={title} />
            )
          ) : !image ? <Text style={styles.projectTitle}>{title}</Text> : null}
          {!image ? <Text style={styles.projectTagline}>{tagline}</Text> : null}
          <Link href={href} target={external ? '_blank' : undefined} rel={external ? 'noopener noreferrer' : undefined} asChild>
            <TouchableOpacity accessibilityLabel={`${external ? 'Visit' : 'Discover'} ${title}`} onPress={(event) => event.stopPropagation()} style={styles.projectFooter}>
              <Text style={styles.projectLink}>{external ? 'Visit site' : 'Discover'}</Text>
              <Ionicons name={external ? 'open-outline' : 'arrow-forward'} size={16} color={colors.text} />
            </TouchableOpacity>
          </Link>
        </View>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: colors.bg, minHeight: '100%' as any },
  scroll: { minHeight: '100%' as any },

  // HERO
  hero: {
    minHeight: 720,
    paddingHorizontal: space.lg,
    paddingTop: space.xxl + 20,
    paddingBottom: space.xxxl,
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
  },
  heroMobile: { minHeight: 560, paddingTop: space.xl },
  heroLayout: { width: '100%', maxWidth: 1280, alignItems: 'center', zIndex: 1 },
  heroLayoutWide: { flexDirection: 'row-reverse', alignItems: 'center', gap: 36 },
  heroContent: { maxWidth: 980, width: '100%', alignItems: 'center' },
  heroContentWide: { flex: 1, minWidth: 0, width: 'auto' },
  eyebrow: { flexDirection: 'row', alignItems: 'center', gap: 8, marginBottom: 24, paddingHorizontal: 14, paddingVertical: 7, backgroundColor: colors.bgCard, borderRadius: radii.pill, borderWidth: 1, borderColor: colors.border },
  eyebrowDot: { width: 6, height: 6, borderRadius: 6, backgroundColor: colors.cyan },
  eyebrowText: { color: colors.textMuted, fontSize: 11, fontWeight: '700', letterSpacing: 1.5 },
  heroTitle: { color: colors.text, fontSize: 76, lineHeight: 84, textAlign: 'center', fontWeight: '900', letterSpacing: -2, marginBottom: 24 },
  heroTitleMobile: { fontSize: 42, lineHeight: 48, letterSpacing: -1 },
  heroTitleGrad: { fontSize: 76, lineHeight: 84, fontWeight: '900', letterSpacing: -2 } as any,
  heroSub: { color: colors.textMuted, fontSize: 19, lineHeight: 30, textAlign: 'center', maxWidth: 720, marginBottom: 36 },
  heroSubMobile: { fontSize: 16, lineHeight: 26 },
  heroCtas: { flexDirection: 'row', gap: 12, flexWrap: 'wrap', justifyContent: 'center', marginBottom: 24 },
  heroBadges: { flexDirection: 'row', gap: 10, flexWrap: 'wrap', justifyContent: 'center' },
  heroBadge: { flexDirection: 'row', alignItems: 'center', gap: 6, paddingHorizontal: 12, paddingVertical: 7, backgroundColor: colors.bgCard, borderRadius: radii.pill, borderWidth: 1, borderColor: colors.border },
  heroBadgeText: { color: colors.text, fontSize: 12, fontWeight: '600' },

  // Orbit decoration
  orbitWrap: { position: 'absolute', right: -120, top: 80, width: 420, height: 420, opacity: 0.5 },
  orbitRing1: { position: 'absolute', inset: 0, borderRadius: 999, borderWidth: 1, borderColor: 'rgba(34, 211, 238, 0.18)' } as any,
  orbitRing2: { position: 'absolute', top: 40, left: 40, right: 40, bottom: 40, borderRadius: 999, borderWidth: 1, borderColor: 'rgba(168, 85, 247, 0.22)' },
  orbitRing3: { position: 'absolute', top: 100, left: 100, right: 100, bottom: 100, borderRadius: 999, borderWidth: 1, borderColor: 'rgba(59, 130, 246, 0.3)' },
  orbitCore: { position: 'absolute', top: 180, left: 180, right: 180, bottom: 180, borderRadius: 999, backgroundColor: '#3B82F6', ...(Platform.OS === 'web' ? { boxShadow: '0 0 60px #22D3EE' } as any : {}) },

  scrollHint: { position: 'absolute', bottom: 16, alignItems: 'center', gap: 8 },
  scrollDot: { width: 4, height: 18, borderRadius: 2, backgroundColor: colors.cyan },
  scrollHintText: { color: colors.textDim, fontSize: 10, letterSpacing: 2, fontWeight: '700' },

  // BUTTONS
  primaryBtn: { flexDirection: 'row', alignItems: 'center', gap: 8, backgroundColor: '#3B82F6', paddingHorizontal: 22, paddingVertical: 13, borderRadius: radii.pill, ...(Platform.OS === 'web' ? { boxShadow: '0 12px 40px rgba(59,130,246,0.55)' } as any : {}) },
  primaryBtnText: { color: '#fff', fontSize: 15, fontWeight: '700' },
  ghostBtn: { flexDirection: 'row', alignItems: 'center', gap: 8, paddingHorizontal: 18, paddingVertical: 12, borderRadius: radii.pill, borderWidth: 1, borderColor: colors.borderStrong, backgroundColor: 'rgba(255,255,255,0.02)' },
  ghostBtnText: { color: colors.text, fontSize: 14, fontWeight: '600' },

  // TICKER — compact rotating "live news" box
  ticker: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
    alignSelf: 'center',
    maxWidth: 980,
    width: '92%',
    marginTop: -28,
    marginBottom: 8,
    paddingHorizontal: 18,
    paddingVertical: 14,
    borderRadius: radii.lg,
    backgroundColor: 'rgba(11,13,27,0.85)',
    borderWidth: 1,
    borderColor: 'rgba(96,165,250,0.22)',
    ...(Platform.OS === 'web' ? ({
      backdropFilter: 'blur(14px)',
      WebkitBackdropFilter: 'blur(14px)',
      boxShadow: '0 18px 50px rgba(59,130,246,0.18), 0 0 0 1px rgba(255,255,255,0.04) inset',
    } as any) : {}),
    zIndex: 5,
  },
  tickerLabel: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: '#EF4444',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: radii.pill,
    ...(Platform.OS === 'web' ? ({ boxShadow: '0 0 12px rgba(239,68,68,0.55)' } as any) : {}),
  },
  tickerPulse: { width: 6, height: 6, borderRadius: 6, backgroundColor: '#fff' },
  tickerLabelText: { color: '#fff', fontSize: 10, fontWeight: '900', letterSpacing: 1.5 },
  tickerTrack: { flex: 1, overflow: 'hidden', minHeight: 22, justifyContent: 'center' },
  tickerInner: { flexDirection: 'row' },
  tickerText: {
    color: colors.text,
    fontSize: 14,
    fontWeight: '500',
    lineHeight: 20,
  },
  tickerDots: { flexDirection: 'row', gap: 5 },
  tickerDot: {
    width: 6,
    height: 6,
    borderRadius: 6,
    backgroundColor: 'rgba(255,255,255,0.18)',
  },
  tickerDotActive: {
    backgroundColor: colors.cyan,
    width: 18,
    ...(Platform.OS === 'web' ? ({ boxShadow: '0 0 6px #22D3EE' } as any) : {}),
  },

  // Reserve a left column on wide screens; stack in normal flow on phones.
  featuredHiringWrap: { width: 320, maxWidth: '100%', alignSelf: 'flex-start', marginTop: 36 },
  featuredHiringAside: { width: 260, flexShrink: 0, alignSelf: 'center', marginTop: 0 },
  featuredHiringCard: { padding: 20, overflow: 'hidden', backgroundColor: 'rgba(8,14,28,0.85)', borderColor: 'rgba(34,211,238,0.45)' },
  featuredHiringContent: { alignItems: 'flex-start', gap: 20 },
  featuredHiringCopy: { minWidth: 0, gap: 10 },
  featuredHiringEyebrow: { color: colors.cyan, fontSize: 10.5, fontWeight: '800', letterSpacing: 1.1, lineHeight: 17 },
  featuredHiringTitle: { color: colors.text, fontSize: 24, lineHeight: 30, fontWeight: '800', letterSpacing: -0.4 },
  featuredHiringBody: { color: colors.textMuted, fontSize: 14, lineHeight: 22 },
  featuredHiringMeta: { color: colors.cyan, fontSize: 12, lineHeight: 18, fontWeight: '600' },
  featuredHiringButton: { paddingHorizontal: 16 },

  // SECTIONS
  section: { paddingHorizontal: space.lg, paddingVertical: space.xxxl, maxWidth: 1280, width: '100%', marginHorizontal: 'auto' as any },
  sectionLabel: { color: colors.cyan, fontSize: 12, fontWeight: '800', letterSpacing: 2, marginBottom: 12 },
  sectionTitle: { color: colors.text, fontSize: 48, lineHeight: 56, fontWeight: '900', letterSpacing: -1.2, marginBottom: 40 },
  sectionTitleMobile: { fontSize: 32, lineHeight: 38, letterSpacing: -0.8, marginBottom: 28 },
  sectionTitleGrad: { fontSize: 48, lineHeight: 56, fontWeight: '900', letterSpacing: -1.2 } as any,
  sectionFooter: { alignItems: 'center', marginTop: 32 },

  // MISSION
  missionGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 20 },
  missionGridMobile: { flexDirection: 'column' },
  missionCard: { gap: 14 },
  missionIcon: { width: 44, height: 44, borderRadius: radii.md, alignItems: 'center', justifyContent: 'center' },
  missionTitle: { color: colors.text, fontSize: 22, fontWeight: '800' },
  missionBody: { color: colors.textMuted, fontSize: 15, lineHeight: 24 },

  // TECH STACK
  stackGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 14 },
  stackChip: { flexDirection: 'row', alignItems: 'center', gap: 12, paddingHorizontal: 16, paddingVertical: 14, borderRadius: radii.md, backgroundColor: colors.bgCard, borderWidth: 1, borderColor: colors.border },
  stackChipText: { color: colors.text, fontSize: 14, fontWeight: '600' },

  // PROJECTS
  projectsGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 20 },
  projectsGridMobile: { flexDirection: 'column' },
  guardCard: { backgroundColor: '#071021', borderColor: '#2A5082' },
  guardArt: { width: '100%', aspectRatio: 3, minHeight: 140, backgroundColor: '#010510' },
  guardBody: { flexGrow: 1, padding: 20, paddingTop: 14 },
  guardTop: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 6 },
  guardLabel: { color: '#91CCFF', fontSize: 10, letterSpacing: 1.4, fontWeight: '700' },
  guardStatus: { color: '#A4F5DF', fontSize: 11, fontWeight: '600', paddingVertical: 4, paddingHorizontal: 9, backgroundColor: '#113338', borderRadius: 16 },
  guardTitle: { color: '#fff', fontSize: 28, fontWeight: '800', letterSpacing: -0.8, marginVertical: 8 },
  guardCta: { marginTop: 'auto', flexDirection: 'row', gap: 7, alignItems: 'center' },
  guardLink: { fontWeight: '700', fontSize: 14, color: '#7CDAFF' },
  projectCard: { flex: 1, minWidth: 280, minHeight: 280, borderRadius: radii.lg, overflow: 'hidden', position: 'relative', borderWidth: 1, borderColor: colors.border, ...(Platform.OS === 'web' ? { transition: 'transform 0.3s ease, box-shadow 0.3s ease' } as any : {}) },
  projectCardMobile: { minHeight: 240, minWidth: 0, width: '100%' },
  projectGradient: { ...StyleSheet.absoluteFillObject, opacity: 0.85 },
  projectImageCard: { backgroundColor: '#02040A' },
  // The wordmark sits at 40% of the artwork width; 125% centers it without cropping the text.
  projectImage: { position: 'absolute', left: 0, top: '50%', width: '125%', aspectRatio: 1600 / 1077, transform: [{ translateY: '-50%' }] },
  projectOverlay: { ...StyleSheet.absoluteFillObject, backgroundColor: 'rgba(5, 6, 15, 0.55)' },
  projectImageOverlay: { backgroundColor: 'rgba(5, 6, 15, 0.2)' },
  projectInner: { padding: 24, flex: 1, justifyContent: 'space-between' },
  projectTop: { flexDirection: 'row', flexWrap: 'wrap', gap: 10, justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 12 },
  projectCategory: { color: 'rgba(255,255,255,0.85)', fontSize: 11, fontWeight: '800', letterSpacing: 1.5 },
  projectStatus: { flexDirection: 'row', alignItems: 'center', gap: 6, paddingHorizontal: 10, paddingVertical: 4, backgroundColor: 'rgba(0,0,0,0.4)', borderRadius: radii.pill, borderWidth: 1, borderColor: 'rgba(255,255,255,0.2)' },
  projectStatusDot: { width: 6, height: 6, borderRadius: 6, backgroundColor: '#22D3EE' },
  projectStatusText: { color: '#fff', fontSize: 11, fontWeight: '600' },
  projectContent: { gap: 8 },
  projectContentBottom: { marginTop: 'auto', paddingTop: 48 },
  projectTitle: { color: '#fff', fontSize: 28, fontWeight: '900', marginVertical: 8, letterSpacing: -0.5 },
  projectLogo: { width: '100%', maxWidth: 244, height: 76, alignSelf: 'flex-start', marginVertical: 4 },
  projectLogoPanel: { width: '100%', maxWidth: 244, height: 76, alignSelf: 'flex-start', marginVertical: 4 },
  projectLogoPanelImage: { width: '100%', height: '100%' },
  projectBrand: { flexDirection: 'row', flexWrap: 'wrap', alignItems: 'center', gap: 12, minHeight: 76, marginVertical: 4 },
  projectLogoIcon: { width: 56, height: 56 },
  projectTagline: { color: 'rgba(255,255,255,0.85)', fontSize: 14, lineHeight: 22, marginBottom: 16 },
  projectFooter: { flexDirection: 'row', alignItems: 'center', gap: 8, alignSelf: 'flex-start' },
  projectLink: { color: '#fff', fontSize: 14, fontWeight: '700' },

  // STATS
  statsCard: { paddingVertical: 36 },
  statsRow: { flexDirection: 'row', justifyContent: 'space-around', alignItems: 'center', flexWrap: 'wrap', gap: 24 },
  statsRowStacked: { flexDirection: 'column' },
  statItem: { alignItems: 'center', minWidth: 140 },
  statValue: { color: colors.text, fontSize: 56, fontWeight: '900', letterSpacing: -1.5 },
  statLabel: { color: colors.textMuted, fontSize: 13, fontWeight: '600', marginTop: 6, textTransform: 'uppercase' as any, letterSpacing: 1 },

  // BLOG
  blogHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: 16, marginBottom: 12 },
  blogGrid: { flexDirection: 'row', gap: 20, flexWrap: 'wrap' },
  blogGridMobile: { flexDirection: 'column' },
  blogCard: { flex: 1, borderRadius: radii.lg, overflow: 'hidden', backgroundColor: colors.bgCard, borderWidth: 1, borderColor: colors.border, ...(Platform.OS === 'web' ? { transition: 'transform 0.3s ease, border-color 0.3s ease' } as any : {}) },
  blogCover: { height: 160, padding: 16, justifyContent: 'space-between' },
  blogCoverCategory: { color: 'rgba(255,255,255,0.95)', fontSize: 11, fontWeight: '800', letterSpacing: 1.5 },
  blogCoverIcon: { alignSelf: 'flex-end' },
  blogBody: { padding: 20 },
  blogTitle: { color: colors.text, fontSize: 18, fontWeight: '800', lineHeight: 24, marginBottom: 8 },
  blogExcerpt: { color: colors.textMuted, fontSize: 14, lineHeight: 22, marginBottom: 14 },
  blogMeta: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  blogMetaText: { color: colors.textDim, fontSize: 12 },

  // CTA
  ctaSection: { paddingBottom: space.xxxl },
  ctaCard: { paddingVertical: 56, paddingHorizontal: 32, alignItems: 'center', position: 'relative', overflow: 'hidden' },
  ctaTitle: { color: colors.text, fontSize: 44, fontWeight: '900', textAlign: 'center', letterSpacing: -1, lineHeight: 52, maxWidth: 820 },
  ctaTitleGrad: { fontSize: 44, fontWeight: '900', letterSpacing: -1, lineHeight: 52 } as any,
  ctaSub: { color: colors.textMuted, fontSize: 16, lineHeight: 26, textAlign: 'center', maxWidth: 620, marginTop: 18, marginBottom: 28 },
  ctaButtons: { flexDirection: 'row', flexWrap: 'wrap', gap: 12, justifyContent: 'center' },

  // CAREERS TEASER
  careersCard: { padding: 32, gap: 18, overflow: 'hidden' },
  careersIntro: { color: colors.textMuted, fontSize: 15.5, lineHeight: 24, maxWidth: 720 },
  careersGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 14, marginTop: 4 },
  careersGridMobile: { flexDirection: 'column' },
  careerChipCard: {
    flexDirection: 'row', alignItems: 'center', gap: 14,
    paddingHorizontal: 16, paddingVertical: 16,
    borderRadius: radii.md,
    backgroundColor: 'rgba(255,255,255,0.04)',
    borderWidth: 1, borderColor: colors.border,
    ...(Platform.OS === 'web' ? { transition: 'transform 0.2s ease, border-color 0.2s ease' } as any : {}),
  },
  careerChipIcon: { width: 40, height: 40, borderRadius: radii.sm, alignItems: 'center', justifyContent: 'center' },
  featuredCareerChip: { borderColor: 'rgba(34,211,238,0.5)', backgroundColor: 'rgba(34,211,238,0.08)' },
  careerChipTitle: { color: colors.text, fontSize: 15, fontWeight: '800' },
  careerChipSub: { color: colors.textMuted, fontSize: 12.5, marginTop: 2 },
  careersFooter: { flexDirection: 'row', gap: 12, flexWrap: 'wrap', marginTop: 8 },
});
