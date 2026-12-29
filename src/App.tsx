import { useMemo, useState, type CSSProperties } from "react";
import TarotCardView from "@/components/TarotCardView";
import {
  drawDailyCard,
  drawThreeCardSpread,
  generateDailyReading,
  generateThreeCardReading,
  meaningOf,
  type DrawnCard,
} from "@/lib/reading";

const COLORS = {
  primary: "#9D4EDD",
  primaryLight: "#C77DFF",
  primaryDark: "#5A189A",
  background: "#0F0F1A",
  backgroundLight: "#1A1A2E",
  backgroundCard: "#16213E",
  backgroundElevated: "#1E1E3F",
  gold: "#FFD700",
  cyan: "#00F5FF",
  rose: "#FF6B9D",
  textPrimary: "#FFFFFF",
  textSecondary: "#B8B8D1",
  textMuted: "#6B6B8D",
  border: "#2D2D44",
};

const CASH_APP_TAG = "$StarzNakedTarot";
const BOOK_URL = "https://selar.com/8121728094";

const styles: Record<string, CSSProperties> = {
  page: {
    minHeight: "100vh",
    background: `radial-gradient(ellipse at 50% -10%, #3C096C 0%, ${COLORS.background} 55%)`,
    color: COLORS.textPrimary,
    overflowX: "hidden",
  },
  container: {
    maxWidth: 880,
    margin: "0 auto",
    padding: "0 16px 48px",
    position: "relative",
  },
  header: {
    textAlign: "center",
    padding: "48px 8px 8px",
  },
  eyebrow: {
    color: COLORS.gold,
    letterSpacing: 4,
    fontSize: 13,
    textTransform: "uppercase",
    margin: 0,
  },
  title: {
    fontSize: "clamp(2.2rem, 8vw, 3.6rem)",
    margin: "10px 0 6px",
    background: `linear-gradient(90deg, ${COLORS.primaryLight}, ${COLORS.gold}, ${COLORS.rose})`,
    WebkitBackgroundClip: "text",
    WebkitTextFillColor: "transparent",
    backgroundClip: "text",
    lineHeight: 1.1,
  },
  tagline: {
    color: COLORS.textSecondary,
    fontSize: 17,
    maxWidth: 560,
    margin: "0 auto",
    lineHeight: 1.55,
  },
  section: {
    background: COLORS.backgroundCard,
    border: `1px solid ${COLORS.border}`,
    borderRadius: 24,
    padding: "28px 20px 32px",
    marginTop: 28,
    boxShadow: "0 12px 40px rgba(0, 0, 0, 0.45)",
  },
  sectionTitle: {
    fontSize: "clamp(1.4rem, 5vw, 1.8rem)",
    margin: "0 0 6px",
    color: COLORS.textPrimary,
  },
  freeBadge: {
    display: "inline-block",
    background: COLORS.primaryDark,
    color: COLORS.textPrimary,
    border: `1px solid ${COLORS.primary}`,
    borderRadius: 9999,
    padding: "3px 12px",
    fontSize: 12,
    letterSpacing: 2,
    textTransform: "uppercase",
    verticalAlign: "middle",
    marginLeft: 10,
  },
  sectionText: {
    color: COLORS.textSecondary,
    lineHeight: 1.6,
    margin: "4px 0 0",
  },
  drawButton: {
    display: "inline-block",
    marginTop: 18,
    background: `linear-gradient(90deg, ${COLORS.primaryDark}, ${COLORS.primary})`,
    color: COLORS.textPrimary,
    border: `1px solid ${COLORS.primaryLight}`,
    borderRadius: 9999,
    padding: "14px 30px",
    fontSize: 17,
    fontWeight: 700,
    cursor: "pointer",
    boxShadow: "0 0 24px rgba(157, 78, 221, 0.5)",
  },
  cardRow: {
    display: "flex",
    flexWrap: "wrap",
    gap: 22,
    justifyContent: "center",
    marginTop: 26,
  },
  cardBlock: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    maxWidth: 240,
  },
  positionLabel: {
    color: COLORS.gold,
    letterSpacing: 3,
    fontSize: 13,
    textTransform: "uppercase",
    margin: "0 0 10px",
  },
  meaningBox: {
    marginTop: 16,
    background: COLORS.backgroundElevated,
    border: `1px solid ${COLORS.border}`,
    borderRadius: 16,
    padding: "14px 16px",
    width: "100%",
  },
  meaningTitle: {
    margin: "0 0 6px",
    fontSize: 17,
    color: COLORS.textPrimary,
  },
  keywords: {
    margin: "0 0 8px",
    color: COLORS.cyan,
    fontSize: 13,
    letterSpacing: 1,
  },
  meaningText: {
    margin: 0,
    color: COLORS.textSecondary,
    lineHeight: 1.6,
    fontSize: 15,
  },
  readingBox: {
    marginTop: 24,
    background: `linear-gradient(160deg, ${COLORS.backgroundElevated}, ${COLORS.backgroundLight})`,
    border: `1px solid ${COLORS.primary}`,
    borderRadius: 16,
    padding: "18px 20px",
  },
  readingTitle: {
    margin: "0 0 10px",
    color: COLORS.gold,
    fontSize: 15,
    letterSpacing: 2,
    textTransform: "uppercase",
  },
  readingParagraph: {
    margin: "0 0 12px",
    color: COLORS.textPrimary,
    lineHeight: 1.7,
    fontSize: 16,
  },
  premiumList: {
    color: COLORS.textSecondary,
    lineHeight: 1.9,
    paddingLeft: 20,
    margin: "12px 0 0",
  },
  cashTag: {
    fontSize: 22,
    fontWeight: 800,
    color: COLORS.gold,
    letterSpacing: 1,
  },
  copyButton: {
    marginLeft: 14,
    background: COLORS.backgroundElevated,
    color: COLORS.textPrimary,
    border: `1px solid ${COLORS.gold}`,
    borderRadius: 9999,
    padding: "9px 20px",
    fontSize: 15,
    fontWeight: 600,
    cursor: "pointer",
    verticalAlign: "middle",
  },
  bookLine: {
    marginTop: 18,
    color: COLORS.textSecondary,
    lineHeight: 1.6,
  },
  bookLink: {
    color: COLORS.primaryLight,
    fontWeight: 700,
  },
  footer: {
    textAlign: "center",
    color: COLORS.textMuted,
    fontSize: 14,
    lineHeight: 1.7,
    padding: "36px 12px 8px",
  },
};

