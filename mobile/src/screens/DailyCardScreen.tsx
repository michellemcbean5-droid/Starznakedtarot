import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Animated,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { Colors, Spacing, BorderRadius, Typography, Shadows, Layout } from '@/constants/theme';
import type { TarotCard } from '@/types';
import { getDailyCard } from '@/utils/daily';
import { LoadingSpinner } from '@/components/LoadingSkeleton';

export default function DailyCardScreen() {
  const navigation = useNavigation();
  const [card, setCard] = useState<TarotCard | null>(null);
  const [isReversed, setIsReversed] = useState(false);
  const [revealed, setRevealed] = useState(false);
  const flipAnim = useState(new Animated.Value(0))[0];

  useEffect(() => {
    const daily = getDailyCard();
    setCard(daily.card);
    setIsReversed(daily.isReversed);
  }, []);

  const revealCard = () => {
    setRevealed(true);
    Animated.spring(flipAnim, {
      toValue: 1,
      friction: 8,
      tension: 40,
      useNativeDriver: true,
    }).start();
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
