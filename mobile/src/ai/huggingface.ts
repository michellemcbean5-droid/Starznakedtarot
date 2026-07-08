import Constants from 'expo-constants';

const HUGGINGFACE_API_KEY = Constants.expoConfig?.extra?.HUGGINGFACE_API_KEY || '';
const HUGGINGFACE_BASE_URL = 'https://api-inference.huggingface.co/models';

// Free HuggingFace models for tarot/astrology/text generation
const MODELS = {
  // Text generation for interpretations
  textGeneration: 'mistralai/Mistral-7B-Instruct-v0.2',
  // Sentiment analysis for mood-based readings
  sentiment: 'cardiffnlp/twitter-roberta-base-sentiment-latest',
  // Text classification for intent/topic
  classification: 'facebook/bart-large-mnli',
  // Summarization for long interpretations
  summarization: 'facebook/bart-large-cnn',
  // Question answering for tarot knowledge
  qa: 'deepset/roberta-base-squad2',
  // Feature extraction for semantic search
  embeddings: 'sentence-transformers/all-MiniLM-L6-v2',
};

interface HuggingFaceResponse {
  generated_text?: string;
  label?: string;
  score?: number;
  answer?: string;
  summary_text?: string;
  embedding?: number[];
}

/**
 * Call HuggingFace Inference API (free tier: 10k requests/month)
 */
async function callHuggingFace(
  model: string,
  inputs: unknown,
  options?: Record<string, unknown>
): Promise<HuggingFaceResponse[] | null> {
  try {
    const response = await fetch(`${HUGGINGFACE_BASE_URL}/${model}`, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${HUGGINGFACE_API_KEY}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ inputs, ...options }),
    });

    if (!response.ok) {
      console.warn(`HuggingFace API error: ${response.status}`);
      return null;
    }

    return await response.json();
  } catch (error) {
    console.warn('HuggingFace API call failed:', error);
    return null;
  }
}

/**
 * Generate AI tarot interpretation using HuggingFace
 * Falls back to local generation if API fails
 */
