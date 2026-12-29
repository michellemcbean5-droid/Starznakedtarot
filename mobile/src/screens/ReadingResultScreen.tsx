import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Share,
  Alert,
} from 'react-native';
import { useNavigation, useRoute } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';
import { Colors, Spacing, BorderRadius, Typography, Shadows, Layout } from '@/constants/theme';
import { useAppStore } from '@/store';
import ListenButton from '@/components/ListenButton';

export default function ReadingResultScreen() {
  const navigation = useNavigation();
  const route = useRoute();
  const { readingId } = route.params as { readingId: string };

  const reading = useAppStore((state) =>
    state.readings.find((r) => r.id === readingId)
  );
  const toggleFavorite = useAppStore((state) => state.toggleFavorite);
  const deleteReading = useAppStore((state) => state.deleteReading);

  if (!reading) {
    return (
      <View style={styles.emptyContainer}>
        <Ionicons name="sad-outline" size={48} color={Colors.textMuted} />
        <Text style={styles.emptyText}>Reading not found</Text>
        <TouchableOpacity
          style={styles.emptyButton}
          onPress={() => navigation.navigate('MainTabs')}
        >
          <Text style={styles.emptyButtonText}>Go Home</Text>
        </TouchableOpacity>
      </View>
    );
  }

  const handleShare = async () => {
    try {
      await Share.share({
        message: `My tarot reading from Starz Naked Tarot:\n\n${reading.interpretation.slice(0, 200)}...`,
        title: 'My Tarot Reading',
      });
    } catch (error) {
      console.warn('Share failed:', error);
    }
  };

  const handleDelete = () => {
    // Confirm first — this screen previously deleted instantly,
    // unlike JournalScreen which asks.
    Alert.alert(
      'Delete Reading',
      'Are you sure you want to delete this reading?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: () => {
            deleteReading(reading.id);
            navigation.goBack();
          },
        },
      ]
    );
  };

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity
          onPress={() => navigation.goBack()}
          style={styles.backButton}
          accessibilityRole="button"
          accessibilityLabel="Go back"
        >
          <Ionicons name="arrow-back" size={24} color={Colors.textPrimary} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Reading Details</Text>
        <View style={styles.headerActions}>
          <TouchableOpacity
            onPress={() => toggleFavorite(reading.id)}
            accessibilityRole="button"
            accessibilityLabel={
              reading.isFavorite ? 'Remove from favorites' : 'Add to favorites'
            }
            accessibilityState={{ selected: reading.isFavorite }}
          >
            <Ionicons
              name={reading.isFavorite ? 'heart' : 'heart-outline'}
              size={24}
              color={reading.isFavorite ? Colors.accentRose : Colors.textPrimary}
            />
          </TouchableOpacity>
          <TouchableOpacity
            onPress={handleShare}
            style={styles.shareButton}
            accessibilityRole="button"
            accessibilityLabel="Share reading"
          >
            <Ionicons name="share-outline" size={24} color={Colors.textPrimary} />
          </TouchableOpacity>
        </View>
      </View>

      {/* Reading Info */}
      <View style={styles.infoCard}>
        <Text style={styles.readingType}>{reading.spreadType}</Text>
        <Text style={styles.readingDate}>
          {new Date(reading.timestamp).toLocaleDateString('en-US', {
            weekday: 'long',
            year: 'numeric',
            month: 'long',
            day: 'numeric',
            hour: '2-digit',
            minute: '2-digit',
          })}
        </Text>
        {reading.question && (
          <View style={styles.questionBox}>
            <Text style={styles.questionLabel}>Question:</Text>
            <Text style={styles.questionText}>{reading.question}</Text>
          </View>
        )}
        {reading.mood && (
          <View style={styles.moodBadge}>
            <Text style={styles.moodText}>Mood: {reading.mood}</Text>
          </View>
        )}
      </View>

      {/* Cards */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Cards Drawn</Text>
        {reading.cards.map((card, index) => (
          <TouchableOpacity
            key={card.id}
            style={styles.cardItem}
            onPress={() => navigation.navigate('CardDetail', { cardId: card.id })}
            accessibilityRole="button"
            accessibilityLabel={`${card.name}, ${card.positionMeaning}, ${card.isReversed ? 'reversed' : 'upright'}. View card details`}
          >
            <View style={styles.cardNumber}>
              <Text style={styles.cardNumberText}>{index + 1}</Text>
            </View>
            <View style={styles.cardInfo}>
              <Text style={styles.cardName}>{card.name}</Text>
              <Text style={styles.cardPosition}>{card.positionMeaning}</Text>
              <View style={styles.cardMeta}>
                <Text
                  style={[
                    styles.cardOrientation,
                    card.isReversed && styles.cardOrientationReversed,
                  ]}
                >
                  {card.isReversed ? 'Reversed' : 'Upright'}
                </Text>
                <Text style={styles.cardKeywords}>
                  {card.keywords.slice(0, 3).join(' • ')}
                </Text>
              </View>
            </View>
            <Ionicons name="chevron-forward" size={20} color={Colors.textMuted} />
          </TouchableOpacity>
        ))}
      </View>

      {/* Interpretation */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Interpretation</Text>
        <View style={styles.interpretationCard}>
          <Text style={styles.interpretationText}>{reading.interpretation}</Text>
        </View>
        <View style={styles.listenRow}>
          <ListenButton
            text={
              reading.aiInterpretation
                ? [reading.interpretation, `AI-Powered Insight. ${reading.aiInterpretation}`]
                : reading.interpretation
            }
            label="Listen to Your Reading"
            fullWidth
          />
        </View>
      </View>

      {/* AI Interpretation */}
      {reading.aiInterpretation && (
        <View style={styles.section}>
          <View style={styles.aiHeader}>
            <Ionicons name="sparkles" size={18} color={Colors.primaryLight} />
            <Text style={styles.aiTitle}>AI-Powered Insight</Text>
          </View>
          <View style={[styles.interpretationCard, styles.aiCard]}>
            <Text style={styles.interpretationText}>{reading.aiInterpretation}</Text>
          </View>
        </View>
      )}

      {/* Notes */}
      {reading.notes && (
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>My Notes</Text>
          <View style={styles.notesCard}>
            <Text style={styles.notesText}>{reading.notes}</Text>
          </View>
        </View>
      )}

      {/* Actions */}
      <View style={styles.actionsSection}>
        <TouchableOpacity style={styles.deleteButton} onPress={handleDelete}>
          <Ionicons name="trash-outline" size={20} color={Colors.error} />
          <Text style={styles.deleteButtonText}>Delete Reading</Text>
        </TouchableOpacity>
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
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: Layout.screenPadding,
    paddingTop: Spacing.xl + 20,
    paddingBottom: Spacing.lg,
  },
  backButton: {
    padding: Spacing.sm,
  },
  headerTitle: {
    ...Typography.h3,
    color: Colors.textPrimary,
  },
  headerActions: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  shareButton: {
    marginLeft: Spacing.md,
  },
  infoCard: {
    marginHorizontal: Layout.screenPadding,
    backgroundColor: Colors.backgroundCard,
    borderRadius: BorderRadius.lg,
    padding: Spacing.lg,
    ...Shadows.medium,
  },
  readingType: {
    ...Typography.h2,
    color: Colors.textPrimary,
    textTransform: 'capitalize',
  },
  readingDate: {
    ...Typography.caption,
    color: Colors.textMuted,
    marginTop: Spacing.xs,
  },
  questionBox: {
    marginTop: Spacing.md,
    padding: Spacing.md,
    backgroundColor: Colors.backgroundElevated,
    borderRadius: BorderRadius.md,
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
  moodBadge: {
    marginTop: Spacing.md,
    alignSelf: 'flex-start',
    backgroundColor: Colors.primaryDark + '40',
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.xs,
    borderRadius: BorderRadius.full,
  },
  moodText: {
    ...Typography.caption,
    color: Colors.primaryLight,
  },
  section: {
    marginTop: Spacing.lg,
    paddingHorizontal: Layout.screenPadding,
  },
  sectionTitle: {
    ...Typography.h4,
    color: Colors.textPrimary,
    marginBottom: Spacing.md,
  },
  cardItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.backgroundCard,
    borderRadius: BorderRadius.lg,
    padding: Spacing.md,
    marginBottom: Spacing.sm,
    ...Shadows.small,
  },
  cardNumber: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: Colors.primary,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: Spacing.md,
  },
  cardNumberText: {
    ...Typography.bodySmall,
    color: Colors.textPrimary,
    fontWeight: '700',
  },
  cardInfo: {
    flex: 1,
  },
  cardName: {
    ...Typography.body,
    color: Colors.textPrimary,
    fontWeight: '600',
  },
  cardPosition: {
    ...Typography.caption,
    color: Colors.primaryLight,
    marginTop: 2,
  },
  cardMeta: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: Spacing.xs,
  },
  cardOrientation: {
    ...Typography.caption,
    color: Colors.success,
    marginRight: Spacing.sm,
  },
  cardOrientationReversed: {
    color: Colors.warning,
  },
  cardKeywords: {
    ...Typography.caption,
    color: Colors.textMuted,
  },
  interpretationCard: {
    backgroundColor: Colors.backgroundCard,
    borderRadius: BorderRadius.lg,
    padding: Spacing.lg,
    ...Shadows.small,
  },
  listenRow: {
    marginTop: Spacing.md,
  },
  interpretationText: {
    ...Typography.body,
    color: Colors.textSecondary,
    lineHeight: 24,
  },
  aiHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: Spacing.md,
  },
  aiTitle: {
    ...Typography.h4,
    color: Colors.primaryLight,
    marginLeft: Spacing.sm,
  },
  aiCard: {
    borderLeftWidth: 3,
    borderLeftColor: Colors.primary,
  },
  notesCard: {
    backgroundColor: Colors.backgroundElevated,
    borderRadius: BorderRadius.lg,
    padding: Spacing.lg,
  },
  notesText: {
    ...Typography.body,
    color: Colors.textSecondary,
    lineHeight: 24,
    fontStyle: 'italic',
  },
  actionsSection: {
    marginTop: Spacing.xl,
    paddingHorizontal: Layout.screenPadding,
  },
  deleteButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: Spacing.md,
    borderRadius: BorderRadius.md,
    borderWidth: 1,
    borderColor: Colors.error,
  },
  deleteButtonText: {
    ...Typography.body,
    color: Colors.error,
    marginLeft: Spacing.sm,
  },
  bottomPadding: {
    height: Spacing.xxl,
  },
});
