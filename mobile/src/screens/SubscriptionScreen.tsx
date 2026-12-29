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
import { LinearGradient } from 'expo-linear-gradient';
import { Colors, Spacing, BorderRadius, Typography, Shadows, Layout } from '@/constants/theme';
import { SUBSCRIPTION_PLANS } from '@/constants/tarotData';
import { useAppStore } from '@/store';
import {
  getCurrentPlan,
  formatPrice,
  validatePromoCode,
  validateMasterCode,
} from '@/monetization/subscription';

export default function SubscriptionScreen() {
  const navigation = useNavigation();
  const subscriptionTier = useAppStore((state) => state.subscriptionTier);
  const isPromoActive = useAppStore((state) => state.isPromoActive);
  const setSubscriptionTier = useAppStore((state) => state.setSubscriptionTier);
  const [billingPeriod, setBillingPeriod] = useState<'month' | 'year'>('month');
  const [promoCode, setPromoCode] = useState('');
  const [appliedPromo, setAppliedPromo] = useState<string | null>(null);

  const currentPlan = getCurrentPlan();

  const handleSelectPlan = (tier: string) => {
    if (tier === 'free') {
      setSubscriptionTier('free');
      navigation.goBack();
      return;
    }
    // In a real app, this would trigger IAP purchase flow
    Alert.alert(
      'Coming Soon',
      'In-app purchases will be available in the App Store and Google Play versions.',
      [{ text: 'OK' }]
    );
  };

  const handleApplyPromo = () => {
    if (!promoCode.trim()) return;
    const result = validatePromoCode(promoCode.trim());
    if (result.valid) {
      setAppliedPromo(promoCode.trim());
      setPromoCode('');
    }
    Alert.alert(result.valid ? 'Success' : 'Error', result.message);
  };

  const handleMasterCode = () => {
    if (!promoCode.trim()) return;
    const isValid = validateMasterCode(promoCode.trim());
    if (isValid) {
      Alert.alert('Master Access Granted', 'Elite tier unlocked permanently.');
      setPromoCode('');
    } else {
      Alert.alert('Invalid Code', 'The master access code is not valid.');
    }
  };

  const getPlanColor = (tier: string) => {
    switch (tier) {
      case 'free': return Colors.textMuted;
      case 'basic': return Colors.primaryLight;
      case 'pro': return Colors.primary;
      case 'elite': return Colors.accentGold;
      default: return Colors.textMuted;
    }
  };

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      {/* Header */}
      <LinearGradient
        colors={[Colors.gradientStart, Colors.gradientMid, Colors.gradientEnd]}
        style={styles.header}
      >
        <Text style={styles.headerTitle}>Upgrade Your Journey</Text>
        <Text style={styles.headerSubtitle}>
          Unlock deeper insights and advanced features
        </Text>

        {/* Billing Toggle */}
        <View style={styles.billingToggle}>
          <TouchableOpacity
            style={[styles.toggleButton, billingPeriod === 'month' && styles.toggleButtonActive]}
            onPress={() => setBillingPeriod('month')}
            accessibilityRole="button"
            accessibilityLabel="Monthly billing"
            accessibilityState={{ selected: billingPeriod === 'month' }}
          >
            <Text style={[styles.toggleText, billingPeriod === 'month' && styles.toggleTextActive]}>
              Monthly
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.toggleButton, billingPeriod === 'year' && styles.toggleButtonActive]}
            onPress={() => setBillingPeriod('year')}
            accessibilityRole="button"
            accessibilityLabel="Yearly billing"
            accessibilityState={{ selected: billingPeriod === 'year' }}
          >
            <Text style={[styles.toggleText, billingPeriod === 'year' && styles.toggleTextActive]}>
              Yearly
            </Text>
          </TouchableOpacity>
        </View>
        {billingPeriod === 'year' && (
          <Text style={styles.savingsBadge}>Save 25% with yearly billing</Text>
        )}
      </LinearGradient>

      {/* Current Plan */}
      <View style={styles.currentPlanBanner}>
        <Ionicons name="information-circle" size={20} color={Colors.primaryLight} />
        <Text style={styles.currentPlanText}>
          Current plan: <Text style={styles.currentPlanName}>{currentPlan.name}</Text>
          {isPromoActive && ' (Promo Active)'}
        </Text>
      </View>

      {/* Plans */}
      <View style={styles.plansContainer}>
        {SUBSCRIPTION_PLANS.map((plan) => {
          const isCurrentPlan = subscriptionTier === plan.tier;
          const price = billingPeriod === 'year' ? plan.price * 12 * 0.75 : plan.price;
          const period = billingPeriod === 'year' ? 'year' : 'month';

          return (
            <View
              key={plan.tier}
              style={[
                styles.planCard,
                isCurrentPlan && styles.planCardCurrent,
                plan.tier === 'elite' && styles.planCardElite,
              ]}
            >
              {plan.tier === 'elite' && (
                <View style={styles.bestValueBadge}>
                  <Text style={styles.bestValueText}>Best Value</Text>
                </View>
              )}

              <View style={styles.planHeader}>
                <View style={[styles.planIcon, { backgroundColor: getPlanColor(plan.tier) + '20' }]}>
                  <Ionicons
                    name={plan.tier === 'free' ? 'star-outline' : 'star'}
                    size={24}
                    color={getPlanColor(plan.tier)}
                  />
                </View>
                <View style={styles.planInfo}>
                  <Text style={styles.planName}>{plan.name}</Text>
                  <Text style={styles.planPrice}>
                    {plan.price === 0 ? 'Free' : formatPrice(price, period as 'month' | 'year')}
                  </Text>
                </View>
                {isCurrentPlan && (
                  <View style={styles.currentBadge}>
                    <Text style={styles.currentBadgeText}>Current</Text>
                  </View>
                )}
              </View>

              <View style={styles.featuresList}>
                {plan.features.map((feature) => (
                  <View key={feature} style={styles.featureItem}>
                    <Ionicons
                      name="checkmark-circle"
                      size={18}
                      color={plan.tier === 'free' ? Colors.textMuted : Colors.success}
                    />
                    <Text style={styles.featureText}>{feature}</Text>
                  </View>
                ))}
              </View>

              <TouchableOpacity
                style={[
                  styles.selectButton,
                  isCurrentPlan && styles.selectButtonCurrent,
                  plan.tier === 'elite' && styles.selectButtonElite,
                ]}
                onPress={() => handleSelectPlan(plan.tier)}
                accessibilityRole="button"
                accessibilityLabel={
                  isCurrentPlan
                    ? `${plan.name} is your current plan`
                    : `Select ${plan.name} plan`
                }
              >
                <Text style={styles.selectButtonText}>
                  {isCurrentPlan ? 'Current Plan' : plan.tier === 'free' ? 'Continue Free' : 'Upgrade'}
                </Text>
              </TouchableOpacity>
            </View>
          );
        })}
      </View>

      {/* Promo Code */}
      <View style={styles.promoSection}>
        <Text style={styles.promoTitle}>Have a Promo Code?</Text>
        <View style={styles.promoInputContainer}>
          <TextInput
            style={styles.promoInput}
            placeholder="Enter code"
            placeholderTextColor={Colors.textMuted}
            value={promoCode}
            onChangeText={setPromoCode}
            autoCapitalize="characters"
            accessibilityLabel="Promo code"
          />
          <TouchableOpacity
            style={[styles.promoButton, !promoCode.trim() && styles.promoButtonDisabled]}
            onPress={handleApplyPromo}
            disabled={!promoCode.trim()}
            accessibilityRole="button"
            accessibilityLabel="Apply promo code"
            accessibilityState={{ disabled: !promoCode.trim() }}
          >
            <Text style={styles.promoButtonText}>Apply</Text>
          </TouchableOpacity>
        </View>
        {appliedPromo && (
          <Text style={styles.appliedPromoText}>Applied: {appliedPromo}</Text>
        )}
      </View>

      {/* Master Code (hidden feature) */}
      <TouchableOpacity style={styles.masterCodeLink} onPress={handleMasterCode}>
        <Text style={styles.masterCodeText}>Master Access Code</Text>
      </TouchableOpacity>

      {/* FAQ */}
      <View style={styles.faqSection}>
        <Text style={styles.faqTitle}>Frequently Asked Questions</Text>
        {[
          {
            q: 'Can I cancel anytime?',
            a: 'Yes, you can cancel your subscription at any time. Your access continues until the end of the billing period.',
          },
          {
            q: 'What happens to my saved readings?',
            a: 'Free users can save up to 3 readings. Upgrading preserves all your saved readings.',
          },
          {
            q: 'Is my data secure?',
            a: 'All your data is stored locally on your device. We do not collect or share your personal information.',
          },
        ].map((faq, i) => (
          <View key={i} style={styles.faqItem}>
            <Text style={styles.faqQuestion}>{faq.q}</Text>
            <Text style={styles.faqAnswer}>{faq.a}</Text>
          </View>
        ))}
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
    textAlign: 'center',
  },
  headerSubtitle: {
    ...Typography.body,
    color: Colors.textSecondary,
    textAlign: 'center',
    marginTop: Spacing.xs,
    marginBottom: Spacing.lg,
  },
  billingToggle: {
    flexDirection: 'row',
    backgroundColor: Colors.backgroundElevated,
    borderRadius: BorderRadius.full,
    padding: 4,
  },
  toggleButton: {
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.sm,
    borderRadius: BorderRadius.full,
  },
  toggleButtonActive: {
    backgroundColor: Colors.primary,
  },
  toggleText: {
    ...Typography.bodySmall,
    color: Colors.textSecondary,
  },
  toggleTextActive: {
    color: Colors.textPrimary,
    fontWeight: '600',
  },
  savingsBadge: {
    ...Typography.caption,
    color: Colors.success,
    marginTop: Spacing.sm,
    fontWeight: '600',
  },
  currentPlanBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.backgroundCard,
    marginHorizontal: Layout.screenPadding,
    marginTop: Spacing.lg,
    padding: Spacing.md,
    borderRadius: BorderRadius.lg,
    ...Shadows.small,
  },
  currentPlanText: {
    ...Typography.body,
    color: Colors.textSecondary,
    marginLeft: Spacing.sm,
  },
  currentPlanName: {
    color: Colors.textPrimary,
    fontWeight: '600',
  },
  plansContainer: {
    paddingHorizontal: Layout.screenPadding,
    marginTop: Spacing.lg,
  },
  planCard: {
    backgroundColor: Colors.backgroundCard,
    borderRadius: BorderRadius.lg,
    padding: Spacing.lg,
    marginBottom: Spacing.md,
    borderWidth: 2,
    borderColor: Colors.border,
    ...Shadows.small,
  },
  planCardCurrent: {
    borderColor: Colors.primary,
  },
  planCardElite: {
    borderColor: Colors.accentGold,
    ...Shadows.medium,
  },
  bestValueBadge: {
    position: 'absolute',
    top: -12,
    right: Spacing.lg,
    backgroundColor: Colors.accentGold,
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.xs,
    borderRadius: BorderRadius.sm,
  },
  bestValueText: {
    ...Typography.caption,
    color: Colors.background,
    fontWeight: '700',
  },
  planHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: Spacing.lg,
  },
  planIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    justifyContent: 'center',
    alignItems: 'center',
  },
  planInfo: {
    flex: 1,
    marginLeft: Spacing.md,
  },
  planName: {
    ...Typography.h4,
    color: Colors.textPrimary,
  },
  planPrice: {
    ...Typography.body,
    color: Colors.textSecondary,
    marginTop: 2,
  },
  currentBadge: {
    backgroundColor: Colors.primary + '30',
    paddingHorizontal: Spacing.sm,
    paddingVertical: Spacing.xs,
    borderRadius: BorderRadius.sm,
  },
  currentBadgeText: {
    ...Typography.caption,
    color: Colors.primaryLight,
    fontWeight: '600',
  },
  featuresList: {
    marginBottom: Spacing.lg,
  },
  featureItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: Spacing.sm,
  },
  featureText: {
    ...Typography.bodySmall,
    color: Colors.textSecondary,
    marginLeft: Spacing.sm,
    flex: 1,
  },
  selectButton: {
    backgroundColor: Colors.primary,
    paddingVertical: Spacing.md,
    borderRadius: BorderRadius.md,
    alignItems: 'center',
  },
  selectButtonCurrent: {
    backgroundColor: Colors.backgroundElevated,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  selectButtonElite: {
    backgroundColor: Colors.accentGold,
  },
  selectButtonText: {
    ...Typography.button,
    color: Colors.textPrimary,
  },
  promoSection: {
    marginTop: Spacing.lg,
    paddingHorizontal: Layout.screenPadding,
  },
  promoTitle: {
    ...Typography.h4,
    color: Colors.textPrimary,
    marginBottom: Spacing.md,
  },
  promoInputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  promoInput: {
    flex: 1,
    backgroundColor: Colors.backgroundCard,
    borderRadius: BorderRadius.md,
    padding: Spacing.md,
    ...Typography.body,
    color: Colors.textPrimary,
    borderWidth: 1,
    borderColor: Colors.border,
    marginRight: Spacing.sm,
  },
  promoButton: {
    backgroundColor: Colors.primary,
    paddingVertical: Spacing.md,
    paddingHorizontal: Spacing.lg,
    borderRadius: BorderRadius.md,
  },
  promoButtonDisabled: {
    opacity: 0.5,
  },
  promoButtonText: {
    ...Typography.button,
    color: Colors.textPrimary,
  },
  appliedPromoText: {
    ...Typography.caption,
    color: Colors.success,
    marginTop: Spacing.sm,
  },
  masterCodeLink: {
    alignItems: 'center',
    marginTop: Spacing.lg,
  },
  masterCodeText: {
    ...Typography.caption,
    color: Colors.textMuted,
  },
  faqSection: {
    marginTop: Spacing.xl,
    paddingHorizontal: Layout.screenPadding,
  },
  faqTitle: {
    ...Typography.h3,
    color: Colors.textPrimary,
    marginBottom: Spacing.lg,
  },
  faqItem: {
    marginBottom: Spacing.lg,
  },
  faqQuestion: {
    ...Typography.body,
    color: Colors.textPrimary,
    fontWeight: '600',
    marginBottom: Spacing.xs,
  },
  faqAnswer: {
    ...Typography.bodySmall,
    color: Colors.textSecondary,
    lineHeight: 20,
  },
  bottomPadding: {
    height: Spacing.xxl,
  },
});
