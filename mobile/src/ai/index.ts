/**
 * AI layer entry point.
 *
 * - providers.ts: config-driven registry of 10 AI providers with a
 *   priority-order fallback chain (generateText / generateImage).
 * - huggingface.ts: the app's smart features (tarot interpretation,
 *   horoscope, dream, compatibility, affirmation, mood) — they call the
 *   provider layer first and fall back to local on-device generation.
 */
export {
  AI_PROVIDERS,
  generateText,
  generateImage,
  getConfiguredProviders,
  getProviderKey,
  getProviderModel,
  getProvidersStatus,
} from './providers';
export type { AIProvider, ProviderKind, GenerateTextOptions } from './providers';

export {
  generateTarotInterpretation,
  analyzeMood,
  generateHoroscopeInsight,
  interpretDream,
  generateCompatibility,
  generateDailyAffirmation,
  isAIAvailable,
  getAIStatus,
  MODELS,
} from './huggingface';
