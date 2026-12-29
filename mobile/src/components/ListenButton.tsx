import React, { useEffect, useRef, useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Colors, Spacing, BorderRadius, Typography, Shadows } from '@/constants/theme';
import { speakText, stopSpeaking } from '@/services/speech';

interface ListenButtonProps {
  /** Text (or text parts) to read aloud, joined in order. */
  text: string | string[];
  label?: string;
  fullWidth?: boolean;
}

/**
 * "Listen" button that reads a reading aloud with the device voice.
 * Tapping again while speaking stops the reading.
 */
export default function ListenButton({
  text,
  label = 'Listen to Your Reading',
  fullWidth = false,
}: ListenButtonProps) {
  const [isPlaying, setIsPlaying] = useState(false);
  const mountedRef = useRef(true);

  useEffect(() => {
    mountedRef.current = true;
    return () => {
      mountedRef.current = false;
      stopSpeaking();
    };
  }, []);

  const handlePress = () => {
    if (isPlaying) {
      stopSpeaking();
      setIsPlaying(false);
      return;
    }

    const fullText = Array.isArray(text) ? text.filter(Boolean).join('\n\n') : text;
    const started = speakText(fullText, {
      onDone: () => {
        if (mountedRef.current) setIsPlaying(false);
      },
      onError: () => {
        if (mountedRef.current) setIsPlaying(false);
      },
    });
    setIsPlaying(started);
  };

  return (
    <TouchableOpacity
      style={[styles.button, fullWidth && styles.fullWidth]}
      onPress={handlePress}
      activeOpacity={0.8}
      accessibilityRole="button"
      accessibilityLabel={isPlaying ? 'Stop listening' : label}
    >
      <View style={styles.content}>
        <Ionicons
          name={isPlaying ? 'stop-circle' : 'volume-high'}
          size={20}
          color={Colors.accentGold}
        />
        <Text style={styles.text}>{isPlaying ? 'Stop' : label}</Text>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  button: {
    backgroundColor: Colors.backgroundElevated,
    borderWidth: 1,
    borderColor: Colors.accentGold + '60',
    borderRadius: BorderRadius.md,
    paddingVertical: Spacing.md,
    paddingHorizontal: Spacing.lg,
    alignSelf: 'flex-start',
    ...Shadows.small,
  },
  fullWidth: {
    alignSelf: 'stretch',
  },
  content: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  text: {
    ...Typography.bodySmall,
    color: Colors.accentGold,
    fontWeight: '600',
    marginLeft: Spacing.sm,
  },
});
