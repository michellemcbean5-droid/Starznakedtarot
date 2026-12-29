import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Animated,
  Dimensions,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { Colors, Spacing, BorderRadius, Typography, Shadows, Layout } from '@/constants/theme';
import { useAppStore } from '@/store';
import { DAILY_AFFIRMATIONS, DAILY_TAROT_TIPS } from '@/constants/tarotData';
import type { TarotCard } from '@/types';
import { getDailyCard, getDailySeed } from '@/utils/daily';

const { width } = Dimensions.get('window');

export default function HomeScreen() {
  const navigation = useNavigation();
  const user = useAppStore((state) => state.user);
  const dailyCardStreak = useAppStore((state) => state.dailyCardStreak);
  const readings = useAppStore((state) => state.readings);
  const subscriptionTier = useAppStore((state) => state.subscriptionTier);

  const [dailyCard, setDailyCard] = useState<TarotCard | null>(null);
  const [affirmation, setAffirmation] = useState('');
  const [tip, setTip] = useState('');
  const fadeAnim = useState(new Animated.Value(0))[0];

  useEffect(() => {
    // Daily card / affirmation / tip are deterministic per day
    const { card } = getDailyCard();
    const seed = getDailySeed();
    setDailyCard(card);

    setAffirmation(DAILY_AFFIRMATIONS[seed % DAILY_AFFIRMATIONS.length]);
    setTip(DAILY_TAROT_TIPS[seed % DAILY_TAROT_TIPS.length]);

    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 800,
      useNativeDriver: true,
    }).start();
  }, []);

  const recentReadings = readings.slice(0, 3);

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      <Animated.View style={[styles.content, { opacity: fadeAnim }]}>
        {/* Header */}
        <LinearGradient
          colors={[Colors.gradientStart, Colors.gradientMid, Colors.gradientEnd]}
          style={styles.headerGradient}
        >
          <View style={styles.header}>
            <View>
              <Text style={styles.greeting}>
                {user?.name ? `Welcome back, ${user.name}` : 'Welcome to Starz'}
              </Text>
              <Text style={styles.subtitle}>Your cosmic journey awaits</Text>
            </View>
            <View style={styles.streakBadge}>
              <Ionicons name="flame" size={16} color={Colors.accentGold} />
              <Text style={styles.streakText}>
                {dailyCardStreak} {dailyCardStreak === 1 ? 'day' : 'days'}
              </Text>
              <Ionicons
                name="star"
                size={12}
                color={Colors.accentGold}
                style={styles.streakStar}
              />
            </View>
          </View>

          {/* Daily Card */}
          {dailyCard && (
            <TouchableOpacity
              style={styles.dailyCardContainer}
              onPress={() => navigation.navigate('CardDetail', { cardId: dailyCard.id })}
              accessibilityRole="button"
              accessibilityLabel={`Card of the day: ${dailyCard.name}. View details`}
            >
              <Text style={styles.dailyCardLabel}>✨ Card of the Day</Text>
              <View style={styles.dailyCard}>
                <View style={styles.cardPlaceholder}>
                  <Text style={styles.cardPlaceholderText}>{dailyCard.name}</Text>
                </View>
                <View style={styles.dailyCardInfo}>
                  <Text style={styles.dailyCardName}>{dailyCard.name}</Text>
                  <Text style={styles.dailyCardKeywords}>
                    {dailyCard.keywords.join(' • ')}
                  </Text>
                  <Text style={styles.dailyCardMeaning} numberOfLines={2}>
                    {dailyCard.meaningUpright}
                  </Text>
                </View>
              </View>
            </TouchableOpacity>
          )}
        </LinearGradient>

        {/* Quick Actions */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Quick Actions</Text>
          <View style={styles.quickActions}>
            <TouchableOpacity
              style={styles.actionButton}
              onPress={() => navigation.navigate('SpreadSelection')}
              accessibilityRole="button"
              accessibilityLabel="New reading"
            >
              <View style={[styles.actionIcon, { backgroundColor: Colors.primary + '20' }]}>
                <Ionicons name="shuffle" size={24} color={Colors.primaryLight} />
              </View>
              <Text style={styles.actionLabel}>New Reading</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.actionButton}
              onPress={() => navigation.navigate('DailyCard')}
              accessibilityRole="button"
              accessibilityLabel="Daily card"
            >
              <View style={[styles.actionIcon, { backgroundColor: Colors.accentGold + '20' }]}>
                <Ionicons name="sunny" size={24} color={Colors.accentGold} />
              </View>
              <Text style={styles.actionLabel}>Daily Card</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.actionButton}
              onPress={() => navigation.navigate('HoroscopeTab')}
              accessibilityRole="button"
              accessibilityLabel="Horoscope"
            >
              <View style={[styles.actionIcon, { backgroundColor: Colors.accentCyan + '20' }]}>
                <Ionicons name="planet" size={24} color={Colors.accentCyan} />
              </View>
              <Text style={styles.actionLabel}>Horoscope</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.actionButton}
              onPress={() => navigation.navigate('DreamInterpretation')}
              accessibilityRole="button"
              accessibilityLabel="Dream interpretation"
            >
              <View style={[styles.actionIcon, { backgroundColor: Colors.accentRose + '20' }]}>
                <Ionicons name="moon" size={24} color={Colors.accentRose} />
              </View>
              <Text style={styles.actionLabel}>Dreams</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Affirmation */}
        <View style={styles.affirmationCard}>
          <Ionicons name="sparkles" size={20} color={Colors.accentGold} style={styles.affirmationIcon} />
          <Text style={styles.affirmationText}>{`"${affirmation}"`}</Text>
        </View>

        {/* Recent Readings */}
        {recentReadings.length > 0 && (
          <View style={styles.section}>
            <View style={styles.sectionHeader}>
              <Text style={styles.sectionTitle}>Recent Readings</Text>
              <TouchableOpacity onPress={() => navigation.navigate('JournalTab')}>
                <Text style={styles.seeAll}>See All</Text>
              </TouchableOpacity>
            </View>
            {recentReadings.map((reading) => (
              <TouchableOpacity
                key={reading.id}
                style={styles.readingCard}
                onPress={() => navigation.navigate('ReadingResult', { readingId: reading.id })}
              >
                <View style={styles.readingInfo}>
                  <Text style={styles.readingType}>{reading.spreadType}</Text>
                  <Text style={styles.readingDate}>
                    {new Date(reading.timestamp).toLocaleDateString()}
                  </Text>
                </View>
                <View style={styles.readingCards}>
                  {reading.cards.slice(0, 3).map((card) => (
                    <View key={`${reading.id}-${card.id}`} style={styles.miniCard}>
                      <Text style={styles.miniCardText}>{card.name.slice(0, 2)}</Text>
                    </View>
                  ))}
                </View>
                <Ionicons name="chevron-forward" size={20} color={Colors.textMuted} />
              </TouchableOpacity>
            ))}
          </View>
        )}

        {/* Tarot Tip */}
        <View style={styles.tipCard}>
          <View style={styles.tipHeader}>
            <Ionicons name="bulb" size={18} color={Colors.accentGold} />
            <Text style={styles.tipTitle}>Tarot Tip</Text>
          </View>
          <Text style={styles.tipText}>{tip}</Text>
        </View>

        {/* Subscription Banner (for free users) */}
        {subscriptionTier === 'free' && (
          <TouchableOpacity
            style={styles.upgradeBanner}
            onPress={() => navigation.navigate('Subscription')}
            accessibilityRole="button"
            accessibilityLabel="Unlock AI insights. Upgrade your plan"
          >
            <LinearGradient
              colors={[Colors.primaryDark, Colors.primary]}
              style={styles.upgradeGradient}
            >
              <View style={styles.upgradeContent}>
                <Ionicons name="star" size={24} color={Colors.accentGold} />
                <View style={styles.upgradeText}>
                  <Text style={styles.upgradeTitle}>Unlock AI Insights</Text>
                  <Text style={styles.upgradeSubtitle}>Upgrade for personalized readings</Text>
                </View>
                <Ionicons name="arrow-forward" size={20} color={Colors.textPrimary} />
              </View>
            </LinearGradient>
          </TouchableOpacity>
        )}

        <View style={styles.bottomPadding} />
      </Animated.View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  content: {
    paddingBottom: Spacing.xl,
  },
  headerGradient: {
    paddingHorizontal: Layout.screenPadding,
    paddingTop: Spacing.xl + 20,
    paddingBottom: Spacing.xl,
    borderBottomLeftRadius: BorderRadius.xl,
    borderBottomRightRadius: BorderRadius.xl,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: Spacing.lg,
  },
  greeting: {
    ...Typography.h2,
    color: Colors.textPrimary,
    maxWidth: width * 0.6,
  },
  subtitle: {
    ...Typography.body,
    color: Colors.textSecondary,
    marginTop: Spacing.xs,
  },
  streakBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.backgroundElevated,
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
    borderRadius: BorderRadius.full,
    ...Shadows.small,
  },
  streakText: {
    ...Typography.caption,
    color: Colors.accentGold,
    marginLeft: Spacing.xs,
    fontWeight: '600',
  },
  streakStar: {
    marginLeft: Spacing.xs,
  },
  dailyCardContainer: {
    marginTop: Spacing.md,
  },
  dailyCardLabel: {
    ...Typography.caption,
    color: Colors.accentGold,
    marginBottom: Spacing.sm,
    fontWeight: '600',
    letterSpacing: 1,
  },
  dailyCard: {
    flexDirection: 'row',
    backgroundColor: Colors.backgroundElevated,
    borderRadius: BorderRadius.lg,
    padding: Spacing.md,
    ...Shadows.medium,
  },
  cardPlaceholder: {
    width: 80,
    height: 120,
    backgroundColor: Colors.primaryDark,
    borderRadius: BorderRadius.md,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: Colors.primary,
  },
  cardPlaceholderText: {
    ...Typography.caption,
    color: Colors.primaryLight,
    textAlign: 'center',
    padding: Spacing.xs,
  },
  dailyCardInfo: {
    flex: 1,
    marginLeft: Spacing.md,
    justifyContent: 'center',
  },
  dailyCardName: {
    ...Typography.h4,
    color: Colors.textPrimary,
    marginBottom: Spacing.xs,
  },
  dailyCardKeywords: {
    ...Typography.caption,
    color: Colors.primaryLight,
    marginBottom: Spacing.sm,
  },
  dailyCardMeaning: {
    ...Typography.bodySmall,
    color: Colors.textSecondary,
  },
  section: {
    paddingHorizontal: Layout.screenPadding,
    marginTop: Spacing.lg,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: Spacing.md,
  },
  sectionTitle: {
    ...Typography.h3,
    color: Colors.textPrimary,
  },
  seeAll: {
    ...Typography.bodySmall,
    color: Colors.primaryLight,
  },
  quickActions: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  actionButton: {
    alignItems: 'center',
    flex: 1,
  },
  actionIcon: {
    width: 56,
    height: 56,
    borderRadius: BorderRadius.lg,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: Spacing.sm,
  },
  actionLabel: {
    ...Typography.caption,
    color: Colors.textSecondary,
    textAlign: 'center',
  },
  affirmationCard: {
    marginHorizontal: Layout.screenPadding,
    marginTop: Spacing.lg,
    backgroundColor: Colors.backgroundCard,
    borderRadius: BorderRadius.lg,
    padding: Spacing.lg,
    borderLeftWidth: 3,
    borderLeftColor: Colors.accentGold,
    ...Shadows.small,
  },
  affirmationIcon: {
    marginBottom: Spacing.sm,
  },
  affirmationText: {
    ...Typography.body,
    color: Colors.textPrimary,
    fontStyle: 'italic',
    lineHeight: 24,
  },
  readingCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.backgroundCard,
    borderRadius: BorderRadius.md,
    padding: Spacing.md,
    marginBottom: Spacing.sm,
    ...Shadows.small,
  },
  readingInfo: {
    flex: 1,
  },
  readingType: {
    ...Typography.bodySmall,
    color: Colors.textPrimary,
    fontWeight: '600',
    textTransform: 'capitalize',
  },
  readingDate: {
    ...Typography.caption,
    color: Colors.textMuted,
    marginTop: Spacing.xs,
  },
  readingCards: {
    flexDirection: 'row',
    marginRight: Spacing.md,
  },
  miniCard: {
    width: 28,
    height: 40,
    backgroundColor: Colors.primaryDark,
    borderRadius: 4,
    justifyContent: 'center',
    alignItems: 'center',
    marginLeft: -8,
    borderWidth: 1,
    borderColor: Colors.primary,
  },
  miniCardText: {
    ...Typography.caption,
    color: Colors.primaryLight,
    fontSize: 10,
  },
  tipCard: {
    marginHorizontal: Layout.screenPadding,
    marginTop: Spacing.lg,
    backgroundColor: Colors.backgroundCard,
    borderRadius: BorderRadius.lg,
    padding: Spacing.lg,
    ...Shadows.small,
  },
  tipHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: Spacing.sm,
  },
  tipTitle: {
    ...Typography.bodySmall,
    color: Colors.accentGold,
    fontWeight: '600',
    marginLeft: Spacing.sm,
  },
  tipText: {
    ...Typography.bodySmall,
    color: Colors.textSecondary,
    lineHeight: 20,
  },
  upgradeBanner: {
    marginHorizontal: Layout.screenPadding,
    marginTop: Spacing.lg,
    borderRadius: BorderRadius.lg,
    overflow: 'hidden',
    ...Shadows.medium,
  },
  upgradeGradient: {
    padding: Spacing.lg,
  },
  upgradeContent: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  upgradeText: {
    flex: 1,
    marginLeft: Spacing.md,
  },
  upgradeTitle: {
    ...Typography.body,
    color: Colors.textPrimary,
    fontWeight: '600',
  },
  upgradeSubtitle: {
    ...Typography.caption,
    color: Colors.textSecondary,
    marginTop: Spacing.xs,
  },
  bottomPadding: {
    height: Spacing.xxl,
  },
});
