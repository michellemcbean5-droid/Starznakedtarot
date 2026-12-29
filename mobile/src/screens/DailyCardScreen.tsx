import React, { useState, useEffect, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Animated,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import type { RootStackParamList } from '@/navigation';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { Colors, Spacing, BorderRadius, Typography, Shadows, Layout } from '@/constants/theme';
import { useAppStore } from '@/store';
import { canSaveMoreReadings, getUpgradePrompt } from '@/monetization/subscription';
import ListenButton from '@/components/ListenButton';
import UpgradePrompt from '@/components/UpgradePrompt';
import type { TarotCard, TarotReading } from '@/types';
import { getDailyCard } from '@/utils/daily';
import { LoadingSpinner } from '@/components/LoadingSkeleton';

function isSameLocalDay(timestamp: number, date: Date): boolean {
  const d = new Date(timestamp);
  return (
    d.getFullYear() === date.getFullYear() &&
    d.getMonth() === date.getMonth() &&
    d.getDate() === date.getDate()
  );
}

export default function DailyCardScreen() {
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const dailyCardStreak = useAppStore((state) => state.dailyCardStreak);
  const recordDailyCardDraw = useAppStore((state) => state.recordDailyCardDraw);
  const addReading = useAppStore((state) => state.addReading);
  const readings = useAppStore((state) => state.readings);

  const [card, setCard] = useState<TarotCard | null>(null);
  const [isReversed, setIsReversed] = useState(false);
  const [revealed, setRevealed] = useState(false);
  const [savedToJournal, setSavedToJournal] = useState(false);
  const [journalFull, setJournalFull] = useState(false);
  const flipAnim = useState(new Animated.Value(0))[0];
  const hasRecordedRef = useRef(false);

  useEffect(() => {
    const daily = getDailyCard();
    setCard(daily.card);
    setIsReversed(daily.isReversed);

    // If today's card was already drawn earlier, reflect that in the UI.
    const alreadyDrawn = readings.some(
      (r) => r.source === 'daily' && isSameLocalDay(r.timestamp, new Date())
    );
    if (alreadyDrawn) {
      setSavedToJournal(true);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const buildDailyInterpretation = (drawn: TarotCard, reversed: boolean): string => {
    const meaning = reversed ? drawn.meaningReversed : drawn.meaningUpright;
    const orientation = reversed ? 'reversed' : 'upright';
    return (
      `Your card of the day is ${drawn.name}, ${orientation}. ` +
      `Keywords: ${drawn.keywords.join(', ')}. ${meaning} ${drawn.description}`
    );
  };

  const revealCard = () => {
    setRevealed(true);
    Animated.spring(flipAnim, {
      toValue: 1,
      friction: 8,
      tension: 40,
      useNativeDriver: true,
    }).start();

    if (!card || hasRecordedRef.current) return;
    hasRecordedRef.current = true;

    // Count today's draw toward the daily-card streak (persisted in the store).
    recordDailyCardDraw();

    // Save the daily reading to the journal (once per day), respecting the
    // saved-readings limit for the user's tier.
    const alreadySavedToday = readings.some(
      (r) => r.source === 'daily' && isSameLocalDay(r.timestamp, new Date())
    );
    if (alreadySavedToday) {
      setSavedToJournal(true);
      return;
    }
    if (!canSaveMoreReadings()) {
      setJournalFull(true);
      return;
    }

    const reading: TarotReading = {
      id: `daily-${new Date().toDateString()}`,
      timestamp: Date.now(),
      spreadType: 'single',
      cards: [
        {
          ...card,
          position: 0,
          isReversed,
          positionMeaning: 'Card of the Day',
        },
      ],
      interpretation: buildDailyInterpretation(card, isReversed),
      isFavorite: false,
      source: 'daily',
    };
    addReading(reading);
    setSavedToJournal(true);
  };

  const rotateY = flipAnim.interpolate({
    inputRange: [0, 1],
    outputRange: ['0deg', '180deg'],
  });

  if (!card) {
    return (
      <View style={styles.container}>
        <LoadingSpinner />
      </View>
    );
  }

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      <LinearGradient
        colors={[Colors.gradientStart, Colors.gradientMid, Colors.gradientEnd]}
        style={styles.header}
      >
        <Text style={styles.headerTitle}>Daily Card</Text>
        <Text style={styles.headerDate}>{new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })}</Text>
        <View style={styles.streakBadge}>
          <Ionicons name="flame" size={18} color={Colors.accentGold} />
          <Text style={styles.streakText}>
            {dailyCardStreak} {dailyCardStreak === 1 ? 'day' : 'days'}
          </Text>
          <Ionicons name="star" size={14} color={Colors.accentGold} />
          <Text style={styles.streakLabel}>Daily Streak</Text>
        </View>
      </LinearGradient>

      <View style={styles.content}>
        {!revealed ? (
          <TouchableOpacity
            style={styles.cardBack}
            onPress={revealCard}
            accessibilityRole="button"
            accessibilityLabel="Tap to reveal your card of the day"
          >
            <LinearGradient
              colors={[Colors.primaryDark, Colors.primary]}
              style={styles.cardBackGradient}
            >
              <Ionicons name="sparkles" size={48} color={Colors.accentGold} />
              <Text style={styles.cardBackText}>Tap to Reveal</Text>
              <Text style={styles.cardBackSubtext}>Your card of the day awaits</Text>
            </LinearGradient>
          </TouchableOpacity>
        ) : (
          <Animated.View style={[styles.cardContainer, { transform: [{ rotateY }] }]}>
            <View style={styles.cardFront}>
              <View style={styles.cardImage}>
                <Text style={styles.cardImageText}>{card.name}</Text>
              </View>
              <View style={styles.cardBadge}>
                <Text style={styles.cardBadgeText}>
                  {isReversed ? 'Reversed' : 'Upright'}
                </Text>
              </View>
            </View>
          </Animated.View>
        )}

        {revealed && (
          <Animated.View style={{ opacity: flipAnim }}>
            <View style={styles.meaningCard}>
              <Text style={styles.cardName}>{card.name}</Text>
              <Text style={styles.cardKeywords}>{card.keywords.join(' • ')}</Text>

              <View style={styles.meaningSection}>
                <Text style={styles.meaningTitle}>
                  {isReversed ? 'Reversed Meaning' : 'Upright Meaning'}
                </Text>
                <Text style={styles.meaningText}>
                  {isReversed ? card.meaningReversed : card.meaningUpright}
                </Text>
              </View>

              <View style={styles.meaningSection}>
                <Text style={styles.meaningTitle}>Description</Text>
                <Text style={styles.meaningText}>{card.description}</Text>
              </View>

              {card.element && (
                <View style={styles.metaRow}>
                  <View style={styles.metaItem}>
                    <Ionicons name="flame" size={16} color={Colors.accentGold} />
                    <Text style={styles.metaText}>Element: {card.element}</Text>
                  </View>
                  {card.planet && (
                    <View style={styles.metaItem}>
                      <Ionicons name="planet" size={16} color={Colors.accentCyan} />
                      <Text style={styles.metaText}>Planet: {card.planet}</Text>
                    </View>
                  )}
                </View>
              )}

              <View style={styles.listenRow}>
                <ListenButton
                  text={buildDailyInterpretation(card, isReversed)}
                  label="Listen to Your Card"
                  fullWidth
                />
              </View>

              {savedToJournal && (
                <View style={styles.savedRow}>
                  <Ionicons name="book" size={16} color={Colors.success} />
                  <Text style={styles.savedText}>Saved to your Reading Journal</Text>
                  <TouchableOpacity
                    onPress={() =>
                      navigation.navigate('MainTabs', { screen: 'JournalTab' })
                    }
                  >
                    <Text style={styles.viewJournalText}>View Journal</Text>
                  </TouchableOpacity>
                </View>
              )}

              <TouchableOpacity
                style={styles.actionButton}
                onPress={() => navigation.navigate('CardDetail', { cardId: card.id })}
                accessibilityRole="button"
                accessibilityLabel={`View full details for ${card.name}`}
              >
                <Text style={styles.actionButtonText}>Full Card Details</Text>
                <Ionicons name="arrow-forward" size={18} color={Colors.textPrimary} />
              </TouchableOpacity>
            </View>

            {journalFull &&
              (() => {
                const prompt = getUpgradePrompt('reading');
                return (
                  <UpgradePrompt
                    title={prompt.title}
                    message={`${prompt.message} Today's card could not be added to your journal because it is full.`}
                    cta={prompt.cta}
                    onUpgrade={() => navigation.navigate('Subscription')}
                  />
                );
              })()}
          </Animated.View>
        )}
      </View>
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
  streakBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.backgroundElevated,
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
    borderRadius: BorderRadius.full,
    marginTop: Spacing.md,
    ...Shadows.small,
  },
  streakText: {
    ...Typography.bodySmall,
    color: Colors.accentGold,
    fontWeight: '700',
    marginLeft: Spacing.xs,
    marginRight: Spacing.xs,
  },
  streakLabel: {
    ...Typography.caption,
    color: Colors.textSecondary,
    marginLeft: Spacing.xs,
    fontWeight: '600',
  },
  listenRow: {
    marginBottom: Spacing.lg,
  },
  savedRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: Spacing.lg,
  },
  savedText: {
    ...Typography.bodySmall,
    color: Colors.success,
    marginLeft: Spacing.xs,
    flex: 1,
  },
  viewJournalText: {
    ...Typography.bodySmall,
    color: Colors.primaryLight,
    fontWeight: '600',
  },
  content: {
    padding: Layout.screenPadding,
    alignItems: 'center',
  },
  cardBack: {
    width: 220,
    height: 340,
    borderRadius: BorderRadius.lg,
    overflow: 'hidden',
    ...Shadows.large,
    marginVertical: Spacing.xl,
  },
  cardBackGradient: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: Spacing.lg,
  },
  cardBackText: {
    ...Typography.h3,
    color: Colors.textPrimary,
    marginTop: Spacing.md,
  },
  cardBackSubtext: {
    ...Typography.bodySmall,
    color: Colors.textSecondary,
    marginTop: Spacing.xs,
  },
  cardContainer: {
    width: 220,
    height: 340,
    marginVertical: Spacing.xl,
  },
  cardFront: {
    width: 220,
    height: 340,
    backgroundColor: Colors.backgroundElevated,
    borderRadius: BorderRadius.lg,
    borderWidth: 2,
    borderColor: Colors.primary,
    overflow: 'hidden',
    ...Shadows.large,
  },
  cardImage: {
    flex: 1,
    backgroundColor: Colors.primaryDark,
    justifyContent: 'center',
    alignItems: 'center',
  },
  cardImageText: {
    ...Typography.h3,
    color: Colors.primaryLight,
    textAlign: 'center',
    padding: Spacing.md,
  },
  cardBadge: {
    position: 'absolute',
    top: Spacing.md,
    right: Spacing.md,
    backgroundColor: Colors.backgroundElevated,
    paddingHorizontal: Spacing.sm,
    paddingVertical: Spacing.xs,
    borderRadius: BorderRadius.sm,
  },
  cardBadgeText: {
    ...Typography.caption,
    color: Colors.accentGold,
    fontWeight: '600',
  },
  meaningCard: {
    width: '100%',
    backgroundColor: Colors.backgroundCard,
    borderRadius: BorderRadius.lg,
    padding: Spacing.lg,
    ...Shadows.medium,
  },
  cardName: {
    ...Typography.h2,
    color: Colors.textPrimary,
    textAlign: 'center',
  },
  cardKeywords: {
    ...Typography.caption,
    color: Colors.primaryLight,
    textAlign: 'center',
    marginTop: Spacing.xs,
    marginBottom: Spacing.lg,
  },
  meaningSection: {
    marginBottom: Spacing.lg,
  },
  meaningTitle: {
    ...Typography.h4,
    color: Colors.accentGold,
    marginBottom: Spacing.sm,
  },
  meaningText: {
    ...Typography.body,
    color: Colors.textSecondary,
    lineHeight: 24,
  },
  metaRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginBottom: Spacing.lg,
    paddingTop: Spacing.md,
    borderTopWidth: 1,
    borderTopColor: Colors.border,
  },
  metaItem: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  metaText: {
    ...Typography.caption,
    color: Colors.textSecondary,
    marginLeft: Spacing.xs,
  },
  actionButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: Colors.primary,
    paddingVertical: Spacing.md,
    borderRadius: BorderRadius.md,
    ...Shadows.small,
  },
  actionButtonText: {
    ...Typography.button,
    color: Colors.textPrimary,
    marginRight: Spacing.sm,
  },
});
