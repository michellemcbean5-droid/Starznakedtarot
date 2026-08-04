import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Dimensions,
} from 'react-native';
import { useAppNavigation } from '@/navigation';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { Colors, Spacing, BorderRadius, Typography, Shadows, Layout } from '@/constants/theme';
import { useAppStore } from '@/store';
import { HOROSCOPE_TEMPLATES, ZODIAC_SIGNS } from '@/constants/tarotData';
import { generateHoroscopeInsight } from '@/ai/huggingface';
import type { DailyHoroscope } from '@/types';

const { width } = Dimensions.get('window');

const ZODIAC_DATA: Record<string, { symbol: string; dates: string; element: string }> = {
  Aries: { symbol: '♈', dates: 'Mar 21 - Apr 19', element: 'Fire' },
  Taurus: { symbol: '♉', dates: 'Apr 20 - May 20', element: 'Earth' },
  Gemini: { symbol: '♊', dates: 'May 21 - Jun 20', element: 'Air' },
  Cancer: { symbol: '♋', dates: 'Jun 21 - Jul 22', element: 'Water' },
  Leo: { symbol: '♌', dates: 'Jul 23 - Aug 22', element: 'Fire' },
  Virgo: { symbol: '♍', dates: 'Aug 23 - Sep 22', element: 'Earth' },
  Libra: { symbol: '♎', dates: 'Sep 23 - Oct 22', element: 'Air' },
  Scorpio: { symbol: '♏', dates: 'Oct 23 - Nov 21', element: 'Water' },
  Sagittarius: { symbol: '♐', dates: 'Nov 22 - Dec 21', element: 'Fire' },
  Capricorn: { symbol: '♑', dates: 'Dec 22 - Jan 19', element: 'Earth' },
  Aquarius: { symbol: '♒', dates: 'Jan 20 - Feb 18', element: 'Air' },
  Pisces: { symbol: '♓', dates: 'Feb 19 - Mar 20', element: 'Water' },
};

