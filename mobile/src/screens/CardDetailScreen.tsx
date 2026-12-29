import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
} from 'react-native';
import { useNavigation, useRoute } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { Colors, Spacing, BorderRadius, Typography, Shadows, Layout } from '@/constants/theme';
import { TAROT_DECK } from '@/constants/tarotData';

export default function CardDetailScreen() {
  const navigation = useNavigation();
  const route = useRoute();
  const { cardId } = route.params as { cardId: number };

  const card = TAROT_DECK.find((c) => c.id === cardId);

  if (!card) {
    return (
      <View style={styles.emptyContainer}>
        <Ionicons name="sad-outline" size={48} color={Colors.textMuted} />
        <Text style={styles.emptyText}>Card not found</Text>
        <TouchableOpacity
          style={styles.emptyButton}
          onPress={() => navigation.goBack()}
        >
          <Text style={styles.emptyButtonText}>Go Back</Text>
        </TouchableOpacity>
      </View>
    );
  }

  const isMajor = card.arcana === 'major';
  const suitColors: Record<string, string> = {
    wands: '#FF6B35',
    cups: '#4ECDC4',
    swords: '#95E1D3',
    pentacles: '#F7DC6F',
  };

  const suitColor = card.suit ? suitColors[card.suit] : Colors.primary;

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      {/* Header */}
      <LinearGradient
        colors={[Colors.gradientStart, Colors.gradientMid, Colors.gradientEnd]}
        style={styles.header}
      >
        <TouchableOpacity
          onPress={() => navigation.goBack()}
          style={styles.backButton}
          accessibilityRole="button"
          accessibilityLabel="Go back"
        >
          <Ionicons name="arrow-back" size={24} color={Colors.textPrimary} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>{card.name}</Text>
        <Text style={styles.headerSubtitle}>
          {isMajor ? 'Major Arcana' : `${card.suit?.charAt(0).toUpperCase()}${card.suit?.slice(1)} - ${card.number}`}
        </Text>
      </LinearGradient>

      {/* Card Visual */}
      <View style={styles.cardVisual}>
        <View
          style={[
            styles.cardImage,
            { borderColor: suitColor },
          ]}
        >
          <LinearGradient
            colors={[suitColor + '30', suitColor + '10']}
            style={styles.cardImageGradient}
          >
            <Text style={styles.cardImageText}>{card.name}</Text>
            {isMajor && (
              <Text style={styles.cardNumberText}>Arcana {card.id}</Text>
            )}
            {!isMajor && card.number && (
              <Text style={styles.cardNumberText}>
                {card.number} of {card.suit}
              </Text>
            )}
          </LinearGradient>
        </View>
      </View>

      {/* Keywords */}
      <View style={styles.keywordsContainer}>
        {card.keywords.map((kw) => (
          <View key={kw} style={[styles.keywordTag, { backgroundColor: suitColor + '20' }]}>
            <Text style={[styles.keywordText, { color: suitColor }]}>{kw}</Text>
          </View>
        ))}
      </View>

      {/* Meanings */}
      <View style={styles.content}>
        <View style={styles.meaningCard}>
          <View style={styles.meaningHeader}>
            <Ionicons name="arrow-up-circle" size={20} color={Colors.success} />
            <Text style={styles.meaningTitle}>Upright Meaning</Text>
          </View>
          <Text style={styles.meaningText}>{card.meaningUpright}</Text>
        </View>

        <View style={[styles.meaningCard, styles.reversedCard]}>
          <View style={styles.meaningHeader}>
            <Ionicons name="arrow-down-circle" size={20} color={Colors.warning} />
            <Text style={[styles.meaningTitle, styles.reversedTitle]}>Reversed Meaning</Text>
          </View>
          <Text style={styles.meaningText}>{card.meaningReversed}</Text>
        </View>

        {/* Description */}
        <View style={styles.descriptionCard}>
          <View style={styles.meaningHeader}>
            <Ionicons name="book" size={20} color={Colors.primaryLight} />
            <Text style={styles.meaningTitle}>Description</Text>
          </View>
          <Text style={styles.meaningText}>{card.description}</Text>
        </View>

        {/* Meta Info */}
        <View style={styles.metaCard}>
          <Text style={styles.metaTitle}>Card Details</Text>
          <View style={styles.metaRow}>
            {card.element && (
              <View style={styles.metaItem}>
                <Ionicons name="flame" size={16} color={Colors.accentGold} />
                <Text style={styles.metaLabel}>Element</Text>
                <Text style={styles.metaValue}>{card.element}</Text>
              </View>
            )}
            {card.planet && (
              <View style={styles.metaItem}>
                <Ionicons name="planet" size={16} color={Colors.accentCyan} />
                <Text style={styles.metaLabel}>Planet</Text>
                <Text style={styles.metaValue}>{card.planet}</Text>
              </View>
            )}
            <View style={styles.metaItem}>
              <Ionicons name="layers" size={16} color={Colors.primaryLight} />
              <Text style={styles.metaLabel}>Arcana</Text>
              <Text style={styles.metaValue}>
                {isMajor ? 'Major' : 'Minor'}
              </Text>
            </View>
          </View>
        </View>
      </View>

      <View style={styles.bottomPadding} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: Colors.background,
    padding: Layout.screenPadding,
  },
  emptyText: {
    ...Typography.h3,
    color: Colors.textSecondary,
    marginTop: Spacing.md,
    marginBottom: Spacing.lg,
  },
  emptyButton: {
    backgroundColor: Colors.primary,
    paddingVertical: Spacing.md,
    paddingHorizontal: Spacing.xl,
    borderRadius: BorderRadius.md,
  },
  emptyButtonText: {
    ...Typography.button,
    color: Colors.textPrimary,
  },
  header: {
    paddingHorizontal: Layout.screenPadding,
    paddingTop: Spacing.xl + 20,
    paddingBottom: Spacing.xl,
    alignItems: 'center',
  },
  backButton: {
    position: 'absolute',
    left: Layout.screenPadding,
    top: Spacing.xl + 20,
    padding: Spacing.sm,
  },
  headerTitle: {
    ...Typography.h1,
    color: Colors.textPrimary,
    textAlign: 'center',
  },
  headerSubtitle: {
    ...Typography.body,
    color: Colors.textSecondary,
    marginTop: Spacing.xs,
    textTransform: 'capitalize',
  },
  cardVisual: {
    alignItems: 'center',
    marginTop: -Spacing.xl,
    paddingHorizontal: Layout.screenPadding,
  },
  cardImage: {
    width: 220,
    height: 340,
    borderRadius: BorderRadius.lg,
    borderWidth: 3,
    overflow: 'hidden',
    ...Shadows.large,
  },
  cardImageGradient: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: Spacing.lg,
  },
  cardImageText: {
    ...Typography.h2,
    color: Colors.textPrimary,
    textAlign: 'center',
  },
  cardNumberText: {
    ...Typography.caption,
    color: Colors.textSecondary,
    marginTop: Spacing.sm,
  },
  keywordsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    paddingHorizontal: Layout.screenPadding,
    marginTop: Spacing.lg,
  },
  keywordTag: {
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.xs,
    borderRadius: BorderRadius.full,
    margin: 4,
  },
  keywordText: {
    ...Typography.caption,
    fontWeight: '600',
  },
  content: {
    paddingHorizontal: Layout.screenPadding,
    marginTop: Spacing.lg,
  },
  meaningCard: {
    backgroundColor: Colors.backgroundCard,
    borderRadius: BorderRadius.lg,
    padding: Spacing.lg,
    marginBottom: Spacing.md,
    ...Shadows.small,
  },
  reversedCard: {
    borderLeftWidth: 3,
    borderLeftColor: Colors.warning,
  },
  meaningHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: Spacing.sm,
  },
  meaningTitle: {
    ...Typography.h4,
    color: Colors.success,
    marginLeft: Spacing.sm,
  },
  reversedTitle: {
    color: Colors.warning,
  },
  meaningText: {
    ...Typography.body,
    color: Colors.textSecondary,
    lineHeight: 24,
  },
  descriptionCard: {
    backgroundColor: Colors.backgroundCard,
    borderRadius: BorderRadius.lg,
    padding: Spacing.lg,
    marginBottom: Spacing.md,
    ...Shadows.small,
  },
  metaCard: {
    backgroundColor: Colors.backgroundCard,
    borderRadius: BorderRadius.lg,
    padding: Spacing.lg,
    ...Shadows.small,
  },
  metaTitle: {
    ...Typography.h4,
    color: Colors.textPrimary,
    marginBottom: Spacing.md,
  },
  metaRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
  metaItem: {
    alignItems: 'center',
  },
  metaLabel: {
    ...Typography.caption,
    color: Colors.textMuted,
    marginTop: Spacing.xs,
  },
  metaValue: {
    ...Typography.bodySmall,
    color: Colors.textPrimary,
    fontWeight: '600',
    marginTop: 2,
  },
  bottomPadding: {
    height: Spacing.xxl,
  },
});
