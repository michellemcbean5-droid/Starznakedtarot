import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  TextInput,
  Alert,
  Share,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { Colors, Spacing, BorderRadius, Typography, Shadows, Layout } from '@/constants/theme';
import { useAppStore } from '@/store';
import { ZODIAC_SIGNS } from '@/constants/tarotData';
import { generateReferralCode, processReferral } from '@/monetization/subscription';
import { validatePromoCode } from '@/monetization/subscription';

export default function ProfileScreen() {
  const navigation = useNavigation();
  const user = useAppStore((state) => state.user);
  const updateUser = useAppStore((state) => state.updateUser);
  const streakDays = useAppStore((state) => state.streakDays);
  const totalReadings = useAppStore((state) => state.user?.totalReadings || 0);
  const subscriptionTier = useAppStore((state) => state.subscriptionTier);
  const readings = useAppStore((state) => state.readings);
  const referralCount = useAppStore((state) => state.referralCount);

  const [name, setName] = useState(user?.name || '');
  const [selectedSign, setSelectedSign] = useState(user?.zodiacSign || '');
  const [promoCode, setPromoCode] = useState('');
  const [referralInput, setReferralInput] = useState('');
  const [isEditing, setIsEditing] = useState(false);

  const favoriteReadings = readings.filter((r) => r.isFavorite).length;

  const handleSaveProfile = () => {
    if (!name.trim()) {
      Alert.alert('Name Required', 'Please enter your name before saving.');
      return;
    }
    updateUser({
      name: name.trim(),
      zodiacSign: selectedSign,
    });
    setIsEditing(false);
  };

  const handleApplyPromo = () => {
    if (!promoCode.trim()) return;
    const result = validatePromoCode(promoCode.trim());
    Alert.alert(result.valid ? 'Success' : 'Error', result.message);
    if (result.valid) setPromoCode('');
  };

  const handleApplyReferral = () => {
    if (!referralInput.trim()) return;
    const success = processReferral(referralInput.trim());
    Alert.alert(
      success ? 'Success' : 'Error',
      success
        ? 'Referral applied! You received bonus access.'
        : 'Invalid referral code or you have reached the maximum referrals.'
    );
    if (success) setReferralInput('');
  };

  const shareReferralCode = async () => {
    const code = user?.referralCode || generateReferralCode(user?.id || 'user');
    try {
      await Share.share({
        message: `Join me on Starz Naked Tarot! Use my referral code ${code} to get bonus access. Download the app today!`,
        title: 'Starz Naked Tarot Referral',
      });
    } catch (error) {
      console.warn('Share failed:', error);
    }
  };

  const tierColors: Record<string, string> = {
    free: Colors.textMuted,
    basic: Colors.primaryLight,
    pro: Colors.primary,
    elite: Colors.accentGold,
  };

  const tierLabels: Record<string, string> = {
    free: 'Free',
    basic: 'Starz Basic',
    pro: 'Starz Pro',
    elite: 'Starz Elite',
  };

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      {/* Header */}
      <LinearGradient
        colors={[Colors.gradientStart, Colors.gradientMid, Colors.gradientEnd]}
        style={styles.header}
      >
        <View style={styles.headerContent}>
          <View style={styles.avatar}>
            <Ionicons name="person" size={40} color={Colors.primaryLight} />
          </View>
          <Text style={styles.headerName}>{user?.name || 'Tarot Seeker'}</Text>
          <View style={[styles.tierBadge, { backgroundColor: tierColors[subscriptionTier] + '30' }]}>
            <Text style={[styles.tierText, { color: tierColors[subscriptionTier] }]}>
              {tierLabels[subscriptionTier]}
            </Text>
          </View>
        </View>
      </LinearGradient>

      {/* Stats */}
      <View style={styles.statsContainer}>
        <View style={styles.statItem}>
          <Text style={styles.statValue}>{totalReadings}</Text>
          <Text style={styles.statLabel}>Readings</Text>
        </View>
        <View style={styles.statDivider} />
        <View style={styles.statItem}>
          <Text style={styles.statValue}>{streakDays}</Text>
          <Text style={styles.statLabel}>Day Streak</Text>
        </View>
        <View style={styles.statDivider} />
        <View style={styles.statItem}>
          <Text style={styles.statValue}>{favoriteReadings}</Text>
          <Text style={styles.statLabel}>Favorites</Text>
        </View>
        <View style={styles.statDivider} />
        <View style={styles.statItem}>
          <Text style={styles.statValue}>{referralCount}</Text>
          <Text style={styles.statLabel}>Referrals</Text>
        </View>
      </View>

      {/* Profile Edit */}
      <View style={styles.section}>
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Profile</Text>
          <TouchableOpacity
            onPress={() => isEditing ? handleSaveProfile() : setIsEditing(true)}
            accessibilityRole="button"
            accessibilityLabel={isEditing ? 'Save profile' : 'Edit profile'}
          >
            <Text style={styles.editButton}>{isEditing ? 'Save' : 'Edit'}</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.field}>
          <Text style={styles.fieldLabel}>Name</Text>
          {isEditing ? (
            <TextInput
              style={styles.fieldInput}
              value={name}
              onChangeText={setName}
              placeholder="Your name"
              placeholderTextColor={Colors.textMuted}
              maxLength={50}
            />
          ) : (
            <Text style={styles.fieldValue}>{user?.name || 'Not set'}</Text>
          )}
        </View>

        <View style={styles.field}>
          <Text style={styles.fieldLabel}>Zodiac Sign</Text>
          {isEditing ? (
            <ScrollView horizontal showsHorizontalScrollIndicator={false}>
              <View style={styles.zodiacRow}>
                {ZODIAC_SIGNS.map((sign) => (
                  <TouchableOpacity
                    key={sign}
                    style={[
                      styles.zodiacOption,
                      selectedSign === sign && styles.zodiacOptionSelected,
                    ]}
                    onPress={() => setSelectedSign(sign)}
                    accessibilityRole="button"
                    accessibilityLabel={`Zodiac sign: ${sign}`}
                    accessibilityState={{ selected: selectedSign === sign }}
                  >
                    <Text
                      style={[
                        styles.zodiacOptionText,
                        selectedSign === sign && styles.zodiacOptionTextSelected,
                      ]}
                    >
                      {sign}
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>
            </ScrollView>
          ) : (
            <Text style={styles.fieldValue}>{user?.zodiacSign || 'Not set'}</Text>
          )}
        </View>
      </View>

      {/* Promo Code */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Promo Code</Text>
        <View style={styles.promoContainer}>
          <TextInput
            style={styles.promoInput}
            placeholder="Enter promo code"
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
      </View>

      {/* Referral */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Referrals</Text>
        <View style={styles.referralContainer}>
          <Text style={styles.referralLabel}>Your Referral Code</Text>
          <View style={styles.referralCodeBox}>
            <Text style={styles.referralCode}>
              {user?.referralCode || generateReferralCode(user?.id || 'user')}
            </Text>
            <TouchableOpacity onPress={shareReferralCode}>
              <Ionicons name="share-outline" size={20} color={Colors.primaryLight} />
            </TouchableOpacity>
          </View>
          <Text style={styles.referralHint}>
            Share your code with friends. Both of you get bonus access!
          </Text>
        </View>

        <View style={styles.referralInputContainer}>
          <TextInput
            style={styles.promoInput}
            placeholder="Enter friend's referral code"
            placeholderTextColor={Colors.textMuted}
            value={referralInput}
            onChangeText={setReferralInput}
            autoCapitalize="characters"
            accessibilityLabel="Friend's referral code"
          />
          <TouchableOpacity
            style={[styles.promoButton, !referralInput.trim() && styles.promoButtonDisabled]}
            onPress={handleApplyReferral}
            disabled={!referralInput.trim()}
            accessibilityRole="button"
            accessibilityLabel="Apply referral code"
            accessibilityState={{ disabled: !referralInput.trim() }}
          >
            <Text style={styles.promoButtonText}>Apply</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Settings Link */}
      <TouchableOpacity
        style={styles.settingsLink}
        onPress={() => navigation.navigate('Settings')}
      >
        <Ionicons name="settings-outline" size={22} color={Colors.textSecondary} />
        <Text style={styles.settingsLinkText}>Settings</Text>
        <Ionicons name="chevron-forward" size={20} color={Colors.textMuted} />
      </TouchableOpacity>

      {/* Upgrade Link */}
      <TouchableOpacity
        style={styles.upgradeLink}
        onPress={() => navigation.navigate('Subscription')}
      >
        <LinearGradient
          colors={[Colors.primaryDark, Colors.primary]}
          style={styles.upgradeGradient}
        >
          <Ionicons name="star" size={22} color={Colors.accentGold} />
          <Text style={styles.upgradeLinkText}>Upgrade Your Plan</Text>
          <Ionicons name="arrow-forward" size={20} color={Colors.textPrimary} />
        </LinearGradient>
      </TouchableOpacity>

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
  headerContent: {
    alignItems: 'center',
  },
  avatar: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: Colors.backgroundElevated,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: Colors.primary,
    marginBottom: Spacing.md,
  },
  headerName: {
    ...Typography.h2,
    color: Colors.textPrimary,
    marginBottom: Spacing.sm,
  },
  tierBadge: {
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.xs,
    borderRadius: BorderRadius.full,
  },
  tierText: {
    ...Typography.caption,
    fontWeight: '700',
  },
  statsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    backgroundColor: Colors.backgroundCard,
    marginHorizontal: Layout.screenPadding,
    marginTop: -Spacing.lg,
    borderRadius: BorderRadius.lg,
    padding: Spacing.lg,
    ...Shadows.medium,
  },
  statItem: {
    alignItems: 'center',
  },
  statValue: {
    ...Typography.h2,
    color: Colors.textPrimary,
  },
  statLabel: {
    ...Typography.caption,
    color: Colors.textMuted,
    marginTop: Spacing.xs,
  },
  statDivider: {
    width: 1,
    height: 40,
    backgroundColor: Colors.border,
  },
  section: {
    marginTop: Spacing.lg,
    paddingHorizontal: Layout.screenPadding,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: Spacing.md,
  },
  sectionTitle: {
    ...Typography.h3,
    color: Colors.textPrimary,
  },
  editButton: {
    ...Typography.bodySmall,
    color: Colors.primaryLight,
    fontWeight: '600',
  },
  field: {
    marginBottom: Spacing.md,
  },
  fieldLabel: {
    ...Typography.caption,
    color: Colors.textMuted,
    marginBottom: Spacing.xs,
  },
  fieldValue: {
    ...Typography.body,
    color: Colors.textPrimary,
  },
  fieldInput: {
    backgroundColor: Colors.backgroundCard,
    borderRadius: BorderRadius.md,
    padding: Spacing.md,
    ...Typography.body,
    color: Colors.textPrimary,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  zodiacRow: {
    flexDirection: 'row',
    paddingVertical: Spacing.sm,
  },
  zodiacOption: {
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
    borderRadius: BorderRadius.full,
    backgroundColor: Colors.backgroundCard,
    marginRight: Spacing.sm,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  zodiacOptionSelected: {
    backgroundColor: Colors.primary,
    borderColor: Colors.primary,
  },
  zodiacOptionText: {
    ...Typography.bodySmall,
    color: Colors.textSecondary,
  },
  zodiacOptionTextSelected: {
    color: Colors.textPrimary,
    fontWeight: '600',
  },
  promoContainer: {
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
  referralContainer: {
    backgroundColor: Colors.backgroundCard,
    borderRadius: BorderRadius.lg,
    padding: Spacing.lg,
    marginBottom: Spacing.md,
    ...Shadows.small,
  },
  referralLabel: {
    ...Typography.caption,
    color: Colors.textMuted,
    marginBottom: Spacing.sm,
  },
  referralCodeBox: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: Colors.backgroundElevated,
    borderRadius: BorderRadius.md,
    padding: Spacing.md,
    borderWidth: 1,
    borderColor: Colors.primary,
    borderStyle: 'dashed',
  },
  referralCode: {
    ...Typography.h4,
    color: Colors.primaryLight,
    fontWeight: '700',
    letterSpacing: 1,
  },
  referralHint: {
    ...Typography.caption,
    color: Colors.textMuted,
    marginTop: Spacing.sm,
  },
  referralInputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  settingsLink: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.backgroundCard,
    marginHorizontal: Layout.screenPadding,
    marginTop: Spacing.lg,
    padding: Spacing.lg,
    borderRadius: BorderRadius.lg,
    ...Shadows.small,
  },
  settingsLinkText: {
    ...Typography.body,
    color: Colors.textPrimary,
    flex: 1,
    marginLeft: Spacing.md,
  },
  upgradeLink: {
    marginHorizontal: Layout.screenPadding,
    marginTop: Spacing.lg,
    borderRadius: BorderRadius.lg,
    overflow: 'hidden',
    ...Shadows.medium,
  },
  upgradeGradient: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: Spacing.lg,
  },
  upgradeLinkText: {
    ...Typography.body,
    color: Colors.textPrimary,
    fontWeight: '600',
    flex: 1,
    marginLeft: Spacing.md,
  },
  bottomPadding: {
    height: Spacing.xxl,
  },
});
