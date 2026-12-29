import { describe, it, expect, beforeEach, afterEach, jest } from '@jest/globals';
import Constants from 'expo-constants';
import {
  AI_PROVIDERS,
  getConfiguredProviders,
  getProvidersStatus,
  generateText,
  generateImage,
} from '../src/ai/providers';

// The expo-constants mock in tests/setup.ts exposes a mutable
// expoConfig.extra object, which the provider layer reads at call time.
const extra = () =>
  (Constants as unknown as { expoConfig: { extra: Record<string, string> } })
    .expoConfig.extra;

const ALL_KEY_NAMES = [
  'OPENAI_API_KEY',
  'ANTHROPIC_API_KEY',
  'GEMINI_API_KEY',
  'MISTRAL_API_KEY',
  'GROQ_API_KEY',
  'DEEPSEEK_API_KEY',
  'COHERE_API_KEY',
  'HUGGINGFACE_API_KEY',
  'STABILITY_API_KEY',
  'REPLICATE_API_TOKEN',
];

const originalFetch = global.fetch;
let fetchMock: jest.MockedFunction<typeof fetch>;

function mockJsonResponse(body: unknown, ok: boolean = true, status: number = 200) {
  return {
    ok,
    status,
    json: () => Promise.resolve(body),
  } as Response;
}

beforeEach(() => {
  for (const name of ALL_KEY_NAMES) {
    delete extra()[name];
  }
  fetchMock = jest.fn() as jest.MockedFunction<typeof fetch>;
  global.fetch = fetchMock;
});

afterEach(() => {
  global.fetch = originalFetch;
  // Restore the setup.ts default so other suites are unaffected.
  extra().HUGGINGFACE_API_KEY = 'test-api-key';
});

describe('Provider registry', () => {
  it('lists exactly 10 providers with unique ids', () => {
    expect(AI_PROVIDERS).toHaveLength(10);
    const ids = AI_PROVIDERS.map((p) => p.id);
    expect(new Set(ids).size).toBe(10);
  });

  it('covers the 10 expected providers', () => {
    const ids = AI_PROVIDERS.map((p) => p.id);
    expect(ids).toEqual([
      'openai',
      'anthropic',
      'gemini',
      'mistral',
      'groq',
      'deepseek',
      'cohere',
      'huggingface',
      'stability',
      'replicate',
    ]);
  });
});

