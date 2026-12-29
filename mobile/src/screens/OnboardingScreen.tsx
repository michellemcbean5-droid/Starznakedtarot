import React, { useState, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Animated,
  Dimensions,
  Image,
  NativeSyntheticEvent,
  NativeScrollEvent,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { Colors, Spacing, BorderRadius, Typography, Shadows, Layout } from '@/constants/theme';
import { useAppStore } from '@/store';

const { width, height } = Dimensions.get('window');

const ONBOARDING_STEPS = [
  {
    title: 'Welcome to Starz',
    subtitle: 'Your personal tarot companion',
    description: 'Discover the ancient wisdom of tarot through a modern, intuitive experience. Get daily guidance, explore spreads, and unlock deeper insights.',
    icon: 'sparkles',
  },
  {
    title: 'Daily Cards',
    subtitle: 'Start each day with clarity',
    description: 'Draw your card of the day every morning. Let the universe guide your path with personalized insights and affirmations.',
    icon: 'sunny',
  },
  {
    title: 'Powerful Spreads',
    subtitle: 'From simple to advanced',
    description: 'Choose from 8 different spreads, from a single card to the full Celtic Cross. Each spread offers unique perspectives on your journey.',
    icon: 'grid',
  },
  {
    title: 'AI-Powered Insights',
    subtitle: 'Deep, personalized readings',
    description: 'Our AI interprets your cards with compassion and wisdom, connecting the symbols to your unique situation and questions.',
    icon: 'bulb',
  },
  {
    title: 'Your Cosmic Journal',
    subtitle: 'Track your journey',
    description: 'Save your readings, add personal notes, and watch patterns emerge over time. Your tarot journey is uniquely yours.',
    icon: 'book',
  },
];

export default function OnboardingScreen() {
  const navigation = useNavigation();
  const setOnboardingComplete = useAppStore((state) => state.setOnboardingComplete);
  const updateUser = useAppStore((state) => state.updateUser);

  const [currentStep, setCurrentStep] = useState(0);
  const scrollViewRef = useRef<ScrollView>(null);
  const progressAnim = useRef(new Animated.Value(0)).current;

  const handleNext = () => {
    if (currentStep < ONBOARDING_STEPS.length - 1) {
      const nextStep = currentStep + 1;
      setCurrentStep(nextStep);
      scrollViewRef.current?.scrollTo({
        x: nextStep * width,
        animated: true,
      });
      Animated.timing(progressAnim, {
        toValue: nextStep / (ONBOARDING_STEPS.length - 1),
        duration: 300,
        useNativeDriver: false,
      }).start();
    } else {
      completeOnboarding();
    }
  };

  const handleSkip = () => {
    completeOnboarding();
  };

  const completeOnboarding = () => {
    setOnboardingComplete(true);
    updateUser({ onboardingComplete: true });
    navigation.navigate('MainTabs');
  };

  const handleScroll = (event: NativeSyntheticEvent<NativeScrollEvent>) => {
    const offsetX = event.nativeEvent.contentOffset.x;
    const step = Math.round(offsetX / width);
    if (step !== currentStep) {
      setCurrentStep(step);
      Animated.timing(progressAnim, {
        toValue: step / (ONBOARDING_STEPS.length - 1),
        duration: 300,
        useNativeDriver: false,
      }).start();
    }
  };

  const currentStepData = ONBOARDING_STEPS[currentStep];

  return (
    <View style={styles.container}>
      {/* Progress Bar */}
      <View style={styles.progressContainer}>
        <View style={styles.progressBar}>
          <Animated.View
            style={[
              styles.progressFill,
              {
                width: progressAnim.interpolate({
                  inputRange: [0, 1],
                  outputRange: ['0%', '100%'],
                }),
              },
            ]}
          />
        </View>
        <TouchableOpacity
          onPress={handleSkip}
          style={styles.skipButton}
          accessibilityRole="button"
          accessibilityLabel="Skip onboarding"
        >
          <Text style={styles.skipText}>Skip</Text>
        </TouchableOpacity>
      </View>

      {/* Scrollable Steps */}
      <ScrollView
        ref={scrollViewRef}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        onScroll={handleScroll}
        scrollEventThrottle={16}
        style={styles.scrollView}
      >
        {ONBOARDING_STEPS.map((step) => (
          <View key={step.title} style={styles.stepContainer}>
            <LinearGradient
              colors={[Colors.gradientStart, Colors.gradientMid, Colors.gradientEnd]}
              style={styles.iconContainer}
            >
              <Ionicons
                name={step.icon as any}
                size={64}
                color={Colors.accentGold}
              />
            </LinearGradient>

            <View style={styles.textContainer}>
              <Text style={styles.stepTitle}>{step.title}</Text>
              <Text style={styles.stepSubtitle}>{step.subtitle}</Text>
              <Text style={styles.stepDescription}>{step.description}</Text>
            </View>
          </View>
        ))}
      </ScrollView>

      {/* Bottom Navigation */}
      <View style={styles.bottomContainer}>
        {/* Dots */}
        <View style={styles.dotsContainer}>
          {ONBOARDING_STEPS.map((_, index) => (
            <View
              key={index}
              style={[
                styles.dot,
                index === currentStep && styles.dotActive,
              ]}
            />
          ))}
        </View>

        {/* Next Button */}
        <TouchableOpacity
          style={styles.nextButton}
          onPress={handleNext}
          accessibilityRole="button"
          accessibilityLabel={
            currentStep === ONBOARDING_STEPS.length - 1 ? 'Get started' : 'Next step'
          }
        >
          <LinearGradient
            colors={[Colors.primary, Colors.primaryDark]}
            style={styles.nextButtonGradient}
          >
            <Text style={styles.nextButtonText}>
              {currentStep === ONBOARDING_STEPS.length - 1 ? 'Get Started' : 'Next'}
            </Text>
            <Ionicons
              name={currentStep === ONBOARDING_STEPS.length - 1 ? 'arrow-forward' : 'chevron-forward'}
              size={24}
              color={Colors.textPrimary}
            />
          </LinearGradient>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  progressContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: Layout.screenPadding,
    paddingTop: Spacing.xl + 20,
    paddingBottom: Spacing.md,
  },
  progressBar: {
    flex: 1,
    height: 4,
    backgroundColor: Colors.border,
    borderRadius: BorderRadius.full,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    backgroundColor: Colors.primary,
    borderRadius: BorderRadius.full,
  },
  skipButton: {
    paddingLeft: Spacing.md,
  },
  skipText: {
    ...Typography.bodySmall,
    color: Colors.textMuted,
  },
  scrollView: {
    flex: 1,
  },
  stepContainer: {
    width: width,
    paddingHorizontal: Layout.screenPadding,
    alignItems: 'center',
    justifyContent: 'center',
    paddingTop: Spacing.xl,
  },
  iconContainer: {
    width: 140,
    height: 140,
    borderRadius: 70,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: Spacing.xl,
    ...Shadows.large,
  },
  textContainer: {
    alignItems: 'center',
    maxWidth: 320,
  },
  stepTitle: {
    ...Typography.h1,
    color: Colors.textPrimary,
    textAlign: 'center',
    marginBottom: Spacing.sm,
  },
  stepSubtitle: {
    ...Typography.h4,
    color: Colors.primaryLight,
    textAlign: 'center',
    marginBottom: Spacing.lg,
  },
  stepDescription: {
    ...Typography.body,
    color: Colors.textSecondary,
    textAlign: 'center',
    lineHeight: 24,
  },
  bottomContainer: {
    paddingHorizontal: Layout.screenPadding,
    paddingBottom: Spacing.xl + 20,
  },
  dotsContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginBottom: Spacing.lg,
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: Colors.border,
    marginHorizontal: 4,
  },
  dotActive: {
    backgroundColor: Colors.primary,
    width: 24,
  },
  nextButton: {
    borderRadius: BorderRadius.lg,
    overflow: 'hidden',
    ...Shadows.medium,
  },
  nextButtonGradient: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: Spacing.lg,
  },
  nextButtonText: {
    ...Typography.button,
    color: Colors.textPrimary,
    marginRight: Spacing.sm,
  },
});
