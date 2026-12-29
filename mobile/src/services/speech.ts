import * as Speech from 'expo-speech';

/**
 * Voice-read service — reads readings aloud on-device using expo-speech.
 * Fully offline: uses the device's built-in text-to-speech voices.
 * "Sasha's voice" is the device's default voice; no audio ever leaves the phone.
 */

/** Strip emoji / decorative glyphs so TTS reads clean prose. */
function cleanForSpeech(text: string): string {
  return text
    .replace(/[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}\u{2B00}-\u{2BFF}]/gu, '')
    .replace(/\u{FE0F}/gu, '') // variation selectors left behind by stripped emoji
    .replace(/\s+/g, ' ')
    .trim();
}

export interface SpeakOptions {
  onDone?: () => void;
  onError?: () => void;
}

/**
 * Speak the given text aloud. Any speech already in progress is stopped first.
 * Returns true if speech started, false if there was nothing to say or TTS failed.
 */
export function speakText(text: string, options: SpeakOptions = {}): boolean {
  const cleaned = cleanForSpeech(text);
  if (!cleaned) {
    options.onDone?.();
    return false;
  }

  try {
    Speech.stop();
    Speech.speak(cleaned, {
      rate: 0.98,
      pitch: 1.05,
      onDone: options.onDone,
      onStopped: options.onDone,
      onError: () => {
        options.onError?.();
        options.onDone?.();
      },
    });
    return true;
  } catch (error) {
    console.warn('Speech failed:', error);
    options.onError?.();
    options.onDone?.();
    return false;
  }
}

/** Stop any speech in progress. */
export function stopSpeaking(): void {
  try {
    Speech.stop();
  } catch (error) {
    console.warn('Stopping speech failed:', error);
  }
}

/** Whether the device is currently speaking. */
export async function isSpeaking(): Promise<boolean> {
  try {
    return await Speech.isSpeakingAsync();
  } catch {
    return false;
  }
}