export async function generateTarotInterpretation(
  cards: { name: string; isReversed: boolean; positionMeaning: string }[],
  question?: string,
  mood?: string
): Promise<string> {
  const cardDescriptions = cards
    .map(
      (c, i) =>
        `Card ${i + 1}: ${c.name} ${c.isReversed ? '(Reversed)' : '(Upright)'} - Position: ${c.positionMeaning}`
    )
    .join('\n');

  const prompt = `You are a wise and compassionate tarot reader. Provide a deeply insightful, personalized tarot reading interpretation.

${question ? `The querent asks: "${question}"` : 'The querent seeks general guidance.'}
${mood ? `The querent's current mood: ${mood}` : ''}

Cards drawn:
${cardDescriptions}

Provide a thoughtful, empathetic interpretation that:
1. Connects the cards to each other and the querent's situation
2. Offers specific, actionable guidance
3. Ends with an empowering affirmation

Interpretation:`;

  // Try HuggingFace first
  if (HUGGINGFACE_API_KEY) {
    const result = await callHuggingFace(MODELS.textGeneration, prompt, {
      parameters: {
        max_new_tokens: 512,
        temperature: 0.7,
        top_p: 0.9,
        return_full_text: false,
      },
    });

    if (result && result[0]?.generated_text) {
      return result[0].generated_text.trim();
    }
  }

  // Fallback: local rule-based generation
  return generateLocalInterpretation(cards, question, mood);
}

/**
 * Generate local interpretation when AI API is unavailable
 */
function generateLocalInterpretation(
  cards: { name: string; isReversed: boolean; positionMeaning: string }[],
  question?: string,
  mood?: string
): string {
  const moodPrefix = mood
    ? `I sense you are feeling ${mood} today. The cards reflect this energy. `
    : '';

  const interpretations = cards.map((card) => {
    const direction = card.isReversed ? 'reversed' : 'upright';
    return `The ${card.name} in the ${direction} position at "${card.positionMeaning}" suggests a significant energy at play. ${card.isReversed ? 'This reversed position invites you to look inward and examine what may be blocked or hidden.' : 'This upright position illuminates the external forces and opportunities surrounding you.'}`;
  });

  const connection = cards.length > 1
    ? `\n\nTogether, these cards weave a story of ${cards.map((c) => c.name).join(' → ')}. The progression reveals a journey from ${cards[0].positionMeaning.toLowerCase()} toward ${cards[cards.length - 1].positionMeaning.toLowerCase()}.`
    : '';

  const questionContext = question
    ? `\n\nRegarding your question about "${question}", the cards encourage you to trust the process and remain open to unexpected insights.`
    : '';

  const affirmation = `\n\n✨ Affirmation: I trust the wisdom of the universe and embrace the journey ahead with an open heart and clear mind. ✨`;

  return `${moodPrefix}${interpretations.join('\n\n')}${connection}${questionContext}${affirmation}`;
}

/**
 * Analyze mood sentiment using HuggingFace
 */
export async function analyzeMood(text: string): Promise<{
  label: string;
  score: number;
} | null> {
  if (!HUGGINGFACE_API_KEY) return null;

  const result = await callHuggingFace(MODELS.sentiment, text);
  if (result && result[0]) {
    return {
      label: result[0].label || 'neutral',
      score: result[0].score || 0.5,
    };
  }
  return null;
}

/**
 * Generate daily horoscope insight using AI
 */
export async function generateHoroscopeInsight(
  sign: string,
  focus: 'love' | 'career' | 'health' | 'general' = 'general'
): Promise<string> {
  const prompt = `Generate a brief, inspiring horoscope insight for ${sign} focusing on ${focus} for today. Keep it under 100 words and make it empowering.`;

  if (HUGGINGFACE_API_KEY) {
    const result = await callHuggingFace(MODELS.textGeneration, prompt, {
      parameters: {
        max_new_tokens: 150,
        temperature: 0.8,
        return_full_text: false,
      },
    });

    if (result && result[0]?.generated_text) {
      return result[0].generated_text.trim();
    }
  }

  // Fallback
  const insights: Record<string, Record<string, string>> = {
    love: {
      Aries: 'Your passion is magnetic today. Express your feelings boldly.',
      Taurus: 'Stability and sensuality deepen your bonds. Enjoy intimate moments.',
      Gemini: 'Communication sparks romance. A witty conversation leads to connection.',
      Cancer: 'Emotional vulnerability strengthens your relationships. Open your heart.',
      Leo: 'Your warmth draws admirers. A grand gesture will be remembered.',
      Virgo: 'Practical acts of love speak volumes. Show you care through actions.',
      Libra: 'Harmony and beauty surround your love life. Plan something romantic.',
      Scorpio: 'Intense passion transforms your relationships. Dive deep.',
      Sagittarius: 'Adventure and romance go hand in hand. Explore together.',
      Capricorn: 'Commitment and loyalty are your love languages today.',
      Aquarius: 'Intellectual connection ignites sparks. Share your unique perspective.',
      Pisces: 'Romantic dreams manifest. Express your deepest feelings through art.',
    },
    career: {
      Aries: 'Leadership opportunities arise. Take charge with confidence.',
      Taurus: 'Steady progress brings rewards. Your patience pays off.',
      Gemini: 'Networking opens new doors. Share your ideas widely.',
      Cancer: 'Trust your intuition in business decisions. Your instincts are sharp.',
      Leo: 'Your creative vision impresses superiors. Shine brightly.',
      Virgo: 'Attention to detail sets you apart. Refine and perfect your work.',
      Libra: 'Diplomacy resolves workplace tensions. Be the mediator.',
      Scorpio: 'Research and investigation yield breakthroughs. Dig deeper.',
      Sagittarius: 'Big ideas gain traction. Think globally, act boldly.',
      Capricorn: 'Ambition and discipline drive success. Climb steadily.',
      Aquarius: 'Innovation sets you apart. Challenge the status quo.',
      Pisces: 'Creative solutions emerge from intuition. Trust your imagination.',
    },
    health: {
      Aries: 'Channel your energy into physical activity. Exercise invigorates you.',
      Taurus: 'Ground yourself in nature. Gardening or walking restores balance.',
      Gemini: 'Mental stimulation is key. Read, learn, or engage in lively discussion.',
      Cancer: 'Emotional well-being is paramount. Practice self-care rituals.',
      Leo: 'Expressive movement like dance boosts your vitality. Play and perform.',
      Virgo: 'Establish healthy routines. Consistency brings lasting wellness.',
      Libra: 'Balance activity with rest. Yoga and meditation restore harmony.',
      Scorpio: 'Deep cleansing — physical or emotional — brings renewal.',
      Sagittarius: 'Outdoor activities rejuvenate your spirit. Explore nature.',
      Capricorn: 'Discipline in your wellness routine yields lasting benefits.',
      Aquarius: 'Try new fitness trends or technology. Innovation energizes you.',
      Pisces: 'Water-based activities soothe your soul. Swim or meditate near water.',
    },
    general: {
      Aries: 'Bold action brings results today. Trust your instincts and lead.',
      Taurus: 'Stability and comfort are your allies. Create beauty around you.',
      Gemini: 'Communication flows effortlessly. Share your ideas with the world.',
      Cancer: 'Your intuition is heightened. Trust your inner guidance.',
      Leo: 'Your natural charisma shines. Step into the spotlight.',
      Virgo: 'Attention to detail brings success. Your analytical mind solves problems.',
      Libra: 'Balance and harmony are your themes. Seek beauty in all things.',
      Scorpio: 'Transformation and depth characterize your day. Embrace intensity.',
      Sagittarius: 'Adventure calls to your free spirit. Expand your horizons.',
      Capricorn: 'Ambition and discipline drive your success. Stay focused.',
      Aquarius: 'Innovation and originality set you apart. Think differently.',
      Pisces: 'Creativity and compassion flow through you. Express your artistic gifts.',
    },
  };

  return insights[focus]?.[sign] || insights.general[sign] || 'The stars align in your favor today. Trust the journey.';
}

/**
 * Generate dream interpretation using AI
 */
export async function interpretDream(dreamText: string): Promise<string> {
  const prompt = `You are a dream interpreter with deep knowledge of symbolism and psychology. Interpret the following dream with compassion and insight:

Dream: "${dreamText}"

Provide a meaningful interpretation that connects symbols to the dreamer's subconscious, offers psychological insight, and ends with an empowering message. Keep it under 200 words.`;

  if (HUGGINGFACE_API_KEY) {
    const result = await callHuggingFace(MODELS.textGeneration, prompt, {
      parameters: {
        max_new_tokens: 300,
        temperature: 0.7,
        return_full_text: false,
      },
    });

    if (result && result[0]?.generated_text) {
      return result[0].generated_text.trim();
    }
  }

  // Fallback dream interpretation
  const commonSymbols: Record<string, string> = {
    water: 'emotions and the unconscious mind',
    flying: 'freedom, ambition, or escaping constraints',
    falling: 'loss of control, insecurity, or fear of failure',
    teeth: 'anxiety about appearance, communication, or powerlessness',
    snake: 'transformation, hidden fears, or healing energy',
    house: 'the self, with different rooms representing aspects of your psyche',
    death: 'transformation, endings, and new beginnings',
    money: 'self-worth, power, or material concerns',
    fire: 'passion, transformation, or destructive anger',
    car: 'your life journey and sense of control',
    baby: 'new beginnings, innocence, or vulnerable aspects of yourself',
    animal: 'instincts, natural drives, or aspects of your personality',
  };

  const lowerDream = dreamText.toLowerCase();
  const foundSymbols = Object.keys(commonSymbols).filter((s) => lowerDream.includes(s));

  if (foundSymbols.length === 0) {
    return `Your dream carries unique symbolism that reflects your personal journey. Dreams are the language of the subconscious, processing emotions and experiences from your waking life. Pay attention to how you felt in the dream — those emotions often hold the key to its meaning. Trust your intuition as you reflect on this dream's message for you. ✨`;
  }

  const symbolInterpretations = foundSymbols
    .map((s) => `The presence of **${s}** suggests ${commonSymbols[s]}.`)
    .join(' ');

  return `Your dream reveals powerful symbolism from your subconscious. ${symbolInterpretations}

This dream appears to be processing emotions and experiences from your waking life. The combination of these symbols suggests a period of inner transformation and self-discovery. Trust your intuition as you reflect on this dream's deeper meaning — your subconscious is guiding you toward greater self-awareness. ✨`;
}