function MeaningDetails({ drawn }: { drawn: DrawnCard }) {
  return (
    <div style={styles.meaningBox}>
      <h4 style={styles.meaningTitle}>
        {drawn.card.name} — {drawn.reversed ? "Reversed" : "Upright"}
      </h4>
      <p style={styles.keywords}>{drawn.card.keywords.join(" · ")}</p>
      <p style={styles.meaningText}>{meaningOf(drawn)}</p>
    </div>
  );
}

function DailySection() {
  const [drawn, setDrawn] = useState<DrawnCard | null>(null);
  const [revealed, setRevealed] = useState(false);

  const handleDraw = () => {
    setDrawn(drawDailyCard());
    setRevealed(false);
  };

  return (
    <section style={styles.section} aria-labelledby="daily-heading">
      <h2 id="daily-heading" style={styles.sectionTitle}>
        🌟 Daily Card <span style={styles.freeBadge}>Free</span>
      </h2>
      <p style={styles.sectionText}>
        One card, drawn fresh from the full 78-card deck, to set the tone for
        your day. Tap the card to reveal it.
      </p>
      {!drawn ? (
        <button type="button" style={styles.drawButton} onClick={handleDraw}>
          Draw my daily card
        </button>
      ) : (
        <>
          <div style={styles.cardRow}>
            <div style={styles.cardBlock}>
              <TarotCardView
                drawn={drawn}
                revealed={revealed}
                onReveal={() => setRevealed(true)}
              />
              {revealed && <MeaningDetails drawn={drawn} />}
            </div>
          </div>
          {revealed && (
            <div style={styles.readingBox}>
              <h3 style={styles.readingTitle}>Your reading</h3>
              <p style={styles.readingParagraph}>
                {generateDailyReading(drawn)}
              </p>
            </div>
          )}
          <button type="button" style={styles.drawButton} onClick={handleDraw}>
            Draw again
          </button>
        </>
      )}
    </section>
  );
}

