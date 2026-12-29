import React, { useState, useEffect, useCallback, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Animated,
  Vibration,
  Share,
  Alert,
} from 'react-native';
import { useNavigation, useRoute } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import type { RootStackParamList } from '@/navigation';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { Colors, Spacing, BorderRadius, Typography, Shadows, Layout } from '@/constants/theme';
import { TAROT_DECK, SPREAD_CONFIGS } from '@/constants/tarotData';
import { useAppStore } from '@/store';
import { generateTarotInterpretation } from '@/ai/huggingface';
import type { DrawnCard, TarotReading, SpreadType } from '@/types';
import { canSaveMoreReadings, getUpgradePrompt } from '@/monetization/subscription';
import { sendReadingSavedNotification } from '@/services/notifications';
import { shuffleArray } from '@/utils/daily';
import ListenButton from '@/components/ListenButton';
import UpgradePrompt from '@/components/UpgradePrompt';

export default function NewReadingScreen() {
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const route = useRoute();
  const { spreadType, question, mood } = route.params as {
    spreadType: SpreadType;
    question?: string;
    mood?: string;
  };

  const addReading = useAppStore((state) => state.addReading);
  const updateReading = useAppStore((state) => state.updateReading);
  const [cards, setCards] = useState<DrawnCard[]>([]);
  const [currentCardIndex, setCurrentCardIndex] = useState(0);
  const [isRevealing, setIsRevealing] = useState(false);
  const [interpretation, setInterpretation] = useState('');
  const [aiInterpretation, setAiInterpretation] = useState('');
  const [isGeneratingAI, setIsGeneratingAI] = useState(false);
  const [readingComplete, setReadingComplete] = useState(false);
  const [saved, setSaved] = useState(false);
  const [journalFull, setJournalFull] = useState(false);
  const savedReadingIdRef = useRef<string | null>(null);

  const spreadConfig = SPREAD_CONFIGS.find((s) => s.type === spreadType);
  const cardCount = spreadConfig?.cardCount || 1;

  const fadeAnim = useState(new Animated.Value(0))[0];
  const scaleAnim = useState(new Animated.Value(0.8))[0];

  const shuffleDeck = useCallback(() => {
    const shuffled = shuffleArray(TAROT_DECK);
    const selected = shuffled.slice(0, cardCount);

    const drawnCards: DrawnCard[] = selected.map((card, index) => ({
      ...card,
      position: index,
      isReversed: Math.random() < 0.15, // 15% chance of reversed
      positionMeaning: spreadConfig?.positions[index] || 'General',
    }));

    setCards(drawnCards);
    setCurrentCardIndex(0);
    setIsRevealing(true);
    setReadingComplete(false);
    setSaved(false);
    setJournalFull(false);
    savedReadingIdRef.current = null;
    setInterpretation('');
    setAiInterpretation('');

    Vibration.vibrate(50);
  }, [cardCount, spreadConfig]);

  useEffect(() => {
    shuffleDeck();
  }, [shuffleDeck]);

  // Animate each newly revealed card in. Previously fadeAnim stayed at 0
  // until the reading completed, leaving the current card invisible.
  useEffect(() => {
    if (!isRevealing) return;
    fadeAnim.setValue(0);
    scaleAnim.setValue(0.8);
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 400,
        useNativeDriver: true,
      }),
      Animated.spring(scaleAnim, {
        toValue: 1,
        friction: 8,
        tension: 40,
        useNativeDriver: true,
      }),
    ]).start();
  }, [currentCardIndex, isRevealing, fadeAnim, scaleAnim]);

  const revealNextCard = () => {
    if (currentCardIndex < cards.length - 1) {
      setCurrentCardIndex((prev) => prev + 1);
      Vibration.vibrate(30);
    } else {
      completeReading();
    }
  };

  /**
   * Save the completed reading to the journal. Respects the saved-readings
   * limit for the user's tier (canSaveMoreReadings); when the journal is full
   * the reading is not saved and the UI surfaces an UpgradePrompt instead.
   * If the reading was already saved, a late-arriving AI interpretation is
   * merged into the saved entry.
   */
  const persistReading = (localInterp: string, aiInterp?: string): boolean => {
    if (savedReadingIdRef.current) {
      if (aiInterp) {
        updateReading(savedReadingIdRef.current, { aiInterpretation: aiInterp });
      }
      return true;
    }

    if (!canSaveMoreReadings()) {
      setJournalFull(true);
      return false;
    }

    const reading: TarotReading = {
      id: `reading-${Date.now()}`,
      timestamp: Date.now(),
      spreadType,
      cards,
      interpretation: localInterp,
      aiInterpretation: aiInterp || undefined,
      question,
      mood,
      isFavorite: false,
      source: 'spread',
    };

    addReading(reading);
    savedReadingIdRef.current = reading.id;
    setSaved(true);
    setJournalFull(false);
    sendReadingSavedNotification();
    return true;
  };

  const completeReading = async () => {
    setIsRevealing(false);
    setReadingComplete(true);

    // Generate local interpretation
    const localInterp = generateLocalInterpretation(cards, question, mood);
    setInterpretation(localInterp);

    // Restart the fade so the interpretation panel animates in
    // (card views no longer consume fadeAnim once revealing is done).
    fadeAnim.setValue(0);
    scaleAnim.setValue(0.8);

    // Every completed reading is saved to the journal automatically.
    persistReading(localInterp);

    // Generate AI interpretation
    setIsGeneratingAI(true);
    try {
      const aiResult = await generateTarotInterpretation(
        cards.map((c) => ({
          name: c.name,
          isReversed: c.isReversed,
          positionMeaning: c.positionMeaning,
        })),
        question,
        mood
      );
      setAiInterpretation(aiResult);
      // Merge the AI insight into the journal entry saved above.
      if (aiResult) {
        persistReading(localInterp, aiResult);
      }
    } catch (error) {
      console.warn('AI interpretation failed:', error);
    } finally {
      setIsGeneratingAI(false);
    }

    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 600,
        useNativeDriver: true,
      }),
      Animated.spring(scaleAnim, {
        toValue: 1,
        friction: 8,
        tension: 40,
        useNativeDriver: true,
      }),
    ]).start();
  };

  const saveReading = () => {
    // Readings auto-save on completion; this covers the case where the
    // journal was full at completion time and space has since freed up.
    persistReading(interpretation, aiInterpretation || undefined);
  };

  const shareReading = async () => {
    try {
      const cardLines = cards
        .map(
          (c) =>
            `${c.positionMeaning}: ${c.name}${c.isReversed ? ' (Reversed)' : ''}`
        )
        .join('\n');
      await Share.share({
        message: `My ${spreadConfig?.name || 'tarot'} reading from Starz Naked Tarot:\n\n${cardLines}\n\n${interpretation}`,
        title: 'My Tarot Reading',
      });
    } catch (error) {
      console.warn('Share failed:', error);
    }
  };

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>{spreadConfig?.name || 'Reading'}</Text>
        <Text style={styles.headerSubtitle}>
          {isRevealing
            ? `Card ${currentCardIndex + 1} of ${cardCount}`
            : readingComplete
            ? 'Reading Complete'
            : 'Shuffling...'}
        </Text>
      </View>

      {/* Progress Bar */}
      {isRevealing && (
        <View style={styles.progressContainer}>
          <View style={styles.progressBar}>
            <View
              style={[
                styles.progressFill,
                { width: `${((currentCardIndex + 1) / cardCount) * 100}%` },
              ]}
            />
          </View>
        </View>
      )}

      {/* Cards Display */}
      <View style={styles.cardsContainer}>
        {cards.slice(0, currentCardIndex + 1).map((card, index) => (
          <Animated.View
            key={card.id}
            style={[
              styles.cardWrapper,
              index === currentCardIndex && isRevealing && {
                opacity: fadeAnim,
                transform: [{ scale: scaleAnim }],
              },
            ]}
          >
            <View style={styles.cardPosition}>
              <Text style={styles.positionText}>{card.positionMeaning}</Text>
            </View>
            <View
              style={[
                styles.card,
                card.isReversed && styles.cardReversed,
              ]}
            >
              <LinearGradient
                colors={[Colors.primaryDark, Colors.primary]}
                style={styles.cardGradient}
              >
                <Text style={styles.cardName}>{card.name}</Text>
                <Text style={styles.cardOrientation}>
                  {card.isReversed ? 'Reversed' : 'Upright'}
                </Text>
              </LinearGradient>
            </View>
            <View style={styles.cardKeywords}>
              {card.keywords.slice(0, 3).map((kw, i) => (
                <View key={i} style={styles.keywordTag}>
                  <Text style={styles.keywordText}>{kw}</Text>
                </View>
              ))}
            </View>
          </Animated.View>
        ))}
      </View>

      {/* Reveal Button */}
      {isRevealing && (
        <TouchableOpacity
          style={styles.revealButton}
          onPress={revealNextCard}
          accessibilityRole="button"
          accessibilityLabel={
            currentCardIndex < cards.length - 1 ? 'Reveal next card' : 'Complete reading'
          }
        >
          <Text style={styles.revealButtonText}>
            {currentCardIndex < cards.length - 1 ? 'Reveal Next Card' : 'Complete Reading'}
          </Text>
          <Ionicons
            name={currentCardIndex < cards.length - 1 ? 'eye' : 'checkmark'}
            size={20}
            color={Colors.textPrimary}
          />
        </TouchableOpacity>
      )}

      {/* Interpretation */}
      {readingComplete && (
        <Animated.View style={[styles.interpretationContainer, { opacity: fadeAnim }]}>
          <View style={styles.interpretationCard}>
            <View style={styles.interpretationHeader}>
              <Ionicons name="sparkles" size={20} color={Colors.accentGold} />
              <Text style={styles.interpretationTitle}>Your Reading</Text>
            </View>

            {question && (
              <View style={styles.questionBox}>
                <Text style={styles.questionLabel}>Your Question:</Text>
                <Text style={styles.questionText}>{question}</Text>
              </View>
            )}

            <Text style={styles.interpretationText}>{interpretation}</Text>

            {isGeneratingAI ? (
              <View style={styles.aiLoading}>
                <Ionicons name="refresh" size={20} color={Colors.primaryLight} />
                <Text style={styles.aiLoadingText}>Generating AI insights...</Text>
              </View>
            ) : aiInterpretation ? (
              <View style={styles.aiSection}>
                <View style={styles.aiHeader}>
                  <Ionicons name="bulb" size={18} color={Colors.primaryLight} />
                  <Text style={styles.aiTitle}>AI-Powered Insight</Text>
                </View>
                <Text style={styles.aiText}>{aiInterpretation}</Text>
              </View>
            ) : null}
          </View>

          {/* Listen — voice-read the reading aloud */}
          <View style={styles.listenRow}>
            <ListenButton
              text={[interpretation, aiInterpretation]}
              label="Listen to Your Reading"
              fullWidth
            />
          </View>

          {/* Action Buttons */}
          <View style={styles.actionButtons}>
            <TouchableOpacity
              style={[styles.actionButton, saved && styles.actionButtonDisabled]}
              onPress={saveReading}
              disabled={saved}
            >
              <Ionicons
                name={saved ? 'checkmark' : 'bookmark'}
                size={20}
                color={Colors.textPrimary}
              />
              <Text style={styles.actionButtonText}>
                {saved ? 'Saved' : 'Save Reading'}
              </Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.actionButton} onPress={shareReading}>
              <Ionicons name="share-outline" size={20} color={Colors.textPrimary} />
              <Text style={styles.actionButtonText}>Share</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[styles.actionButton, styles.primaryAction]}
              onPress={() => navigation.navigate('MainTabs')}
            >
              <Ionicons name="home" size={20} color={Colors.textPrimary} />
              <Text style={styles.actionButtonText}>Home</Text>
            </TouchableOpacity>
          </View>

          {/* Journal full — saving is gated by the tier's saved-readings limit */}
          {journalFull && !saved &&
            (() => {
              const prompt = getUpgradePrompt('reading');
              return (
                <UpgradePrompt
                  title={prompt.title}
                  message={`${prompt.message} This reading could not be saved because your journal is full.`}
                  cta={prompt.cta}
                  onUpgrade={() => navigation.navigate('Subscription')}
                />
              );
            })()}
        </Animated.View>
      )}

      <View style={styles.bottomPadding} />
    </ScrollView>
  );
}