/**
 * Generate compatibility reading between two zodiac signs
 */
export async function generateCompatibility(
  sign1: string,
  sign2: string
): Promise<string> {
  const prompt = `Provide a brief, insightful compatibility reading between ${sign1} and ${sign2}. Focus on their strengths as a pair, potential challenges, and advice for harmony. Keep it under 150 words and make it warm and encouraging.`;

  if (HUGGINGFACE_API_KEY) {
    const result = await callHuggingFace(MODELS.textGeneration, prompt, {
      parameters: {
        max_new_tokens: 200,
        temperature: 0.7,
        return_full_text: false,
      },
    });

    if (result && result[0]?.generated_text) {
      return result[0].generated_text.trim();
    }
  }

  // Fallback compatibility
  const elements: Record<string, string> = {
    Aries: 'fire', Leo: 'fire', Sagittarius: 'fire',
    Taurus: 'earth', Virgo: 'earth', Capricorn: 'earth',
    Gemini: 'air', Libra: 'air', Aquarius: 'air',
    Cancer: 'water', Scorpio: 'water', Pisces: 'water',
  };

  const e1 = elements[sign1];
  const e2 = elements[sign2];

  let harmony = '';
  if (e1 === e2) {
    harmony = 'share the same elemental energy, creating deep understanding and natural harmony';
  } else if (
    (e1 === 'fire' && e2 === 'air') ||
    (e1 === 'air' && e2 === 'fire') ||
    (e1 === 'water' && e2 === 'earth') ||
    (e1 === 'earth' && e2 === 'water')
  ) {
    harmony = 'complement each other beautifully, with one providing energy and the other providing stability';
  } else {
    harmony = 'offer each other growth opportunities through their different elemental natures';
  }

  return `The cosmic dance between ${sign1} and ${sign2} reveals a fascinating connection. As ${e1} and ${e2} signs, you ${harmony}.

Your strengths together: ${sign1}'s natural gifts blend with ${sign2}'s unique qualities to create a dynamic partnership. You challenge each other to grow while providing comfort and support.

Potential challenges: Differences in communication styles and emotional needs may require patience and understanding.

Advice: Honor your differences as strengths. Communication and mutual respect will transform any challenge into an opportunity for deeper connection. ✨`;
}

