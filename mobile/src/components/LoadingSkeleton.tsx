import React from 'react';
import { View, Text, StyleSheet, ActivityIndicator, TouchableOpacity } from 'react-native';
import { Colors, Spacing, Typography } from '@/constants/theme';

interface LoadingSkeletonProps {
  type?: 'card' | 'text' | 'list' | 'full';
  count?: number;
}

export default function LoadingSkeleton({ type = 'text', count = 1 }: LoadingSkeletonProps) {
  return (
    <View style={styles.container}>
      {Array.from({ length: count }).map((_, i) => (
        <View key={i} style={styles.skeletonItem}>
          {type === 'card' && (
            <View style={styles.cardSkeleton}>
              <View style={styles.cardImageSkeleton} />
              <View style={styles.cardTextSkeleton} />
              <View style={styles.cardSubtextSkeleton} />
            </View>
          )}
          {type === 'text' && (
            <View>
              <View style={styles.textLineSkeleton} />
              <View style={[styles.textLineSkeleton, styles.textLineShort]} />
            </View>
          )}
          {type === 'list' && (
            <View style={styles.listItemSkeleton}>
              <View style={styles.listIconSkeleton} />
              <View style={styles.listContentSkeleton}>
                <View style={styles.textLineSkeleton} />
                <View style={[styles.textLineSkeleton, styles.textLineShort]} />
              </View>
            </View>
          )}
          {type === 'full' && (
            <View style={styles.fullSkeleton}>
              <View style={styles.headerSkeleton} />
              <View style={styles.contentSkeleton} />
              <View style={styles.contentSkeleton} />
              <View style={styles.contentSkeleton} />
            </View>
          )}
        </View>
      ))}
    </View>
  );
}

export function LoadingSpinner() {
  return (
    <View style={styles.spinnerContainer}>
      <ActivityIndicator size="large" color={Colors.primary} />
      <Text style={styles.spinnerText}>Loading...</Text>
    </View>
  );
}

export function ErrorFallback({ error, onReset }: { error?: Error; onReset?: () => void }) {
  return (
    <View style={styles.errorContainer}>
      <Text style={styles.errorEmoji}>⚠️</Text>
      <Text style={styles.errorTitle}>Something went wrong</Text>
      <Text style={styles.errorMessage}>
        {error?.message || 'An unexpected error occurred. Please try again.'}
      </Text>
      {onReset && (
        <TouchableOpacity
          style={styles.errorButton}
          onPress={onReset}
          accessibilityRole="button"
          accessibilityLabel="Try again"
        >
          <Text style={styles.errorButtonText}>Try Again</Text>
        </TouchableOpacity>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: Spacing.md,
  },
  skeletonItem: {
    marginBottom: Spacing.md,
  },
  cardSkeleton: {
    backgroundColor: Colors.backgroundCard,
    borderRadius: 12,
    padding: Spacing.lg,
  },
  cardImageSkeleton: {
    width: '100%',
    height: 150,
    backgroundColor: Colors.backgroundElevated,
    borderRadius: 8,
    marginBottom: Spacing.md,
  },
  cardTextSkeleton: {
    width: '60%',
    height: 20,
    backgroundColor: Colors.backgroundElevated,
    borderRadius: 4,
    marginBottom: Spacing.sm,
  },
  cardSubtextSkeleton: {
    width: '40%',
    height: 14,
    backgroundColor: Colors.backgroundElevated,
    borderRadius: 4,
  },
  textLineSkeleton: {
    width: '100%',
    height: 16,
    backgroundColor: Colors.backgroundElevated,
    borderRadius: 4,
    marginBottom: Spacing.sm,
  },
  textLineShort: {
    width: '70%',
  },
  listItemSkeleton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.backgroundCard,
    borderRadius: 12,
    padding: Spacing.md,
    marginBottom: Spacing.sm,
  },
  listIconSkeleton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: Colors.backgroundElevated,
    marginRight: Spacing.md,
  },
  listContentSkeleton: {
    flex: 1,
  },
  fullSkeleton: {
    flex: 1,
    padding: Spacing.lg,
  },
  headerSkeleton: {
    width: '50%',
    height: 28,
    backgroundColor: Colors.backgroundElevated,
    borderRadius: 4,
    marginBottom: Spacing.lg,
  },
  contentSkeleton: {
    width: '100%',
    height: 80,
    backgroundColor: Colors.backgroundElevated,
    borderRadius: 12,
    marginBottom: Spacing.md,
  },
  spinnerContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: Spacing.xl,
  },
  spinnerText: {
    ...Typography.body,
    color: Colors.textSecondary,
    marginTop: Spacing.md,
  },
  errorContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: Spacing.xl,
  },
  errorEmoji: {
    fontSize: 48,
    marginBottom: Spacing.md,
  },
  errorTitle: {
    ...Typography.h2,
    color: Colors.textPrimary,
    marginBottom: Spacing.sm,
  },
  errorMessage: {
    ...Typography.body,
    color: Colors.textSecondary,
    textAlign: 'center',
    marginBottom: Spacing.lg,
  },
  errorButton: {
    backgroundColor: Colors.primary,
    paddingVertical: Spacing.md,
    paddingHorizontal: Spacing.xl,
    borderRadius: 12,
  },
  errorButtonText: {
    ...Typography.button,
    color: Colors.textPrimary,
  },
});
