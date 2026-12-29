import type { DrawnCard } from "@/lib/reading";
import styles from "./TarotCardView.module.css";

const SUIT_SYMBOLS: Record<string, string> = {
  wands: "🪄",
  cups: "🏆",
  swords: "⚔️",
  pentacles: "⭐",
};

const ROMAN_NUMERALS = [
  "0",
  "I",
  "II",
  "III",
  "IV",
  "V",
  "VI",
  "VII",
  "VIII",
  "IX",
  "X",
  "XI",
  "XII",
  "XIII",
  "XIV",
  "XV",
  "XVI",
  "XVII",
  "XVIII",
  "XIX",
  "XX",
  "XXI",
];

interface TarotCardViewProps {
  drawn: DrawnCard;
  revealed: boolean;
  onReveal?: () => void;
}

/**
 * A single tarot card with a 3D flip reveal. Face-down cards can be clicked
 * (or activated by keyboard) to flip over; a reversed draw is shown rotated
 * 180 degrees once revealed.
 */
export default function TarotCardView({
  drawn,
  revealed,
  onReveal,
}: TarotCardViewProps) {
  const { card, reversed } = drawn;
  const symbol =
    card.arcana === "major"
      ? "🌙"
      : (card.suit && SUIT_SYMBOLS[card.suit]) || "✦";
  const numeral =
    card.arcana === "major"
      ? (ROMAN_NUMERALS[card.id] ?? "")
      : card.number != null
        ? String(card.number)
        : "";

  const face = (
    <div className={`${styles.inner} ${revealed ? styles.flipped : ""}`}>
      <div className={`${styles.face} ${styles.back}`} aria-hidden={revealed}>
        <div className={styles.backPattern}>
          <span className={styles.backStar}>✦</span>
          <span className={styles.backMoon}>☾</span>
          <span className={styles.backStar}>✦</span>
        </div>
        <p className={styles.backLabel}>STARZ</p>
      </div>
      <div
        className={`${styles.face} ${styles.front} ${reversed ? styles.reversed : ""}`}
        aria-hidden={!revealed}
      >
        <span className={styles.numeral}>{numeral}</span>
        <span className={styles.symbol}>{symbol}</span>
        <span className={styles.cardName}>{card.name}</span>
        <span className={styles.orientation}>
          {reversed ? "Reversed" : "Upright"}
        </span>
      </div>
    </div>
  );

  if (!revealed && onReveal) {
    return (
      <button
        type="button"
        className={styles.cardButton}
        onClick={onReveal}
        aria-label={`Reveal ${drawn.position} card`}
      >
        {face}
      </button>
    );
  }

  return (
    <div
      className={styles.cardStatic}
      role="img"
      aria-label={
        revealed
          ? `${card.name}, ${reversed ? "reversed" : "upright"}`
          : `Face-down card for ${drawn.position}`
      }
    >
      {face}
    </div>
  );
}
