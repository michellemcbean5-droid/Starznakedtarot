import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Colors, Spacing, BorderRadius, Typography, Shadows } from '@/constants/theme';

interface UpgradePromptProps {
  title: string;
  message: string;
  cta: string;
  onUpgrade: () => void;
  onDismiss?: () => void;
  variant?: 'banner' | 'card' | 'inline';
}

export default function UpgradePrompt({
  title,
  message,
  cta,
  onUpgrade,
  onDismiss,
  variant = 'card',
}: UpgradePromptProps) {
  if (variant === 'banner') {
    return (
      <View style={styles.banner}>
        <View style={styles.bannerContent}>
          <Ionicons name="star" size={20} color={Colors.accentGold} />
          <View style={styles.bannerText}>
            <Text style={styles.bannerTitle}>{title}</Text>
            <Text style={styles.bannerMessage}>{message}</Text>
          </View>
        </View>
        <TouchableOpacity
          style={styles.bannerCta}
          onPress={onUpgrade}
          accessibilityRole="button"
          accessibilityLabel={cta}
        >
          <Text style={styles.bannerCtaText}>{cta}</Text>
        </TouchableOpacity>
        {onDismiss && (
          <TouchableOpacity
            style={styles.dismissButton}
            onPress={onDismiss}
            accessibilityRole="button"
            accessibilityLabel="Dismiss"
          >
            <Ionicons name="close" size={16} color={Colors.textMuted} />
          </TouchableOpacity>
        )}
      </View>
    );
  }

  if (variant === 'inline') {
    return (
      <TouchableOpacity
        style={styles.inline}
        onPress={onUpgrade}
        accessibilityRole="button"
        accessibilityLabel={cta}
      >
        <Ionicons name="lock-closed" size={16} color={Colors.accentGold} />
        <Text style={styles.inlineText}>{cta}</Text>
        <Ionicons name="arrow-forward" size={16} color={Colors.primaryLight} />
      </TouchableOpacity>
    );
  }

  return (
    <View style={styles.card}>
      <View style={styles.cardHeader}>
        <Ionicons name="sparkles" size={24} color={Colors.accentGold} />
        <Text style={styles.cardTitle}>{title}</Text>
      </View>
      <Text style={styles.cardMessage}>{message}</Text>
      <TouchableOpacity
        style={styles.cardCta}
        onPress={onUpgrade}
        accessibilityRole="button"
        accessibilityLabel={cta}
      >
        <Text style={styles.cardCtaText}>{cta}</Text>
        <Ionicons name="arrow-forward" size={18} color={Colors.textPrimary} />
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  banner: {
    backgroundColor: Colors.backgroundElevated,
    borderRadius: BorderRadius.lg,
    padding: Spacing.md,
    marginHorizontal: Spacing.md,
    marginVertical: Spacing.sm,
    borderLeftWidth: 3,
    borderLeftColor: Colors.accentGold,
    ...Shadows.small,
  },
  bannerContent: {
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
  bannerText: {
    flex: 1,
    marginLeft: Spacing.sm,
  },
  bannerTitle: {
    ...Typography.bodySmall,
    color: Colors.textPrimary,
    fontWeight: '600',
  },
  bannerMessage: {
    ...Typography.caption,
    color: Colors.textSecondary,
    marginTop: 2,
  },
  bannerCta: {
    marginTop: Spacing.sm,
    alignSelf: 'flex-start',
  },
  bannerCtaText: {
    ...Typography.caption,
    color: Colors.primaryLight,
    fontWeight: '600',
  },
  dismissButton: {
    position: 'absolute',
    top: Spacing.sm,
    right: Spacing.sm,
    padding: Spacing.xs,
  },
  card: {
    backgroundColor: Colors.backgroundElevated,
    borderRadius: BorderRadius.lg,
    padding: Spacing.lg,
    margin: Spacing.md,
    borderWidth: 1,
    borderColor: Colors.primary + '30',
    ...Shadows.medium,
  },
  cardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: Spacing.sm,
  },
  cardTitle: {
    ...Typography.h4,
    color: Colors.accentGold,
    marginLeft: Spacing.sm,
  },
  cardMessage: {
    ...Typography.bodySmall,
    color: Colors.textSecondary,
    marginBottom: Spacing.md,
    lineHeight: 20,
  },
  cardCta: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: Colors.primary,
    paddingVertical: Spacing.md,
    borderRadius: BorderRadius.md,
  },
  cardCtaText: {
    ...Typography.button,
    color: Colors.textPrimary,
    marginRight: Spacing.sm,
  },
  inline: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: Spacing.sm,
  },
  inlineText: {
    ...Typography.caption,
    color: Colors.primaryLight,
    marginHorizontal: Spacing.sm,
    fontWeight: '600',
  },
});
