import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Switch,
  Alert,
  Share,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';
import { Colors, Spacing, BorderRadius, Typography, Shadows, Layout } from '@/constants/theme';
import { useAppStore } from '@/store';
import { scheduleDailyTarotNotification, cancelAllNotifications } from '@/services/notifications';

export default function SettingsScreen() {
  const navigation = useNavigation();
  const user = useAppStore((state) => state.user);
  const updateUser = useAppStore((state) => state.updateUser);
  const resetStore = useAppStore((state) => state.resetStore);
  const subscriptionTier = useAppStore((state) => state.subscriptionTier);

  const [notificationsEnabled, setNotificationsEnabled] = useState(
    user?.dailyReminderEnabled || false
  );
  const [reminderTime, setReminderTime] = useState(user?.reminderTime || '08:00');

  const handleToggleNotifications = async (value: boolean) => {
    setNotificationsEnabled(value);
    updateUser({ dailyReminderEnabled: value });

    if (value) {
      const [hours, minutes] = reminderTime.split(':').map(Number);
      const time = new Date();
      time.setHours(hours, minutes, 0, 0);
      await scheduleDailyTarotNotification(time);
    } else {
      await cancelAllNotifications();
    }
  };

  const REMINDER_TIME_PRESETS = ['06:00', '08:00', '12:00', '18:00', '20:00'];

  // The Reminder Time row previously only showed an alert. Now tapping
  // cycles through preset times and reschedules the daily reminder.
  const handleCycleReminderTime = async () => {
    const currentIndex = REMINDER_TIME_PRESETS.indexOf(reminderTime);
    const nextTime =
      REMINDER_TIME_PRESETS[(currentIndex + 1) % REMINDER_TIME_PRESETS.length];
    setReminderTime(nextTime);
    updateUser({ reminderTime: nextTime });

    if (notificationsEnabled) {
      const [hours, minutes] = nextTime.split(':').map(Number);
      const time = new Date();
      time.setHours(hours, minutes, 0, 0);
      await cancelAllNotifications();
      await scheduleDailyTarotNotification(time);
    }
    Alert.alert('Reminder Time', `Daily reminder set to ${nextTime}`);
  };

  const handleShareApp = async () => {
    try {
      await Share.share({
        message:
          'Discover your daily tarot guidance with Starz Naked Tarot — daily cards, AI-powered readings, horoscopes and dream interpretation!',
        title: 'Starz Naked Tarot',
      });
    } catch (error) {
      console.warn('Share failed:', error);
    }
  };

  const handleResetData = () => {
    Alert.alert(
      'Reset All Data',
      'This will permanently delete all your readings, preferences, and settings. This cannot be undone.',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Reset',
          style: 'destructive',
          onPress: () => {
            resetStore();
            Alert.alert('Data Reset', 'All data has been reset.');
          },
        },
      ]
    );
  };

  const settingSections = [
    {
      title: 'Preferences',
      items: [
        {
          icon: 'notifications-outline',
          label: 'Daily Reminders',
          type: 'toggle' as const,
          value: notificationsEnabled,
          onToggle: handleToggleNotifications,
        },
        {
          icon: 'time-outline',
          label: 'Reminder Time',
          type: 'value' as const,
          value: reminderTime,
          onPress: handleCycleReminderTime,
        },
        {
          icon: 'moon-outline',
          label: 'Theme',
          type: 'value' as const,
          value: user?.theme === 'dark' ? 'Dark' : 'Light',
          onPress: () => {
            const newTheme = user?.theme === 'dark' ? 'light' : 'dark';
            updateUser({ theme: newTheme });
          },
        },
      ],
    },
    {
      title: 'Account',
      items: [
        {
          icon: 'card-outline',
          label: 'Subscription',
          type: 'value' as const,
          value: subscriptionTier.charAt(0).toUpperCase() + subscriptionTier.slice(1),
          onPress: () => navigation.navigate('Subscription'),
        },
        {
          icon: 'share-outline',
          label: 'Share App',
          type: 'action' as const,
          onPress: handleShareApp,
        },
        {
          icon: 'star-outline',
          label: 'Rate App',
          type: 'action' as const,
          onPress: () => {
            // Open app store
          },
        },
      ],
    },
    {
      title: 'Support',
      items: [
        {
          icon: 'help-circle-outline',
          label: 'Help & FAQ',
          type: 'action' as const,
          onPress: () => {
            Alert.alert('Help & FAQ', 'FAQ section coming soon!');
          },
        },
        {
          icon: 'mail-outline',
          label: 'Contact Support',
          type: 'action' as const,
          onPress: () => {
            Alert.alert('Contact Support', 'Email us at support@starznakedtarot.com');
          },
        },
        {
          icon: 'document-text-outline',
          label: 'Privacy Policy',
          type: 'action' as const,
          onPress: () => {
            // Open privacy policy
          },
        },
        {
          icon: 'shield-outline',
          label: 'Terms of Service',
          type: 'action' as const,
          onPress: () => {
            // Open terms
          },
        },
      ],
    },
    {
      title: 'Danger Zone',
      items: [
        {
          icon: 'trash-outline',
          label: 'Reset All Data',
          type: 'danger' as const,
          onPress: handleResetData,
        },
      ],
    },
  ];

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Settings</Text>
      </View>

      {settingSections.map((section) => (
        <View key={section.title} style={styles.section}>
          <Text style={styles.sectionTitle}>{section.title}</Text>
          <View style={styles.sectionContent}>
            {section.items.map((item, index) => (
              <TouchableOpacity
                key={item.label}
                style={[
                  styles.settingItem,
                  index === section.items.length - 1 && styles.settingItemLast,
                ]}
                onPress={item.type !== 'toggle' ? item.onPress : undefined}
                disabled={item.type === 'toggle'}
                accessibilityRole={item.type === 'toggle' ? undefined : 'button'}
                accessibilityLabel={
                  item.type === 'value'
                    ? `${item.label}: ${item.value}`
                    : item.label
                }
              >
                <View style={styles.settingLeft}>
                  <Ionicons
                    name={item.icon as any}
                    size={22}
                    color={item.type === 'danger' ? Colors.error : Colors.textSecondary}
                  />
                  <Text
                    style={[
                      styles.settingLabel,
                      item.type === 'danger' && styles.dangerLabel,
                    ]}
                  >
                    {item.label}
                  </Text>
                </View>

                <View style={styles.settingRight}>
                  {item.type === 'toggle' && (
                    <Switch
                      value={item.value as boolean}
                      onValueChange={item.onToggle}
                      trackColor={{ false: Colors.border, true: Colors.primary }}
                      thumbColor={item.value ? Colors.primaryLight : Colors.textMuted}
                    />
                  )}
                  {item.type === 'value' && (
                    <View style={styles.valueRow}>
                      <Text style={styles.valueText}>{item.value}</Text>
                      <Ionicons name="chevron-forward" size={18} color={Colors.textMuted} />
                    </View>
                  )}
                  {item.type === 'action' && (
                    <Ionicons name="chevron-forward" size={18} color={Colors.textMuted} />
                  )}
                  {item.type === 'danger' && (
                    <Ionicons name="chevron-forward" size={18} color={Colors.error} />
                  )}
                </View>
              </TouchableOpacity>
            ))}
          </View>
        </View>
      ))}

      {/* App Info */}
      <View style={styles.appInfo}>
        <Text style={styles.appVersion}>Starz Naked Tarot v1.0.0</Text>
        <Text style={styles.appBuild}>Built with React Native + Expo</Text>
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
    paddingBottom: Spacing.lg,
  },
  headerTitle: {
    ...Typography.h1,
    color: Colors.textPrimary,
  },
  section: {
    marginBottom: Spacing.lg,
    paddingHorizontal: Layout.screenPadding,
  },
  sectionTitle: {
    ...Typography.caption,
    color: Colors.textMuted,
    marginBottom: Spacing.sm,
    textTransform: 'uppercase',
    letterSpacing: 1,
    fontWeight: '600',
  },
  sectionContent: {
    backgroundColor: Colors.backgroundCard,
    borderRadius: BorderRadius.lg,
    ...Shadows.small,
  },
  settingItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: Spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
  },
  settingItemLast: {
    borderBottomWidth: 0,
  },
  settingLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  settingLabel: {
    ...Typography.body,
    color: Colors.textPrimary,
    marginLeft: Spacing.md,
  },
  dangerLabel: {
    color: Colors.error,
  },
  settingRight: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  valueRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  valueText: {
    ...Typography.bodySmall,
    color: Colors.textMuted,
    marginRight: Spacing.xs,
  },
  appInfo: {
    alignItems: 'center',
    paddingVertical: Spacing.xl,
  },
  appVersion: {
    ...Typography.caption,
    color: Colors.textMuted,
  },
  appBuild: {
    ...Typography.caption,
    color: Colors.textMuted,
    marginTop: Spacing.xs,
  },
  bottomPadding: {
    height: Spacing.xxl,
  },
});
