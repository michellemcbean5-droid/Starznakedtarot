import { describe, it, expect } from '@jest/globals';
import {
  generateTarotInterpretation,
  generateHoroscopeInsight,
  interpretDream,
  generateCompatibility,
  generateDailyAffirmation,
  isAIAvailable,
  getAIStatus,
} from '../src/ai/huggingface';

describe('AI Integration - HuggingFace', () => {
  describe('Tarot Interpretation', () => {
    it('generates local interpretation when API is unavailable', async () => {
      const cards = [
        { name: 'The Fool', isReversed: false, positionMeaning: 'Present' },
        { name: 'The Magician', isReversed: true, positionMeaning: 'Challenge' },
      ];
      const result = await generateTarotInterpretation(cards, 'Will I find love?', 'hopeful');
      expect(result).toContain('The Fool');
      expect(result).toContain('The Magician');
      expect(result).toContain('Affirmation');
    });

    it('includes question context when provided', async () => {
      const cards = [{ name: 'The Lovers', isReversed: false, positionMeaning: 'Outcome' }];
      const result = await generateTarotInterpretation(cards, 'Should I take the job?');
      expect(result).toContain('job');
    });

    it('includes mood prefix when provided', async () => {
      const cards = [{ name: 'The Sun', isReversed: false, positionMeaning: 'General' }];
      const result = await generateTarotInterpretation(cards, undefined, 'anxious');
      expect(result).toContain('anxious');
    });
  });

  describe('Horoscope', () => {
    it('generates horoscope insight for each sign', async () => {
      const signs = ['Aries', 'Taurus', 'Gemini', 'Cancer', 'Leo', 'Virgo'];
      for (const sign of signs) {
        const result = await generateHoroscopeInsight(sign, 'love');
        expect(result.length).toBeGreaterThan(0);
        expect(typeof result).toBe('string');
      }
    });

    it('generates different insights for different focuses', async () => {
      const love = await generateHoroscopeInsight('Leo', 'love');
      const career = await generateHoroscopeInsight('Leo', 'career');
      expect(love).not.toBe(career);
    });
  });

  describe('Dream Interpretation', () => {
    it('interprets dreams with common symbols', async () => {
      const result = await interpretDream('I was flying over water and saw a snake');
      expect(result).toContain('water');
      expect(result).toContain('flying');
      expect(result).toContain('snake');
    });

    it('handles dreams without common symbols', async () => {
      const result = await interpretDream('I was walking in a strange place');
      expect(result.length).toBeGreaterThan(0);
      expect(typeof result).toBe('string');
    });
  });

  describe('Compatibility', () => {
    it('generates compatibility for same element signs', async () => {
      const result = await generateCompatibility('Aries', 'Leo');
      expect(result).toContain('Aries');
      expect(result).toContain('Leo');
      expect(result).toContain('fire');
    });

    it('generates compatibility for different element signs', async () => {
      const result = await generateCompatibility('Cancer', 'Aquarius');
      expect(result).toContain('Cancer');
      expect(result).toContain('Aquarius');
    });
  });

  describe('Daily Affirmation', () => {
    it('generates an affirmation', async () => {
      const result = await generateDailyAffirmation('happy', 'The Sun');
      expect(result.length).toBeGreaterThan(0);
      expect(typeof result).toBe('string');
    });

    it('returns fallback affirmation without inputs', async () => {
      const result = await generateDailyAffirmation();
      expect(result.length).toBeGreaterThan(0);
    });
  });

  describe('AI Status', () => {
    it('reports AI availability', () => {
      const status = getAIStatus();
      expect(status).toHaveProperty('available');
      expect(status).toHaveProperty('provider');
      expect(status).toHaveProperty('models');
      expect(status.provider).toBe('HuggingFace Inference API');
      expect(Array.isArray(status.models)).toBe(true);
    });
  });
});