function generateLocalInterpretation(
  cards: DrawnCard[],
  question?: string,
  mood?: string
): string {
  const moodPrefix = mood
    ? `I sense you are feeling ${mood} today. The cards reflect this energy. `
    : '';

  const cardDescriptions = cards.map((card) => {
    const direction = card.isReversed ? 'reversed' : 'upright';
    return `The ${card.name} in the ${direction} position at "${card.positionMeaning}" suggests a significant energy at play. ${card.isReversed ? 'This reversed position invites you to look inward and examine what may be blocked or hidden.' : 'This upright position illuminates the external forces and opportunities surrounding you.'}`;
  });

  const connection = cards.length > 1
    ? `\n\nTogether, these cards weave a story of ${cards.map((c) => c.name).join(' → ')}. The progression reveals a journey from ${cards[0].positionMeaning.toLowerCase()} toward ${cards[cards.length - 1].positionMeaning.toLowerCase()}.`
    : '';

  const questionContext = question
    ? `\n\nRegarding your question about "${question}", the cards encourage you to trust the process and remain open to unexpected insights.`
    : '';

  const affirmation = `\n\n✨ Affirmation: I trust the wisdom of the universe and embrace the journey ahead with an open heart and clear mind. ✨`;

  return `${moodPrefix}${cardDescriptions.join('\n\n')}${connection}${questionContext}${affirmation}`;
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  header: {
    paddingHorizontal: Layout.screenPadding,
    paddingTop: Spacing.xl + 20,
    paddingBottom: Spacing.lg,
    alignItems: 'center',
  },
  headerTitle: {
    ...Typography.h1,
    color: Colors.textPrimary,
  },
  headerSubtitle: {
    ...Typography.body,
    color: Colors.textSecondary,
    marginTop: Spacing.xs,
  },
  progressContainer: {
    paddingHorizontal: Layout.screenPadding,
    marginBottom: Spacing.lg,
  },
  progressBar: {
    height: 4,
    backgroundColor: Colors.border,
    borderRadius: BorderRadius.full,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    backgroundColor: Colors.primary,
    borderRadius: BorderRadius.full,
  },
  cardsContainer: {
    paddingHorizontal: Layout.screenPadding,
  },
  cardWrapper: {
    marginBottom: Spacing.lg,
  },
  cardPosition: {
    marginBottom: Spacing.sm,
  },
  positionText: {
    ...Typography.caption,
    color: Colors.primaryLight,
    fontWeight: '600',
    textTransform: 'uppercase',
    letterSpacing: 1,
  },
  card: {
    borderRadius: BorderRadius.lg,
    overflow: 'hidden',
    ...Shadows.medium,
  },
  cardReversed: {
    transform: [{ rotate: '180deg' }],
  },
  cardGradient: {
    padding: Spacing.xl,
    alignItems: 'center',
    minHeight: 200,
    justifyContent: 'center',
  },
  cardName: {
    ...Typography.h2,
    color: Colors.textPrimary,
    textAlign: 'center',
  },
  cardOrientation: {
    ...Typography.caption,
    color: Colors.textSecondary,
    marginTop: Spacing.sm,
  },
  cardKeywords: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginTop: Spacing.sm,
  },
  keywordTag: {
    backgroundColor: Colors.primaryDark + '40',
    paddingHorizontal: Spacing.sm,
    paddingVertical: Spacing.xs,
    borderRadius: BorderRadius.sm,
    marginRight: Spacing.xs,
    marginBottom: Spacing.xs,
  },
  keywordText: {
    ...Typography.caption,
    color: Colors.primaryLight,
  },
  revealButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: Colors.primary,
    marginHorizontal: Layout.screenPadding,
    marginTop: Spacing.lg,
    paddingVertical: Spacing.lg,
    borderRadius: BorderRadius.lg,
    ...Shadows.medium,
  },
  revealButtonText: {
    ...Typography.button,
    color: Colors.textPrimary,
    marginRight: Spacing.sm,
  },
  interpretationContainer: {
    paddingHorizontal: Layout.screenPadding,
    marginTop: Spacing.xl,
  },
  interpretationCard: {
    backgroundColor: Colors.backgroundCard,
    borderRadius: BorderRadius.lg,
    padding: Spacing.lg,
    ...Shadows.medium,
  },
  interpretationHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: Spacing.lg,
  },
  interpretationTitle: {
    ...Typography.h3,
    color: Colors.accentGold,
    marginLeft: Spacing.sm,
  },
  questionBox: {
    backgroundColor: Colors.backgroundElevated,
    borderRadius: BorderRadius.md,
    padding: Spacing.md,
    marginBottom: Spacing.lg,
    borderLeftWidth: 3,
    borderLeftColor: Colors.primary,
  },
  questionLabel: {
    ...Typography.caption,
    color: Colors.textMuted,
    marginBottom: Spacing.xs,
  },
  questionText: {
    ...Typography.body,
    color: Colors.textPrimary,
    fontStyle: 'italic',
  },
  interpretationText: {
    ...Typography.body,
    color: Colors.textSecondary,
    lineHeight: 24,
  },
  aiLoading: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: Spacing.lg,
    padding: Spacing.md,
  },
  aiLoadingText: {
    ...Typography.bodySmall,
    color: Colors.primaryLight,
    marginLeft: Spacing.sm,
  },
  aiSection: {
    marginTop: Spacing.lg,
    paddingTop: Spacing.lg,
    borderTopWidth: 1,
    borderTopColor: Colors.border,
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
  listenRow: {
    marginTop: Spacing.lg,
  },
  actionButtons: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: Spacing.lg,
  },
  actionButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: Colors.backgroundElevated,
    paddingVertical: Spacing.md,
    paddingHorizontal: Spacing.lg,
    borderRadius: BorderRadius.md,
    flex: 1,
    marginHorizontal: Spacing.xs,
    ...Shadows.small,
  },
  actionButtonDisabled: {
    opacity: 0.6,
  },
  primaryAction: {
    backgroundColor: Colors.primary,
  },
  actionButtonText: {
    ...Typography.bodySmall,
    color: Colors.textPrimary,
    marginLeft: Spacing.xs,
    fontWeight: '600',
  },
  bottomPadding: {
    height: Spacing.xxl,
  },
});
