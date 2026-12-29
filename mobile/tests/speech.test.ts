import { describe, it, expect, beforeEach, jest } from '@jest/globals';
import * as Speech from 'expo-speech';
import { speakText, stopSpeaking } from '../src/services/speech';

describe('Speech service (voice-read readings)', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('speaks the reading text through expo-speech', () => {
    const started = speakText('The Fool upright. New beginnings await.');
    expect(started).toBe(true);
    expect(Speech.speak).toHaveBeenCalledTimes(1);
    const spokenText = (Speech.speak as jest.Mock).mock.calls[0][0] as string;
    expect(spokenText).toContain('The Fool upright');
  });

  it('strips emoji and decorative glyphs before speaking', () => {
    speakText('✨ Your reading 🌟 Trust the journey ✨');
    const spokenText = (Speech.speak as jest.Mock).mock.calls[0][0] as string;
    expect(spokenText).not.toContain('✨');
    expect(spokenText).not.toContain('🌟');
    expect(spokenText).toContain('Trust the journey');
  });

  it('stops current speech before starting a new reading', () => {
    speakText('A reading');
    expect(Speech.stop).toHaveBeenCalled();
  });

  it('does not speak empty text and reports not started', () => {
    const onDone = jest.fn();
    const started = speakText('   ', { onDone });
    expect(started).toBe(false);
    expect(Speech.speak).not.toHaveBeenCalled();
    expect(onDone).toHaveBeenCalled();
  });

  it('stopSpeaking delegates to expo-speech', () => {
    stopSpeaking();
    expect(Speech.stop).toHaveBeenCalled();
  });
});