/**
 * Generate daily affirmation based on mood and tarot card
 */
export async function generateDailyAffirmation(
  mood?: string,
  cardName?: string
): Promise<string> {
  const prompt = `Generate a powerful, personalized daily affirmation${mood ? ` for someone feeling ${mood}` : ''}${cardName ? ` who drew the ${cardName} card` : ''}. Make it inspiring, under 50 words, and deeply empowering.`;

  if (HUGGINGFACE_API_KEY) {
    const result = await callHuggingFace(MODELS.textGeneration, prompt, {
      parameters: {
        max_new_tokens: 100,
        temperature: 0.8,
        return_full_text: false,
      },
    });

    if (result && result[0]?.generated_text) {
      return result[0].generated_text.trim();
    }
  }

  // Fallback affirmations
  const affirmations = [
    'I am the author of my own destiny, and today I choose abundance.',
    'The universe conspires in my favor, and I trust the journey.',
    'I release what no longer serves me and welcome new blessings.',
    'My intuition is my superpower, and I trust it completely.',
    'I am worthy of love, success, and all the good things life offers.',
    'Every challenge is an opportunity for growth and transformation.',
    'I radiate positive energy and attract miracles into my life.',
    'Today, I step into my power with confidence and grace.',
  ];

  return affirmations[Math.floor(Math.random() * affirmations.length)];
}

/**
 * Check if AI features are available
 */
export function isAIAvailable(): boolean {
  return !!HUGGINGFACE_API_KEY;
}

/**
 * Get AI feature status
 */
export function getAIStatus(): {
  available: boolean;
  provider: string;
  models: string[];
} {
  return {
    available: isAIAvailable(),
    provider: 'HuggingFace Inference API',
    models: Object.values(MODELS),
  };
}

export { MODELS };
