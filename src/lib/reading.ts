import { TAROT_DECK, type TarotCard } from "@/data/tarotDeck";

/**
 * Local reading engine.
 *
 * Following the project's "AI with local fallback" pattern (see AGENTS.md),
 * readings are generated entirely on-device from the drawn cards' own
 * meanings. No external API key is required and nothing leaves the browser.
 */

export interface DrawnCard {
  card: TarotCard;
  reversed: boolean;
  position: string;
}

export type RandomFn = () => number;

/** Chance that any single drawn card lands reversed. */
export const REVERSED_CHANCE = 0.3;

const DAILY_POSITION = "Your card for today";
export const THREE_CARD_POSITIONS = ["Past", "Present", "Future"] as const;

/** Fisher-Yates shuffle of the full deck, returning a copy. */
export function shuffledDeck(random: RandomFn = Math.random): TarotCard[] {
  const deck = [...TAROT_DECK];
  for (let i = deck.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1));
    [deck[i], deck[j]] = [deck[j], deck[i]];
  }
  return deck;
}

function drawFrom(
  deck: TarotCard[],
  positions: string[],
  random: RandomFn,
): DrawnCard[] {
  return positions.map((position, index) => ({
    card: deck[index],
    reversed: random() < REVERSED_CHANCE,
    position,
  }));
}

/** Draw the free daily card: a single card drawn from a fresh shuffle. */
export function drawDailyCard(random: RandomFn = Math.random): DrawnCard {
  return drawFrom(shuffledDeck(random), [DAILY_POSITION], random)[0];
}

/** Draw the free three-card Past / Present / Future spread. */
export function drawThreeCardSpread(
  random: RandomFn = Math.random,
): DrawnCard[] {
  return drawFrom(shuffledDeck(random), [...THREE_CARD_POSITIONS], random);
}

export function meaningOf(drawn: DrawnCard): string {
  return drawn.reversed
    ? drawn.card.meaningReversed
    : drawn.card.meaningUpright;
}

function orientationWord(drawn: DrawnCard): string {
  return drawn.reversed ? "reversed" : "upright";
}

function keywordLine(drawn: DrawnCard): string {
  return drawn.card.keywords.slice(0, 3).join(" · ");
}

/**
 * Generate a written reading for a single daily card, composed locally from
 * the card's keywords and meaning.
 */
export function generateDailyReading(drawn: DrawnCard): string {
  const { card } = drawn;
  const direction = drawn.reversed
    ? "The reversal asks you to look inward today — the energy is present, but blocked or turned on its head."
    : "This energy is flowing freely today — lean into it.";
  return [
    `Today the universe deals you ${card.name} (${orientationWord(drawn)}).`,
    `Its themes: ${keywordLine(drawn)}.`,
    meaningOf(drawn),
    direction,
    "Carry this card with you: notice where its story shows up in your day, and let it guide one small, brave choice.",
  ].join(" ");
}

const POSITION_INTROS: Record<string, string> = {
  Past: "In your past",
  Present: "Right now",
  Future: "Ahead of you",
};

/**
 * Generate a written three-card reading that weaves the Past, Present and
 * Future positions into one short narrative, composed locally from the
 * drawn cards' meanings.
 */
export function generateThreeCardReading(drawnCards: DrawnCard[]): string {
  if (drawnCards.length !== THREE_CARD_POSITIONS.length) {
    throw new Error(
      `Three-card reading needs exactly 3 cards, got ${drawnCards.length}`,
    );
  }
  const parts = drawnCards.map((drawn) => {
    const intro = POSITION_INTROS[drawn.position] ?? drawn.position;
    return `${intro}, ${drawn.card.name} (${orientationWord(drawn)}) — ${keywordLine(drawn)}. ${meaningOf(drawn)}`;
  });

  const [past, present, future] = drawnCards;
  const closing = [
    `The thread of this reading: ${past.card.name} shaped where you stand, ${present.card.name} is the energy in your hands today, and ${future.card.name} points to where the path leads if you stay true to it.`,
    present.reversed || future.reversed
      ? "Where a card lies reversed, go gently — the lesson there is asking for patience, not force."
      : "With every card upright, the way forward is clear — trust the momentum.",
  ].join(" ");

  return [...parts, closing].join("\n\n");
}
