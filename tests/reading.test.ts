import { describe, it, expect } from "vitest";
import { TAROT_DECK } from "../src/data/tarotDeck";
import {
  drawDailyCard,
  drawThreeCardSpread,
  generateDailyReading,
  generateThreeCardReading,
  meaningOf,
  THREE_CARD_POSITIONS,
} from "../src/lib/reading";

describe("TAROT_DECK", () => {
  it("contains the full 78-card deck", () => {
    expect(TAROT_DECK).toHaveLength(78);
    expect(new Set(TAROT_DECK.map((card) => card.id)).size).toBe(78);
    expect(TAROT_DECK.filter((card) => card.arcana === "major")).toHaveLength(
      22,
    );
    expect(TAROT_DECK.filter((card) => card.arcana === "minor")).toHaveLength(
      56,
    );
  });

  it("gives every card a name, keywords, and both meanings", () => {
    for (const card of TAROT_DECK) {
      expect(card.name.length).toBeGreaterThan(0);
      expect(card.keywords.length).toBeGreaterThan(0);
      expect(card.meaningUpright.length).toBeGreaterThan(0);
      expect(card.meaningReversed.length).toBeGreaterThan(0);
    }
  });
});

describe("drawing", () => {
  it("draws a daily card from the deck", () => {
    const drawn = drawDailyCard(() => 0);
    expect(TAROT_DECK).toContainEqual(drawn.card);
    expect(drawn.position).toBe("Your card for today");
  });

  it("draws three unique cards for Past, Present, Future", () => {
    const spread = drawThreeCardSpread(() => 0.99);
    expect(spread.map((drawn) => drawn.position)).toEqual([
      ...THREE_CARD_POSITIONS,
    ]);
    expect(new Set(spread.map((drawn) => drawn.card.id)).size).toBe(3);
  });

  it("marks a card reversed when the random roll is under the threshold", () => {
    const drawn = drawDailyCard(() => 0);
    expect(drawn.reversed).toBe(true);
    expect(meaningOf(drawn)).toBe(drawn.card.meaningReversed);
  });
});

describe("local readings", () => {
  it("generates a daily reading that names the card and its meaning", () => {
    const drawn = drawDailyCard(() => 0.99);
    const reading = generateDailyReading(drawn);
    expect(reading).toContain(drawn.card.name);
    expect(reading).toContain(meaningOf(drawn));
  });

  it("generates a three-card reading covering every position", () => {
    const spread = drawThreeCardSpread(() => 0.99);
    const reading = generateThreeCardReading(spread);
    for (const drawn of spread) {
      expect(reading).toContain(drawn.card.name);
    }
    expect(reading).toContain("In your past");
    expect(reading).toContain("Right now");
    expect(reading).toContain("Ahead of you");
  });

  it("rejects the wrong number of cards for a three-card reading", () => {
    expect(() => generateThreeCardReading([drawDailyCard()])).toThrow();
  });
});