export default function HoroscopeScreen() {
  const navigation = useAppNavigation();
  const user = useAppStore((state) => state.user);
  const [selectedSign, setSelectedSign] = useState(user?.zodiacSign || 'Aries');
  const [activeTab, setActiveTab] = useState<'overview' | 'love' | 'career' | 'health'>('overview');
  const [horoscope, setHoroscope] = useState<DailyHoroscope | null>(null);
  const [aiInsight, setAiInsight] = useState('');
  const [loading, setLoading] = useState(false);

  const today = new Date().toISOString().split('T')[0];

  useEffect(() => {
    loadHoroscope();
  }, [selectedSign]);

  const loadHoroscope = async () => {
    setLoading(true);
    const template = HOROSCOPE_TEMPLATES[selectedSign];
    if (template) {
      const dailyHoroscope: DailyHoroscope = {
        ...template,
        date: today,
      };
      setHoroscope(dailyHoroscope);

      // Generate AI insight
      try {
        const focusParam = activeTab === 'overview' ? 'general' : activeTab;
        const insight = await generateHoroscopeInsight(selectedSign, focusParam);
        setAiInsight(insight);
      } catch {
        setAiInsight('');
      }
    }
    setLoading(false);
  };

  const getTabContent = () => {
    if (!horoscope) return '';
    switch (activeTab) {
      case 'overview': return horoscope.overview;
      case 'love': return horoscope.love;
      case 'career': return horoscope.career;
      case 'health': return horoscope.health;
      default: return horoscope.overview;
    }
  };

  const zodiacData = ZODIAC_DATA[selectedSign];

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      {/* Header */}
      <LinearGradient
        colors={[Colors.gradientStart, Colors.gradientMid, Colors.gradientEnd]}
        style={styles.header}
      >
        <Text style={styles.headerTitle}>Daily Horoscope</Text>
        <Text style={styles.headerDate}>
          {new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })}
        </Text>
      </LinearGradient>

      {/* Zodiac Selector */}
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        style={styles.zodiacSelector}
        contentContainerStyle={styles.zodiacSelectorContent}
      >
        {ZODIAC_SIGNS.map((sign) => {
          const isSelected = sign === selectedSign;
          const data = ZODIAC_DATA[sign];
          return (
            <TouchableOpacity
              key={sign}
              style={[styles.zodiacButton, isSelected && styles.zodiacButtonSelected]}
              onPress={() => setSelectedSign(sign)}
            >
              <Text style={[styles.zodiacSymbol, isSelected && styles.zodiacSymbolSelected]}>
                {data?.symbol}
              </Text>
              <Text style={[styles.zodiacName, isSelected && styles.zodiacNameSelected]}>
                {sign}
              </Text>
            </TouchableOpacity>
          );
        })}
      </ScrollView>

      {/* Selected Sign Info */}
      <View style={styles.signInfo}>
        <Text style={styles.signSymbol}>{zodiacData?.symbol}</Text>
        <View>
          <Text style={styles.signName}>{selectedSign}</Text>
          <Text style={styles.signMeta}>
            {zodiacData?.dates} • {zodiacData?.element} Element
          </Text>
        </View>
      </View>

      {/* Lucky Info */}
      {horoscope && (
        <View style={styles.luckyRow}>
          <View style={styles.luckyItem}>
            <Ionicons name="color-palette" size={18} color={Colors.accentRose} />
            <Text style={styles.luckyLabel}>Lucky Color</Text>
            <Text style={styles.luckyValue}>{horoscope.luckyColor}</Text>
          </View>
          <View style={styles.luckyItem}>
            <Ionicons name="stats-chart" size={18} color={Colors.accentGold} />
            <Text style={styles.luckyLabel}>Lucky Number</Text>
            <Text style={styles.luckyValue}>{horoscope.luckyNumber}</Text>
          </View>
          <View style={styles.luckyItem}>
            <Ionicons name="heart" size={18} color={Colors.accentCyan} />
            <Text style={styles.luckyLabel}>Compatibility</Text>
            <Text style={styles.luckyValue}>{horoscope.compatibility}</Text>
          </View>
        </View>
      )}

      {/* Tabs */}
      <View style={styles.tabsContainer}>
        {(['overview', 'love', 'career', 'health'] as const).map((tab) => (
          <TouchableOpacity
            key={tab}
            style={[styles.tab, activeTab === tab && styles.tabActive]}
            onPress={() => setActiveTab(tab)}
          >
            <Text style={[styles.tabText, activeTab === tab && styles.tabTextActive]}>
              {tab.charAt(0).toUpperCase() + tab.slice(1)}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* Content */}
      <View style={styles.contentCard}>
        <Text style={styles.contentText}>{getTabContent()}</Text>
      </View>

      {/* AI Insight */}
      {aiInsight && (
        <View style={styles.aiCard}>
          <View style={styles.aiHeader}>
            <Ionicons name="sparkles" size={18} color={Colors.primaryLight} />
            <Text style={styles.aiTitle}>AI Cosmic Insight</Text>
          </View>
          <Text style={styles.aiText}>{aiInsight}</Text>
        </View>
      )}

      {/* Compatibility Link */}
      <TouchableOpacity
        style={styles.compatibilityButton}
        onPress={() => navigation.navigate('Compatibility')}
      >
        <Ionicons name="git-compare" size={20} color={Colors.primaryLight} />
        <Text style={styles.compatibilityText}>Check Compatibility</Text>
        <Ionicons name="arrow-forward" size={18} color={Colors.textMuted} />
      </TouchableOpacity>

      <View style={styles.bottomPadding} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  header: {
    paddingHorizontal: Layout.screenPadding,
    paddingTop: Spacing.xl + 20,
    paddingBottom: Spacing.xl,
    alignItems: 'center',
  },
  headerTitle: {
    ...Typography.h1,
    color: Colors.textPrimary,
  },
  headerDate: {
    ...Typography.body,
    color: Colors.textSecondary,
    marginTop: Spacing.xs,
  },
  zodiacSelector: {
    marginTop: Spacing.lg,
    marginBottom: Spacing.md,
  },
  zodiacSelectorContent: {
    paddingHorizontal: Layout.screenPadding,
  },
  zodiacButton: {
    alignItems: 'center',
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
    marginRight: Spacing.sm,
    borderRadius: BorderRadius.lg,
    backgroundColor: Colors.backgroundCard,
    borderWidth: 1,
    borderColor: Colors.border,
    minWidth: 64,
  },
  zodiacButtonSelected: {
    backgroundColor: Colors.primary,
    borderColor: Colors.primary,
  },
  zodiacSymbol: {
    fontSize: 24,
    marginBottom: Spacing.xs,
  },
  zodiacSymbolSelected: {
    color: Colors.textPrimary,
  },
  zodiacName: {
    ...Typography.caption,
    color: Colors.textSecondary,
    fontWeight: '500',
  },
  zodiacNameSelected: {
    color: Colors.textPrimary,
    fontWeight: '600',
  },
  signInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: Layout.screenPadding,
    marginBottom: Spacing.lg,
  },
  signSymbol: {
    fontSize: 48,
    marginRight: Spacing.md,
  },
  signName: {
    ...Typography.h2,
    color: Colors.textPrimary,
  },
  signMeta: {
    ...Typography.caption,
    color: Colors.textSecondary,
    marginTop: Spacing.xs,
  },
  luckyRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingHorizontal: Layout.screenPadding,
    marginBottom: Spacing.lg,
  },
  luckyItem: {
    alignItems: 'center',
    backgroundColor: Colors.backgroundCard,
    borderRadius: BorderRadius.lg,
    padding: Spacing.md,
    flex: 1,
    marginHorizontal: Spacing.xs,
    ...Shadows.small,
  },
  luckyLabel: {
    ...Typography.caption,
    color: Colors.textMuted,
    marginTop: Spacing.xs,
  },
  luckyValue: {
    ...Typography.bodySmall,
    color: Colors.textPrimary,
    fontWeight: '600',
    marginTop: 2,
  },
  tabsContainer: {
    flexDirection: 'row',
    paddingHorizontal: Layout.screenPadding,
    marginBottom: Spacing.md,
  },
  tab: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: Spacing.md,
    borderBottomWidth: 2,
    borderBottomColor: Colors.border,
  },
  tabActive: {
    borderBottomColor: Colors.primary,
  },
  tabText: {
    ...Typography.bodySmall,
    color: Colors.textMuted,
    fontWeight: '500',
  },
  tabTextActive: {
    color: Colors.primaryLight,
    fontWeight: '600',
  },
  contentCard: {
    marginHorizontal: Layout.screenPadding,
    backgroundColor: Colors.backgroundCard,
    borderRadius: BorderRadius.lg,
    padding: Spacing.lg,
    ...Shadows.medium,
  },
  contentText: {
    ...Typography.body,
    color: Colors.textSecondary,
    lineHeight: 24,
  },
  aiCard: {
    marginHorizontal: Layout.screenPadding,
    marginTop: Spacing.lg,
    backgroundColor: Colors.backgroundCard,
    borderRadius: BorderRadius.lg,
    padding: Spacing.lg,
    borderLeftWidth: 3,
    borderLeftColor: Colors.primary,
    ...Shadows.small,
  },
  aiHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: Spacing.sm,
  },
  aiTitle: {
    ...Typography.h4,
    color: Colors.primaryLight,
    marginLeft: Spacing.sm,
  },
  aiText: {
    ...Typography.body,
    color: Colors.textSecondary,
    lineHeight: 24,
  },
  compatibilityButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginHorizontal: Layout.screenPadding,
    marginTop: Spacing.lg,
    backgroundColor: Colors.backgroundCard,
    borderRadius: BorderRadius.lg,
    padding: Spacing.lg,
    ...Shadows.small,
  },
  compatibilityText: {
    ...Typography.body,
    color: Colors.textPrimary,
    fontWeight: '600',
    flex: 1,
    marginLeft: Spacing.md,
  },
  bottomPadding: {
    height: Spacing.xxl,
  },
});
