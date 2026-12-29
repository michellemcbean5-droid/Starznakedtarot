import Constants from 'expo-constants';

/**
 * Config-driven multi-provider AI layer.
 *
 * Ten providers are registered below. A provider is only used when its
 * API key is present in the Expo config `extra` object (populated from
 * environment variables at build time — see app.json / eas.json).
 * NO real keys are ever hardcoded here; empty key = provider disabled.
 *
 * generateText() walks the configured providers in priority order and
 * returns the first successful completion. When no provider is
 * configured, or every call fails, it returns null so callers fall back
 * to the on-device generators in huggingface.ts.
 */

export type ProviderKind = 'chat' | 'image' | 'generic';

export interface AIProvider {
  id: string;
  name: string;
  kind: ProviderKind;
  /** Name of the key inside Constants.expoConfig.extra */
  keyName: string;
  /** Name of an optional model override inside extra */
  modelKeyName: string;
  defaultModel: string;
}

export interface GenerateTextOptions {
  maxTokens?: number;
  temperature?: number;
  /** Per-attempt timeout in ms (default 15000) */
  timeoutMs?: number;
}

interface ProviderAdapter {
  generateText: (
    provider: AIProvider,
    apiKey: string,
    model: string,
    prompt: string,
    options: Required<GenerateTextOptions>
  ) => Promise<string | null>;
  generateImage?: (
    provider: AIProvider,
    apiKey: string,
    model: string,
    prompt: string,
    options: Required<GenerateTextOptions>
  ) => Promise<string | null>;
}

function getExtra(): Record<string, unknown> {
  return (Constants.expoConfig?.extra ?? {}) as Record<string, unknown>;
}

function readExtraString(name: string): string {
  const value = getExtra()[name];
  return typeof value === 'string' ? value.trim() : '';
}

export function getProviderKey(provider: AIProvider): string {
  return readExtraString(provider.keyName);
}

export function getProviderModel(provider: AIProvider): string {
  return readExtraString(provider.modelKeyName) || provider.defaultModel;
}

/**
 * fetch() with an AbortController timeout so a hung provider cannot
 * stall the whole fallback chain.
 */
async function fetchWithTimeout(
  url: string,
  init: RequestInit,
  timeoutMs: number
): Promise<Response> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    return await fetch(url, { ...init, signal: controller.signal });
  } finally {
    clearTimeout(timer);
  }
}

function cleanText(text: unknown): string | null {
  if (typeof text !== 'string') return null;
  const trimmed = text.trim();
  return trimmed.length > 0 ? trimmed : null;
}

/** Shared adapter for every OpenAI-compatible chat completions API. */
function openAICompatibleAdapter(baseUrl: string): ProviderAdapter {
  return {
    async generateText(provider, apiKey, model, prompt, options) {
      const response = await fetchWithTimeout(
        `${baseUrl}/chat/completions`,
        {
          method: 'POST',
          headers: {
            Authorization: `Bearer ${apiKey}`,
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            model,
            messages: [{ role: 'user', content: prompt }],
            max_tokens: options.maxTokens,
            temperature: options.temperature,
          }),
        },
        options.timeoutMs
      );
      if (!response.ok) return null;
      const data = await response.json();
      return cleanText(data?.choices?.[0]?.message?.content);
    },
  };
}

const anthropicAdapter: ProviderAdapter = {
  async generateText(provider, apiKey, model, prompt, options) {
    const response = await fetchWithTimeout(
      'https://api.anthropic.com/v1/messages',
      {
        method: 'POST',
        headers: {
          'x-api-key': apiKey,
          'anthropic-version': '2023-06-01',
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          model,
          max_tokens: options.maxTokens,
          messages: [{ role: 'user', content: prompt }],
        }),
      },
      options.timeoutMs
    );
    if (!response.ok) return null;
    const data = await response.json();
    return cleanText(data?.content?.[0]?.text);
  },
};

const geminiAdapter: ProviderAdapter = {
  async generateText(provider, apiKey, model, prompt, options) {
    const response = await fetchWithTimeout(
      `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${encodeURIComponent(apiKey)}`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          contents: [{ parts: [{ text: prompt }] }],
          generationConfig: {
            maxOutputTokens: options.maxTokens,
            temperature: options.temperature,
          },
        }),
      },
      options.timeoutMs
    );
    if (!response.ok) return null;
    const data = await response.json();
    return cleanText(data?.candidates?.[0]?.content?.parts?.[0]?.text);
  },
};

