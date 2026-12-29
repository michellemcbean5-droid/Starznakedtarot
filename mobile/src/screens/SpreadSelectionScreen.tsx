import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  TextInput,
  Alert,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';
import { Colors, Spacing, BorderRadius, Typography, Shadows, Layout } from '@/constants/theme';
import { SPREAD_CONFIGS, MOODS } from '@/constants/tarotData';
import { canUseSpread, getUpgradePrompt } from '@/monetization/subscription';
import type { SpreadType } from '@/types';

export default function SpreadSelectionScreen() {
  const navigation = useNavigation();
  const [selectedSpread, setSelectedSpread] = useState<SpreadType | null>(null);
  const [question, setQuestion] = useState('');
  const [selectedMood, setSelectedMood] = useState('');

  // Shared mood list from tarotData (was a duplicated local copy)
  const moods = MOODS.map((m) => ({
    emoji: m.emoji,
    label: m.label,
    value: m.type,
  }));

  const handleSpreadSelect = (spread: SpreadType) => {
    if (!canUseSpread(spread)) {
      const prompt = getUpgradePrompt('spread');
      Alert.alert(
        prompt.title,
        prompt.message,
        [
          { text: 'Cancel', style: 'cancel' },
          { text: prompt.cta, onPress: () => navigation.navigate('Subscription') },
        ]
      );
      return;
    }
    setSelectedSpread(spread);
  };

  const startReading = () => {
    if (!selectedSpread) return;
    navigation.navigate('NewReading', {
      spreadType: selectedSpread,
      question: question.trim() || undefined,
      mood: selectedMood || undefined,
    });
  };

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Choose Your Spread</Text>
        <Text style={styles.headerSubtitle}>Select a layout for your reading</Text>
      </View>

      {/* Spread Options */}
      <View style={styles.spreadsContainer}>
        {SPREAD_CONFIGS.map((spread) => {
          const isLocked = !canUseSpread(spread.type);
          const isSelected = selectedSpread === spread.type;

          return (
            <TouchableOpacity
              key={spread.type}
              style={[
                styles.spreadCard,
                isSelected && styles.spreadCardSelected,
                isLocked && styles.spreadCardLocked,
              ]}
              onPress={() => handleSpreadSelect(spread.type)}
              accessibilityRole="button"
              accessibilityLabel={`${spread.name}, ${spread.cardCount} cards${isLocked ? ', premium, locked' : ''}`}
              accessibilityState={{ selected: isSelected }}
            >
              <View style={styles.spreadHeader}>
                <Text style={styles.spreadName}>{spread.name}</Text>
                {isLocked && (
                  <View style={styles.lockBadge}>
                    <Ionicons name="lock-closed" size={14} color={Colors.accentGold} />
                    <Text style={styles.lockText}>Premium</Text>
                  </View>
                )}
                {isSelected && (
                  <Ionicons name="checkmark-circle" size={24} color={Colors.success} />
                )}
              </View>
              <Text style={styles.spreadDescription}>{spread.description}</Text>
              <View style={styles.spreadFooter}>
                <View style={styles.spreadMeta}>
                  <Ionicons name="layers" size={14} color={Colors.textMuted} />
                  <Text style={styles.spreadMetaText}>{spread.cardCount} cards</Text>
                </View>
                <View style={styles.spreadPositions}>
                  {spread.positions.slice(0, 3).map((pos, i) => (
                    <Text key={i} style={styles.positionTag}>{pos}</Text>
                  ))}
                  {spread.positions.length > 3 && (
                    <Text style={styles.positionTag}>+{spread.positions.length - 3}</Text>
                  )}
                </View>
              </View>
            </TouchableOpacity>
          );
        })}
      </View>

      {/* Question Input */}
      {selectedSpread && (
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Your Question (Optional)</Text>
          <TextInput
            style={styles.questionInput}
            placeholder="What guidance do you seek today?"
            placeholderTextColor={Colors.textMuted}
            value={question}
            onChangeText={setQuestion}
            multiline
            maxLength={200}
            accessibilityLabel="Your question for the reading (optional)"
          />
          <Text style={styles.charCount}>{question.length}/200</Text>
        </View>
      )}

      {/* Mood Selection */}
      {selectedSpread && (
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>How are you feeling?</Text>
          <View style={styles.moodGrid}>
            {moods.map((mood) => (
              <TouchableOpacity
                key={mood.value}
                style={[
                  styles.moodButton,
                  selectedMood === mood.value && styles.moodButtonSelected,
                ]}
                onPress={() =>
                  setSelectedMood(selectedMood === mood.value ? '' : mood.value)
                }
                accessibilityRole="button"
                accessibilityLabel={`Mood: ${mood.label}`}
                accessibilityState={{ selected: selectedMood === mood.value }}
              >
                <Text style={styles.moodEmoji}>{mood.emoji}</Text>
                <Text style={[
                  styles.moodLabel,
                  selectedMood === mood.value && styles.moodLabelSelected,
                ]}>
                  {mood.label}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>
      )}

      {/* Start Button */}
      {selectedSpread && (
        <TouchableOpacity
          style={styles.startButton}
          onPress={startReading}
          accessibilityRole="button"
          accessibilityLabel="Begin reading"
        >
          <Text style={styles.startButtonText}>Begin Reading</Text>
          <Ionicons name="arrow-forward" size={20} color={Colors.textPrimary} />
        </TouchableOpacity>
      )}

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
    paddingBottom: Spacing.lg,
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
  spreadsContainer: {
    paddingHorizontal: Layout.screenPadding,
  },
  spreadCard: {
    backgroundColor: Colors.backgroundCard,
    borderRadius: BorderRadius.lg,
    padding: Spacing.lg,
    marginBottom: Spacing.md,
    borderWidth: 2,
    borderColor: Colors.border,
    ...Shadows.small,
  },
  spreadCardSelected: {
    borderColor: Colors.primary,
    ...Shadows.medium,
  },
  spreadCardLocked: {
    opacity: 0.7,
    borderColor: Colors.borderLight,
  },
  spreadHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: Spacing.sm,
  },
  spreadName: {
    ...Typography.h4,
    color: Colors.textPrimary,
    flex: 1,
  },
  lockBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.backgroundElevated,
    paddingHorizontal: Spacing.sm,
    paddingVertical: Spacing.xs,
    borderRadius: BorderRadius.sm,
    marginRight: Spacing.sm,
  },
  lockText: {
    ...Typography.caption,
    color: Colors.accentGold,
    marginLeft: Spacing.xs,
    fontWeight: '600',
  },
  spreadDescription: {
    ...Typography.bodySmall,
    color: Colors.textSecondary,
    marginBottom: Spacing.md,
  },
  spreadFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  spreadMeta: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  spreadMetaText: {
    ...Typography.caption,
    color: Colors.textMuted,
    marginLeft: Spacing.xs,
  },
  spreadPositions: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'flex-end',
    flex: 1,
    marginLeft: Spacing.md,
  },
  positionTag: {
    ...Typography.caption,
    color: Colors.primaryLight,
    backgroundColor: Colors.primaryDark + '40',
    paddingHorizontal: Spacing.sm,
    paddingVertical: 2,
    borderRadius: BorderRadius.sm,
    marginLeft: Spacing.xs,
    marginBottom: Spacing.xs,
  },
  section: {
    paddingHorizontal: Layout.screenPadding,
    marginTop: Spacing.lg,
  },
  sectionTitle: {
    ...Typography.h4,
    color: Colors.textPrimary,
    marginBottom: Spacing.md,
  },
  questionInput: {
    backgroundColor: Colors.backgroundCard,
    borderRadius: BorderRadius.lg,
    padding: Spacing.lg,
    color: Colors.textPrimary,
    ...Typography.body,
    minHeight: 80,
    textAlignVertical: 'top',
    borderWidth: 1,
    borderColor: Colors.border,
  },
  charCount: {
    ...Typography.caption,
    color: Colors.textMuted,
    textAlign: 'right',
    marginTop: Spacing.xs,
  },
  moodGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  moodButton: {
    width: '30%',
    backgroundColor: Colors.backgroundCard,
    borderRadius: BorderRadius.lg,
    padding: Spacing.md,
    alignItems: 'center',
    marginBottom: Spacing.md,
    borderWidth: 2,
    borderColor: Colors.border,
  },
  moodButtonSelected: {
    borderColor: Colors.primary,
    backgroundColor: Colors.primaryDark + '30',
  },
  moodEmoji: {
    fontSize: 28,
    marginBottom: Spacing.xs,
  },
  moodLabel: {
    ...Typography.caption,
    color: Colors.textSecondary,
  },
  moodLabelSelected: {
    color: Colors.primaryLight,
    fontWeight: '600',
  },
  startButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: Colors.primary,
    marginHorizontal: Layout.screenPadding,
    marginTop: Spacing.xl,
    paddingVertical: Spacing.lg,
    borderRadius: BorderRadius.lg,
    ...Shadows.medium,
  },
  startButtonText: {
    ...Typography.button,
    color: Colors.textPrimary,
    marginRight: Spacing.sm,
  },
  bottomPadding: {
    height: Spacing.xxl,
  },
});
