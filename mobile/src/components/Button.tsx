import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ActivityIndicator } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Colors, Spacing, BorderRadius, Typography, Shadows } from '@/constants/theme';

interface ButtonProps {
  title: string;
  onPress: () => void;
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'danger';
  size?: 'small' | 'medium' | 'large';
  icon?: string;
  disabled?: boolean;
  loading?: boolean;
  fullWidth?: boolean;
  accessibilityLabel?: string;
}

export default function Button({
  title,
  onPress,
  variant = 'primary',
  size = 'medium',
  icon,
  disabled = false,
  loading = false,
  fullWidth = false,
  accessibilityLabel,
}: ButtonProps) {
  const getBackgroundColor = () => {
    switch (variant) {
      case 'primary': return Colors.primary;
      case 'secondary': return Colors.backgroundElevated;
      case 'outline': return 'transparent';
      case 'ghost': return 'transparent';
      case 'danger': return Colors.error;
      default: return Colors.primary;
    }
  };

  const getTextColor = () => {
    switch (variant) {
      case 'primary': return Colors.textPrimary;
      case 'secondary': return Colors.textPrimary;
      case 'outline': return Colors.primary;
      case 'ghost': return Colors.textSecondary;
      case 'danger': return Colors.textPrimary;
      default: return Colors.textPrimary;
    }
  };

  const getPadding = () => {
    switch (size) {
      case 'small': return { paddingVertical: Spacing.sm, paddingHorizontal: Spacing.md };
      case 'medium': return { paddingVertical: Spacing.md, paddingHorizontal: Spacing.lg };
      case 'large': return { paddingVertical: Spacing.lg, paddingHorizontal: Spacing.xl };
      default: return { paddingVertical: Spacing.md, paddingHorizontal: Spacing.lg };
    }
  };

  return (
    <TouchableOpacity
      onPress={onPress}
      disabled={disabled || loading}
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel || title}
      accessibilityState={{ disabled: disabled || loading, busy: loading }}
      style={[
        styles.button,
        {
          backgroundColor: getBackgroundColor(),
          borderWidth: variant === 'outline' ? 2 : 0,
          borderColor: variant === 'outline' ? Colors.primary : undefined,
          ...getPadding(),
          opacity: disabled ? 0.5 : 1,
        },
        fullWidth && styles.fullWidth,
      ]}
      activeOpacity={0.8}
    >
      {loading ? (
        <ActivityIndicator
          size="small"
          color={getTextColor()}
          style={styles.icon}
          accessibilityLabel="Loading"
        />
      ) : (
        icon && (
          <Ionicons
            name={icon as any}
            size={size === 'small' ? 16 : size === 'large' ? 24 : 20}
            color={getTextColor()}
            style={styles.icon}
          />
        )
      )}
      <Text style={[styles.text, { color: getTextColor(), fontSize: size === 'small' ? 14 : size === 'large' ? 18 : 16 }]}>
        {title}
      </Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  button: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: BorderRadius.lg,
    ...Shadows.small,
  },
  fullWidth: {
    width: '100%',
  },
  icon: {
    marginRight: Spacing.sm,
  },
  text: {
    ...Typography.button,
  },
});
