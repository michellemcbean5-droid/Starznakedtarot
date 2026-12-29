import * as Notifications from 'expo-notifications';
import * as Device from 'expo-device';
import { useAppStore } from '@/store';
import type { NotificationPayload } from '@/types';

/**
 * Initialize notification settings
 */
export async function initializeNotifications(): Promise<void> {
  if (!Device.isDevice) {
    console.log('Notifications require a physical device');
    return;
  }

  const { status: existingStatus } = await Notifications.getPermissionsAsync();
  let finalStatus = existingStatus;

  if (existingStatus !== 'granted') {
    const { status } = await Notifications.requestPermissionsAsync();
    finalStatus = status;
  }

  if (finalStatus !== 'granted') {
    console.log('Notification permissions not granted');
    return;
  }

  // Set notification handler
  Notifications.setNotificationHandler({
    handleNotification: async () => ({
      shouldShowAlert: true,
      shouldPlaySound: true,
      shouldSetBadge: true,
    }),
  });

  useAppStore.getState().setAppState({ notificationsEnabled: true });
}

/**
 * Schedule daily tarot card notification
 */
export async function scheduleDailyTarotNotification(time: Date): Promise<string | null> {
  try {
    const trigger: Notifications.CalendarTriggerInput = {
      type: Notifications.SchedulableTriggerInputTypes.CALENDAR,
      hour: time.getHours(),
      minute: time.getMinutes(),
      repeats: true,
    };

    const identifier = await Notifications.scheduleNotificationAsync({
      content: {
        title: '✨ Your Daily Tarot Card',
        body: 'Tap to discover your card of the day and its wisdom.',
        data: { type: 'daily_tarot', screen: 'DailyCard' },
      },
      trigger,
    });

    return identifier;
  } catch (error) {
    console.warn('Failed to schedule daily tarot notification:', error);
    return null;
  }
}

/**
 * Schedule weekly horoscope notification
 */
export async function scheduleWeeklyHoroscopeNotification(): Promise<string | null> {
  try {
    const identifier = await Notifications.scheduleNotificationAsync({
      content: {
        title: '🌟 Weekly Horoscope Ready',
        body: 'Your cosmic forecast for the week is here. Tap to read.',
        data: { type: 'weekly_horoscope', screen: 'Horoscope' },
      },
      trigger: {
        type: Notifications.SchedulableTriggerInputTypes.CALENDAR,
        weekday: 1, // Monday
        hour: 8,
        minute: 0,
        repeats: true,
      },
    });

    return identifier;
  } catch (error) {
    console.warn('Failed to schedule weekly horoscope notification:', error);
    return null;
  }
}

/**
 * Send a local notification
 */
export async function sendLocalNotification(payload: NotificationPayload): Promise<string | null> {
  try {
    const identifier = await Notifications.scheduleNotificationAsync({
      content: {
        title: payload.title,
        body: payload.body,
        data: payload.data || {},
      },
      trigger: null, // Immediate
    });

    return identifier;
  } catch (error) {
    console.warn('Failed to send local notification:', error);
    return null;
  }
}

/**
 * Cancel all scheduled notifications
 */
export async function cancelAllNotifications(): Promise<void> {
  await Notifications.cancelAllScheduledNotificationsAsync();
}

/**
 * Cancel a specific notification
 */
export async function cancelNotification(identifier: string): Promise<void> {
  await Notifications.cancelScheduledNotificationAsync(identifier);
}

/**
 * Get all scheduled notifications
 */
export async function getScheduledNotifications(): Promise<Notifications.NotificationRequest[]> {
  return await Notifications.getAllScheduledNotificationsAsync();
}

/**
 * Minimal structural type for a navigation container ref, so this service
 * does not depend on the full navigation typing.
 */
export interface NavigationRefLike {
  current: {
    navigate: (screen: string, params?: Record<string, unknown>) => void;
  } | null;
}

/**
 * Set up notification response handler for deep linking
 */
export function setupNotificationHandler(navigationRef: NavigationRefLike): void {
  Notifications.addNotificationResponseReceivedListener((response) => {
    const data = response.notification.request.content.data as {
      screen?: string;
      params?: Record<string, unknown>;
    };
    if (data.screen && navigationRef?.current) {
      navigationRef.current.navigate(data.screen, data.params || {});
    }
  });
}

/**
 * Send streak reminder notification
 */
export async function sendStreakReminderNotification(streakDays: number): Promise<void> {
  await sendLocalNotification({
    title: `🔥 ${streakDays} Day Streak!`,
    body: 'Don\'t break your streak! Draw your daily card to keep it going.',
    data: { type: 'streak_reminder', screen: 'DailyCard' },
  });
}

/**
 * Send reading saved notification
 */
export async function sendReadingSavedNotification(): Promise<void> {
  await sendLocalNotification({
    title: '✨ Reading Saved',
    body: 'Your tarot reading has been saved to your journal.',
    data: { type: 'reading_saved', screen: 'Journal' },
  });
}

/**
 * Send new moon / full moon notification
 */
export async function sendMoonPhaseNotification(phase: 'new' | 'full'): Promise<void> {
  const title = phase === 'new' ? '🌑 New Moon Tonight' : '🌕 Full Moon Tonight';
  const body = phase === 'new'
    ? 'A perfect time for new beginnings. Set your intentions with a tarot reading.'
    : 'Time to release what no longer serves you. Let the cards guide your release.';

  await sendLocalNotification({
    title,
    body,
    data: { type: 'moon_phase', screen: 'NewReading' },
  });
}