function ThreeCardSection() {
  const [spread, setSpread] = useState<DrawnCard[] | null>(null);
  const [revealed, setRevealed] = useState<boolean[]>([false, false, false]);

  const handleDraw = () => {
    setSpread(drawThreeCardSpread());
    setRevealed([false, false, false]);
  };

  const revealCard = (index: number) => {
    setRevealed((prev) => prev.map((value, i) => (i === index ? true : value)));
  };

  const allRevealed = revealed.every(Boolean);
  const reading = useMemo(
    () => (spread && allRevealed ? generateThreeCardReading(spread) : null),
    [spread, allRevealed],
  );

  return (
    <section style={styles.section} aria-labelledby="spread-heading">
      <h2 id="spread-heading" style={styles.sectionTitle}>
        🔮 Past · Present · Future <span style={styles.freeBadge}>Free</span>
      </h2>
      <p style={styles.sectionText}>
        The classic three-card spread. Draw, then tap each card to flip it over
        and read the story the deck is telling.
      </p>
      {!spread ? (
        <button type="button" style={styles.drawButton} onClick={handleDraw}>
          Draw my three cards
        </button>
      ) : (
        <>
          <div style={styles.cardRow}>
            {spread.map((drawn, index) => (
              <div key={drawn.position} style={styles.cardBlock}>
                <p style={styles.positionLabel}>{drawn.position}</p>
                <TarotCardView
                  drawn={drawn}
                  revealed={revealed[index]}
                  onReveal={() => revealCard(index)}
                />
                {revealed[index] && <MeaningDetails drawn={drawn} />}
              </div>
            ))}
          </div>
          {reading && (
            <div style={styles.readingBox}>
              <h3 style={styles.readingTitle}>Your reading</h3>
              {reading.split("\n\n").map((paragraph) => (
                <p key={paragraph.slice(0, 32)} style={styles.readingParagraph}>
                  {paragraph}
                </p>
              ))}
            </div>
          )}
          <button type="button" style={styles.drawButton} onClick={handleDraw}>
            Draw a new spread
          </button>
        </>
      )}
    </section>
  );
}

function PremiumSection() {
  return (
    <section style={styles.section} aria-labelledby="premium-heading">
      <h2 id="premium-heading" style={styles.sectionTitle}>
        👑 Go Deeper with Starz Premium
      </h2>
      <p style={styles.sectionText}>
        The daily card and the three-card spread above are free here, always.
        Deeper spreads are coming with the paid Starz Naked Tarot app:
      </p>
      <ul style={styles.premiumList}>
        <li>🌙 Celtic Cross — the full 10-card deep dive</li>
        <li>💞 Relationship Spread — you, them, and the bond between</li>
        <li>💼 Career Path Spread — work, money, and your next move</li>
        <li>
          ✍️ A saved journal of every reading, so your story builds over time
        </li>
      </ul>
      <p style={styles.sectionText}>
        Premium is not on sale on this page yet — when the app opens, this is
        where you will find it. No charges, no sign-ups here today.
      </p>
    </section>
  );
}

function SupportSection() {
  const [copied, setCopied] = useState(false);

  const copyTag = async () => {
    try {
      await navigator.clipboard.writeText(CASH_APP_TAG);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section style={styles.section} aria-labelledby="support-heading">
      <h2 id="support-heading" style={styles.sectionTitle}>
        💖 Support Michelle
      </h2>
      <p style={styles.sectionText}>
        If a reading blessed you, you can send love back on Cash App:
      </p>
      <p>
        <span style={styles.cashTag}>{CASH_APP_TAG}</span>
        <button type="button" style={styles.copyButton} onClick={copyTag}>
          {copied ? "Copied ✓" : "Copy"}
        </button>
      </p>
      <p style={styles.bookLine}>
        Michelle&apos;s books are $100 each — including{" "}
        <a
          style={styles.bookLink}
          href={BOOK_URL}
          target="_blank"
          rel="noreferrer"
        >
          If I Was President
        </a>
        , available now on Selar.
      </p>
    </section>
  );
}

const STARS = [
  { top: "4%", left: "8%", size: 3, delay: "0s" },
  { top: "10%", left: "82%", size: 2, delay: "0.7s" },
  { top: "22%", left: "16%", size: 2, delay: "1.3s" },
  { top: "16%", left: "64%", size: 3, delay: "0.4s" },
  { top: "30%", left: "90%", size: 2, delay: "1.8s" },
  { top: "38%", left: "5%", size: 2, delay: "1.1s" },
  { top: "8%", left: "42%", size: 2, delay: "2.2s" },
  { top: "46%", left: "94%", size: 3, delay: "0.9s" },
];

function App() {
  return (
    <div style={styles.page}>
      <div aria-hidden="true">
        {STARS.map((star) => (
          <span
            key={`${star.top}-${star.left}`}
            className="star"
            style={{
              top: star.top,
              left: star.left,
              width: star.size,
              height: star.size,
              animationDelay: star.delay,
            }}
          />
        ))}
      </div>
      <div style={styles.container}>
        <header style={styles.header}>
          <p style={styles.eyebrow}>✦ Starz Naked Tarot ✦</p>
          <h1 style={styles.title}>Starz Naked Tarot</h1>
          <p style={styles.tagline}>
            Glamorous celestial readings from the full 78-card deck — drawn and
            read right here on your device, no sign-up, no waiting.
          </p>
        </header>

        <main>
          <DailySection />
          <ThreeCardSection />
          <PremiumSection />
          <SupportSection />
        </main>

        <footer style={styles.footer}>
          Starz Naked Tarot by Michelle McBean — Parapsychology of Jesus Christ.
          <br />
          Readings are for reflection and entertainment.
        </footer>
      </div>
    </div>
  );
}

export default App;