const cohereAdapter: ProviderAdapter = {
  async generateText(provider, apiKey, model, prompt, options) {
    const response = await fetchWithTimeout(
      'https://api.cohere.com/v2/chat',
      {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${apiKey}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          model,
          messages: [{ role: 'user', content: prompt }],
          max_tokens: options.maxTokens,
          temperature: options.temperature,
        }),
      },
      options.timeoutMs
    );
    if (!response.ok) return null;
    const data = await response.json();
    return cleanText(data?.message?.content?.[0]?.text);
  },
};

const huggingFaceAdapter: ProviderAdapter = {
  async generateText(provider, apiKey, model, prompt, options) {
    const response = await fetchWithTimeout(
      `https://api-inference.huggingface.co/models/${model}`,
      {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${apiKey}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          inputs: prompt,
          parameters: {
            max_new_tokens: options.maxTokens,
            temperature: options.temperature,
            return_full_text: false,
          },
        }),
      },
      options.timeoutMs
    );
    if (!response.ok) return null;
    const data = await response.json();
    const first = Array.isArray(data) ? data[0] : data;
    return cleanText(first?.generated_text);
  },
};

const stabilityAdapter: ProviderAdapter = {
  // Image-only provider: text generation is not supported.
  async generateText() {
    return null;
  },
  async generateImage(provider, apiKey, model, prompt, options) {
    const formData = new FormData();
    formData.append('prompt', prompt);
    formData.append('model', model);
    formData.append('output_format', 'png');
    const response = await fetchWithTimeout(
      'https://api.stability.ai/v2beta/stable-image/generate/core',
      {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${apiKey}`,
          Accept: 'application/json',
        },
        body: formData as unknown as RequestInit['body'],
      },
      options.timeoutMs
    );
    if (!response.ok) return null;
    const data = await response.json();
    return typeof data?.image === 'string' && data.image.length > 0
      ? `data:image/png;base64,${data.image}`
      : null;
  },
};

const replicateAdapter: ProviderAdapter = {
  async generateText(provider, apiKey, model, prompt, options) {
    const response = await fetchWithTimeout(
      `https://api.replicate.com/v1/models/${model}/predictions`,
      {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${apiKey}`,
          'Content-Type': 'application/json',
          Prefer: 'wait',
        },
        body: JSON.stringify({ input: { prompt } }),
      },
      options.timeoutMs
    );
    if (!response.ok) return null;
    const data = await response.json();
    const output = data?.output;
    if (typeof output === 'string') return cleanText(output);
    if (Array.isArray(output)) return cleanText(output.join(''));
    return null;
  },
  async generateImage(provider, apiKey, model, prompt, options) {
    const response = await fetchWithTimeout(
      `https://api.replicate.com/v1/models/${model}/predictions`,
      {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${apiKey}`,
          'Content-Type': 'application/json',
          Prefer: 'wait',
        },
        body: JSON.stringify({ input: { prompt } }),
      },
      options.timeoutMs
    );
    if (!response.ok) return null;
    const data = await response.json();
    const output = data?.output;
    if (typeof output === 'string') return output;
    if (Array.isArray(output) && typeof output[0] === 'string') return output[0];
    return null;
  },
};

const ADAPTERS: Record<string, ProviderAdapter> = {
  openai: openAICompatibleAdapter('https://api.openai.com/v1'),
  anthropic: anthropicAdapter,
  gemini: geminiAdapter,
  mistral: openAICompatibleAdapter('https://api.mistral.ai/v1'),
  groq: openAICompatibleAdapter('https://api.groq.com/openai/v1'),
  deepseek: openAICompatibleAdapter('https://api.deepseek.com/v1'),
  cohere: cohereAdapter,
  huggingface: huggingFaceAdapter,
  stability: stabilityAdapter,
  replicate: replicateAdapter,
};

/**
 * The provider registry, in fallback priority order.
 */
export const AI_PROVIDERS: AIProvider[] = [
  { id: 'openai', name: 'OpenAI', kind: 'chat', keyName: 'OPENAI_API_KEY', modelKeyName: 'OPENAI_MODEL', defaultModel: 'gpt-4o-mini' },
  { id: 'anthropic', name: 'Anthropic Claude', kind: 'chat', keyName: 'ANTHROPIC_API_KEY', modelKeyName: 'ANTHROPIC_MODEL', defaultModel: 'claude-3-5-haiku-latest' },
  { id: 'gemini', name: 'Google Gemini', kind: 'chat', keyName: 'GEMINI_API_KEY', modelKeyName: 'GEMINI_MODEL', defaultModel: 'gemini-1.5-flash' },
  { id: 'mistral', name: 'Mistral AI', kind: 'chat', keyName: 'MISTRAL_API_KEY', modelKeyName: 'MISTRAL_MODEL', defaultModel: 'mistral-small-latest' },
  { id: 'groq', name: 'Groq', kind: 'chat', keyName: 'GROQ_API_KEY', modelKeyName: 'GROQ_MODEL', defaultModel: 'llama-3.1-8b-instant' },
  { id: 'deepseek', name: 'DeepSeek', kind: 'chat', keyName: 'DEEPSEEK_API_KEY', modelKeyName: 'DEEPSEEK_MODEL', defaultModel: 'deepseek-chat' },
  { id: 'cohere', name: 'Cohere', kind: 'chat', keyName: 'COHERE_API_KEY', modelKeyName: 'COHERE_MODEL', defaultModel: 'command-r-08-2024' },
  { id: 'huggingface', name: 'HuggingFace Inference API', kind: 'chat', keyName: 'HUGGINGFACE_API_KEY', modelKeyName: 'HUGGINGFACE_MODEL', defaultModel: 'mistralai/Mistral-7B-Instruct-v0.2' },
  { id: 'stability', name: 'Stability AI', kind: 'image', keyName: 'STABILITY_API_KEY', modelKeyName: 'STABILITY_MODEL', defaultModel: 'stable-image-core' },
  { id: 'replicate', name: 'Replicate', kind: 'generic', keyName: 'REPLICATE_API_TOKEN', modelKeyName: 'REPLICATE_MODEL', defaultModel: 'meta/meta-llama-3-8b-instruct' },
];

const DEFAULT_OPTIONS: Required<GenerateTextOptions> = {
  maxTokens: 512,
  temperature: 0.7,
  timeoutMs: 15000,
};

/**
 * Providers whose API key is configured, in priority order.
 * Image-only providers are excluded from text generation.
 */
export function getConfiguredProviders(forText: boolean = true): AIProvider[] {
  return AI_PROVIDERS.filter((provider) => {
    if (forText && provider.kind === 'image') return false;
    return getProviderKey(provider).length > 0;
  });
}

/**
 * Generate text with the first configured provider that succeeds.
 * Returns null when no provider is configured or all attempts fail —
 * callers must then use their local fallback content.
 */
export async function generateText(
  prompt: string,
  options: GenerateTextOptions = {}
): Promise<string | null> {
  const resolved: Required<GenerateTextOptions> = { ...DEFAULT_OPTIONS, ...options };
  const configured = getConfiguredProviders(true);

  for (const provider of configured) {
    const adapter = ADAPTERS[provider.id];
    if (!adapter) continue;
    try {
      const text = await adapter.generateText(
        provider,
        getProviderKey(provider),
        getProviderModel(provider),
        prompt,
        resolved
      );
      if (text) return text;
    } catch (error) {
      console.warn(`AI provider ${provider.id} failed, trying next:`, error);
    }
  }

  return null;
}

/**
 * Generate an image (data URI or remote URL) with the first configured
 * image-capable provider. Returns null when none is configured or all fail.
 */
export async function generateImage(
  prompt: string,
  options: GenerateTextOptions = {}
): Promise<string | null> {
  const resolved: Required<GenerateTextOptions> = { ...DEFAULT_OPTIONS, ...options };
  const imageProviders = AI_PROVIDERS.filter(
    (provider) =>
      (provider.kind === 'image' || provider.kind === 'generic') &&
      getProviderKey(provider).length > 0
  );

  for (const provider of imageProviders) {
    const adapter = ADAPTERS[provider.id];
    if (!adapter?.generateImage) continue;
    try {
      const image = await adapter.generateImage(
        provider,
        getProviderKey(provider),
        getProviderModel(provider),
        prompt,
        resolved
      );
      if (image) return image;
    } catch (error) {
      console.warn(`AI image provider ${provider.id} failed, trying next:`, error);
    }
  }

  return null;
}

/**
 * Status of the multi-provider layer.
 */
export function getProvidersStatus(): {
  available: boolean;
  totalProviders: number;
  configuredProviders: string[];
} {
  const configured = AI_PROVIDERS.filter((p) => getProviderKey(p).length > 0);
  return {
    available: configured.length > 0,
    totalProviders: AI_PROVIDERS.length,
    configuredProviders: configured.map((p) => p.id),
  };
}