describe('No keys configured', () => {
  it('getConfiguredProviders is empty', () => {
    expect(getConfiguredProviders()).toEqual([]);
  });

  it('generateText returns null so local fallbacks are used', async () => {
    const result = await generateText('Tell me about The Fool');
    expect(result).toBeNull();
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it('status reports unavailable with zero configured providers', () => {
    const status = getProvidersStatus();
    expect(status.available).toBe(false);
    expect(status.totalProviders).toBe(10);
    expect(status.configuredProviders).toEqual([]);
  });
});

describe('Fallback chain', () => {
  it('falls through to the next provider when the first fetch rejects', async () => {
    extra().OPENAI_API_KEY = 'sk-openai-test';
    extra().ANTHROPIC_API_KEY = 'sk-anthropic-test';

    fetchMock
      .mockRejectedValueOnce(new Error('network down'))
      .mockResolvedValueOnce(
        mockJsonResponse({ content: [{ text: 'Claude says hello' }] })
      );

    const result = await generateText('Hello');
    expect(result).toBe('Claude says hello');
    expect(fetchMock).toHaveBeenCalledTimes(2);
    expect(String(fetchMock.mock.calls[0][0])).toContain('api.openai.com');
    expect(String(fetchMock.mock.calls[1][0])).toContain('api.anthropic.com');
  });

  it('returns the first provider text and does not call later providers', async () => {
    extra().OPENAI_API_KEY = 'sk-openai-test';
    extra().ANTHROPIC_API_KEY = 'sk-anthropic-test';

    fetchMock.mockResolvedValueOnce(
      mockJsonResponse({ choices: [{ message: { content: 'OpenAI reply' } }] })
    );

    const result = await generateText('Hello');
    expect(result).toBe('OpenAI reply');
    expect(fetchMock).toHaveBeenCalledTimes(1);
  });

  it('treats a non-200 response as failure and falls through', async () => {
    extra().OPENAI_API_KEY = 'sk-openai-test';
    extra().GROQ_API_KEY = 'gsk-test';

    fetchMock
      .mockResolvedValueOnce(mockJsonResponse({ error: 'bad key' }, false, 401))
      .mockResolvedValueOnce(
        mockJsonResponse({ choices: [{ message: { content: 'Groq reply' } }] })
      );

    const result = await generateText('Hello');
    expect(result).toBe('Groq reply');
    expect(fetchMock).toHaveBeenCalledTimes(2);
  });

  it('treats an empty completion as failure and falls through', async () => {
    extra().OPENAI_API_KEY = 'sk-openai-test';
    extra().MISTRAL_API_KEY = 'mistral-test';

    fetchMock
      .mockResolvedValueOnce(
        mockJsonResponse({ choices: [{ message: { content: '   ' } }] })
      )
      .mockResolvedValueOnce(
        mockJsonResponse({ choices: [{ message: { content: 'Mistral reply' } }] })
      );

    const result = await generateText('Hello');
    expect(result).toBe('Mistral reply');
  });

  it('returns null when every configured provider fails', async () => {
    extra().OPENAI_API_KEY = 'sk-openai-test';
    fetchMock.mockRejectedValue(new Error('offline'));

    const result = await generateText('Hello');
    expect(result).toBeNull();
  });
});

describe('Adapters', () => {
  it('OpenAI-compatible adapter sends the configured base URL, model and auth header', async () => {
    extra().OPENAI_API_KEY = 'sk-openai-test';
    fetchMock.mockResolvedValueOnce(
      mockJsonResponse({ choices: [{ message: { content: 'ok' } }] })
    );

    await generateText('Ping', { maxTokens: 42, temperature: 0.3 });

    const [url, init] = fetchMock.mock.calls[0];
    expect(String(url)).toBe('https://api.openai.com/v1/chat/completions');
    const headers = (init as RequestInit).headers as Record<string, string>;
    expect(headers.Authorization).toBe('Bearer sk-openai-test');
    const body = JSON.parse(String((init as RequestInit).body));
    expect(body.model).toBe('gpt-4o-mini');
    expect(body.max_tokens).toBe(42);
    expect(body.messages[0].content).toBe('Ping');
  });

  it('Gemini adapter embeds the model in the URL and parses candidates', async () => {
    extra().GEMINI_API_KEY = 'gemini-test';
    fetchMock.mockResolvedValueOnce(
      mockJsonResponse({
        candidates: [{ content: { parts: [{ text: 'Gemini reply' }] } }],
      })
    );

    const result = await generateText('Hello');
    expect(result).toBe('Gemini reply');
    expect(String(fetchMock.mock.calls[0][0])).toContain(
      'models/gemini-1.5-flash:generateContent'
    );
  });

  it('Cohere adapter parses message.content text parts', async () => {
    extra().COHERE_API_KEY = 'cohere-test';
    fetchMock.mockResolvedValueOnce(
      mockJsonResponse({ message: { content: [{ text: 'Cohere reply' }] } })
    );

    const result = await generateText('Hello');
    expect(result).toBe('Cohere reply');
    expect(String(fetchMock.mock.calls[0][0])).toBe('https://api.cohere.com/v2/chat');
  });

  it('HuggingFace adapter parses generated_text arrays', async () => {
    extra().HUGGINGFACE_API_KEY = 'hf-test';
    fetchMock.mockResolvedValueOnce(
      mockJsonResponse([{ generated_text: 'HF reply' }])
    );

    const result = await generateText('Hello');
    expect(result).toBe('HF reply');
    expect(String(fetchMock.mock.calls[0][0])).toContain(
      'api-inference.huggingface.co/models/mistralai/Mistral-7B-Instruct-v0.2'
    );
  });

  it('image-only Stability provider is skipped for text generation', async () => {
    extra().STABILITY_API_KEY = 'sk-stability-test';
    const result = await generateText('Hello');
    expect(result).toBeNull();
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it('generateImage returns a data URI from Stability', async () => {
    extra().STABILITY_API_KEY = 'sk-stability-test';
    fetchMock.mockResolvedValueOnce(mockJsonResponse({ image: 'aGVsbG8=' }));

    const result = await generateImage('A golden tarot card');
    expect(result).toBe('data:image/png;base64,aGVsbG8=');
    expect(String(fetchMock.mock.calls[0][0])).toContain('api.stability.ai');
  });
});
