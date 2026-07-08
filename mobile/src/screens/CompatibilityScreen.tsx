import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  ActivityIndicator,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { Colors, Spacing, BorderRadius, Typography, Shadows, Layout } from '@/constants/theme';
import { ZODIAC_SIGNS } from '@/constants/tarotData';
import { generateCompatibility } from '@/ai/huggingface';
import { useFeatureAccess } from '@/hooks';

const ZODIAC_DATA: Record<string, { symbol: string; element: string }> = {
  Aries: { symbol: '♈', element: 'Fire' },
  Taurus: { symbol: '♉', element: 'Earth' },
  Gemini: { symbol: '♊', element: 'Air' },
  Cancer: { symbol: '♋', element: 'Water' },
  Leo: { symbol: '♌', element: 'Fire' },
  Virgo: { symbol: '♍', element: 'Earth' },
  Libra: { symbol: '♎', element: 'Air' },
  Scorpio: { symbol: '♏', element: 'Water' },
  Sagittarius: { symbol: '♐', element: 'Fire' },
  Capricorn: { symbol: '♑', element: 'Earth' },
  Aquarius: { symbol: '♒', element: 'Air' },
  Pisces: { symbol: '♓', element: 'Water' },
};

export default function CompatibilityScreen() {
  const navigation = useNavigation();
  const hasAccess = useFeatureAccess('compatibility', 'pro');

  const [sign1, setSign1] = useState('Aries');
  const [sign2, setSign2] = useState('Leo');
  const [result, setResult] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [history, setHistory] = useState<{ sign1: string; sign2: string; result: string; date: string }[]>([]);

  const handleCheck = async () => {
    setIsLoading(true);
    try {
      const compatibilityResult = await generateCompatibility(sign1, sign2);
      setResult(compatibilityResult);
      setHistory((prev) => [
        { sign1, sign2, result: compatibilityResult, date: new Date().toLocaleDateString() },
        ...prev.slice(0, 9),
      ]);
    } catch (error) {
      setResult('Unable to generate compatibility reading at this time. Please try again later.');
    } finally {
      setIsLoading(false);
    }
  };

  if (!hasAccess) {
    return (
      <View style={styles.container}>
        <View style={styles.lockedContainer}>
          <Ionicons name="lock-closed" size={48} color={Colors.accentGold} />
          <Text style={styles.lockedTitle}>Compatibility Readings</Text>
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

  const renderSignSelector = (
    selected: string,
    onSelect: (sign: string) => void,
    label: string
  ) => (
    <View style={styles.selectorContainer}>
      <Text style={styles.selectorLabel}>{label}</Text>
      <ScrollView horizontal showsHorizontalScrollIndicator={false}>
        <View style={styles.signsRow}>
          {ZODIAC_SIGNS.map((sign) => {
            const isSelected = sign === selected;
            const data = ZODIAC_DATA[sign];
            return (
              <TouchableOpacity
                key={sign}
                style={[
                  styles.signButton,
                  isSelected && styles.signButtonSelected,
                ]}
                onPress={() => onSelect(sign)}
              >
                <Text style={styles.signSymbol}>{data?.symbol}</Text>
                <Text
                  style={[
                    styles.signName,
                    isSelected && styles.signNameSelected,
                  ]}
                >
                  {sign}
                </Text>
                <Text style={styles.signElement}>{data?.element}</Text>
              </TouchableOpacity>
            );
          })}
        </View>
      </ScrollView>
    </View>
  );

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      <LinearGradient
        colors={[Colors.gradientStart, Colors.gradientMid, Colors.gradientEnd]}
        style={styles.header}
      >
        <Text style={styles.headerTitle}>Compatibility</Text>
        <Text style={styles.headerSubtitle}>
          Discover the cosmic connection between two signs
        </Text>
      </LinearGradient>

      <View style={styles.content}>
        {renderSignSelector(sign1, setSign1, 'Your Sign')}
        {renderSignSelector(sign2, setSign2, 'Their Sign')}

        <TouchableOpacity
          style={[styles.checkButton, isLoading && styles.checkButtonDisabled]}
          onPress={handleCheck}
          disabled={isLoading}
        >
          {isLoading ? (
            <ActivityIndicator color={Colors.textPrimary} />
          ) : (
            <>
              <Ionicons name="git-compare" size={20} color={Colors.textPrimary} />
              <Text style={styles.checkButtonText}>Check Compatibility</Text>
            </>
          )}
        </TouchableOpacity>

        {result ? (
          <View style={styles.resultCard}>
            <View style={styles.resultHeader}>
              <Ionicons name="heart" size={20} color={Colors.accentRose} />
              <Text style={styles.resultTitle}>
                {ZODIAC_DATA[sign1]?.symbol} {sign1} + {sign2} {ZODIAC_DATA[sign2]?.symbol}
              </Text>
            </View>
            <Text style={styles.resultText}>{result}</Text>
          </View>
        ) : null}

        {history.length > 0 && (
          <View style={styles.historySection}>
            <Text style={styles.historyTitle}>Recent Readings</Text>
            {history.map((item, index) => (
              <TouchableOpacity
                key={index}
                style={styles.historyItem}
                onPress={() => {
                  setSign1(item.sign1);
                  setSign2(item.sign2);
                  setResult(item.result);
                }}
              >
                <View style={styles.historyHeader}>
                  <Text style={styles.historyPair}>
                    {ZODIAC_DATA[item.sign1]?.symbol} {item.sign1} + {item.sign2} {ZODIAC_DATA[item.sign2]?.symbol}
                  </Text>
                  <Text style={styles.historyDate}>{item.date}</Text>
                </View>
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
  selectorContainer: {
    marginBottom: Spacing.lg,
  },
  selectorLabel: {
    ...Typography.h4,
    color: Colors.textPrimary,
    marginBottom: Spacing.md,
  },
  signsRow: {
    flexDirection: 'row',
    paddingVertical: Spacing.sm,
  },
  signButton: {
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
  signButtonSelected: {
    backgroundColor: Colors.primary,
    borderColor: Colors.primary,
  },
  signSymbol: {
    fontSize: 24,
    marginBottom: Spacing.xs,
  },
  signName: {
    ...Typography.caption,
    color: Colors.textSecondary,
    fontWeight: '500',
  },
  signNameSelected: {
    color: Colors.textPrimary,
    fontWeight: '600',
  },
  signElement: {
    ...Typography.caption,
    color: Colors.textMuted,
    fontSize: 10,
    marginTop: 2,
  },
  checkButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: Colors.primary,
    paddingVertical: Spacing.lg,
    borderRadius: BorderRadius.lg,
    ...Shadows.medium,
  },
  checkButtonDisabled: {
    opacity: 0.5,
  },
  checkButtonText: {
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
    borderLeftColor: Colors.accentRose,
    ...Shadows.medium,
  },
  resultHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: Spacing.md,
  },
  resultTitle: {
    ...Typography.h4,
    color: Colors.accentRose,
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
  },
  historyPair: {
    ...Typography.bodySmall,
    color: Colors.textPrimary,
    fontWeight: '600',
  },
  historyDate: {
    ...Typography.caption,
    color: Colors.textMuted,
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
