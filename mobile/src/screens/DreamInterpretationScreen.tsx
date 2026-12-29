import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  TextInput,
  ActivityIndicator,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { Colors, Spacing, BorderRadius, Typography, Shadows, Layout } from '@/constants/theme';
import { interpretDream } from '@/ai/huggingface';
import { useFeatureAccess } from '@/hooks';

export default function DreamInterpretationScreen() {
  const navigation = useNavigation();
  const hasAccess = useFeatureAccess('dream', 'pro');

  const [dreamText, setDreamText] = useState('');
  const [interpretation, setInterpretation] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [history, setHistory] = useState<{ dream: string; interpretation: string; date: string }[]>([]);

  const handleInterpret = async () => {
    if (!dreamText.trim()) return;
    setIsLoading(true);
    try {
      const result = await interpretDream(dreamText.trim());
      setInterpretation(result);
      setHistory((prev) => [
        { dream: dreamText.trim(), interpretation: result, date: new Date().toLocaleDateString() },
        ...prev.slice(0, 9),
      ]);
    } catch (error) {
      setInterpretation('Unable to interpret your dream at this time. Please try again later.');
    } finally {
      setIsLoading(false);
    }
  };

  if (!hasAccess) {
    return (
      <View style={styles.container}>
        <View style={styles.lockedContainer}>
          <Ionicons name="lock-closed" size={48} color={Colors.accentGold} />
          <Text style={styles.lockedTitle}>Dream Interpretation</Text>
          <Text style={styles.lockedText}>
            Unlock this feature with Starz Pro or Elite subscription.
          </Text>
          <TouchableOpacity
            style={styles.upgradeButton}
            onPress={() => navigation.navigate('Subscription')}
          >
            <Text style={styles.upgradeButtonText}>Upgrade to Pro</Text>
          </TouchableOpacity>
        </View>
      </View>
    );
  }

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      <LinearGradient
        colors={[Colors.gradientStart, Colors.gradientMid, Colors.gradientEnd]}
        style={styles.header}
      >
        <Text style={styles.headerTitle}>Dream Interpreter</Text>
        <Text style={styles.headerSubtitle}>
          Share your dream and uncover its hidden meaning
        </Text>
      </LinearGradient>

      <View style={styles.content}>
        <View style={styles.inputCard}>
          <Text style={styles.inputLabel}>Describe your dream</Text>
          <TextInput
            style={styles.dreamInput}
            multiline
            numberOfLines={6}
            placeholder="I was walking through a forest and suddenly..."
            placeholderTextColor={Colors.textMuted}
            value={dreamText}
            onChangeText={setDreamText}
            maxLength={1000}
            accessibilityLabel="Describe your dream"
          />
          <Text style={styles.charCount}>{dreamText.length}/1000</Text>

          <TouchableOpacity
            style={[styles.interpretButton, (!dreamText.trim() || isLoading) && styles.interpretButtonDisabled]}
            onPress={handleInterpret}
            disabled={!dreamText.trim() || isLoading}
            accessibilityRole="button"
            accessibilityLabel="Interpret dream"
            accessibilityState={{ disabled: !dreamText.trim() || isLoading, busy: isLoading }}
          >
            {isLoading ? (
              <ActivityIndicator color={Colors.textPrimary} />
            ) : (
              <>
                <Ionicons name="moon" size={20} color={Colors.textPrimary} />
                <Text style={styles.interpretButtonText}>Interpret Dream</Text>
              </>
            )}
          </TouchableOpacity>
        </View>

        {interpretation ? (
          <View style={styles.resultCard}>
            <View style={styles.resultHeader}>
              <Ionicons name="sparkles" size={20} color={Colors.accentGold} />
              <Text style={styles.resultTitle}>Interpretation</Text>
            </View>
            <Text style={styles.resultText}>{interpretation}</Text>
          </View>
        ) : null}

        {history.length > 0 && (
          <View style={styles.historySection}>
            <Text style={styles.historyTitle}>Recent Dreams</Text>
            {history.map((item) => (
              <TouchableOpacity
                key={`${item.date}-${item.dream.slice(0, 24)}`}
                style={styles.historyItem}
                onPress={() => {
                  setDreamText(item.dream);
                  setInterpretation(item.interpretation);
                }}
              >
                <View style={styles.historyHeader}>
                  <Text style={styles.historyDate}>{item.date}</Text>
                  <Ionicons name="chevron-forward" size={16} color={Colors.textMuted} />
                </View>
                <Text style={styles.historyDream} numberOfLines={2}>
                  {item.dream}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        )}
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
  headerSubtitle: {
    ...Typography.body,
    color: Colors.textSecondary,
    marginTop: Spacing.xs,
    textAlign: 'center',
  },
  content: {
    paddingHorizontal: Layout.screenPadding,
    paddingTop: Spacing.lg,
  },
  inputCard: {
    backgroundColor: Colors.backgroundCard,
    borderRadius: BorderRadius.lg,
    padding: Spacing.lg,
    ...Shadows.medium,
  },
  inputLabel: {
    ...Typography.h4,
    color: Colors.textPrimary,
    marginBottom: Spacing.md,
  },
  dreamInput: {
    backgroundColor: Colors.backgroundElevated,
    borderRadius: BorderRadius.md,
    padding: Spacing.md,
    ...Typography.body,
    color: Colors.textPrimary,
    minHeight: 120,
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
  interpretButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: Colors.primary,
    paddingVertical: Spacing.lg,
    borderRadius: BorderRadius.lg,
    marginTop: Spacing.lg,
    ...Shadows.small,
  },
  interpretButtonDisabled: {
    opacity: 0.5,
  },
  interpretButtonText: {
    ...Typography.button,
    color: Colors.textPrimary,
    marginLeft: Spacing.sm,
  },
  resultCard: {
    backgroundColor: Colors.backgroundCard,
    borderRadius: BorderRadius.lg,
    padding: Spacing.lg,
    marginTop: Spacing.lg,
    borderLeftWidth: 3,
    borderLeftColor: Colors.primary,
    ...Shadows.medium,
  },
  resultHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: Spacing.md,
  },
  resultTitle: {
    ...Typography.h4,
    color: Colors.accentGold,
    marginLeft: Spacing.sm,
  },
  resultText: {
    ...Typography.body,
    color: Colors.textSecondary,
    lineHeight: 24,
  },
  historySection: {
    marginTop: Spacing.xl,
  },
  historyTitle: {
    ...Typography.h3,
    color: Colors.textPrimary,
    marginBottom: Spacing.md,
  },
  historyItem: {
    backgroundColor: Colors.backgroundCard,
    borderRadius: BorderRadius.lg,
    padding: Spacing.md,
    marginBottom: Spacing.sm,
    ...Shadows.small,
  },
  historyHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: Spacing.xs,
  },
  historyDate: {
    ...Typography.caption,
    color: Colors.textMuted,
  },
  historyDream: {
    ...Typography.bodySmall,
    color: Colors.textSecondary,
  },
  lockedContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: Layout.screenPadding,
  },
  lockedTitle: {
    ...Typography.h2,
    color: Colors.textPrimary,
    marginTop: Spacing.lg,
    marginBottom: Spacing.sm,
  },
  lockedText: {
    ...Typography.body,
    color: Colors.textSecondary,
    textAlign: 'center',
    marginBottom: Spacing.lg,
  },
  upgradeButton: {
    backgroundColor: Colors.primary,
    paddingVertical: Spacing.md,
    paddingHorizontal: Spacing.xl,
    borderRadius: BorderRadius.lg,
    ...Shadows.medium,
  },
  upgradeButtonText: {
    ...Typography.button,
    color: Colors.textPrimary,
  },
  bottomPadding: {
    height: Spacing.xxl,
  },
});
