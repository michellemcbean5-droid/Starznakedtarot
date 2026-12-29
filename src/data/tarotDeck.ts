/**
 * Tarot deck data for the Starz Naked Tarot web app.
 *
 * Ported from the mobile app's constants (mobile/src/constants/tarotData.ts),
 * which carry the full 78-card Rider-Waite deck: names, keywords, and upright
 * and reversed meanings. The mobile-only `imageUrl` field is omitted on web —
 * card faces are rendered with the app's own celestial styling instead.
 */

export interface TarotCard {
  id: number;
  name: string;
  arcana: "major" | "minor";
  suit?: "wands" | "cups" | "swords" | "pentacles";
  number?: number;
  keywords: string[];
  meaningUpright: string;
  meaningReversed: string;
  element?: "fire" | "water" | "air" | "earth";
  planet?: string;
  zodiac?: string;
  description: string;
}

export const TAROT_DECK: TarotCard[] = [
  // Major Arcana
  {
    id: 0,
    name: "The Fool",
    arcana: "major",
    keywords: ["new beginnings", "innocence", "spontaneity", "free spirit"],
    meaningUpright:
      "A new journey begins. Embrace the unknown with an open heart and childlike wonder. Trust in the universe to guide your steps.",
    meaningReversed:
      "Take caution before leaping. Recklessness or naivety may lead to unwanted consequences. Ground yourself before proceeding.",
    element: "air",
    planet: "Uranus",
    description:
      "The Fool stands at the edge of a cliff, ready to step into the unknown. He carries all he needs in a small pouch.",
  },
  {
    id: 1,
    name: "The Magician",
    arcana: "major",
    keywords: ["manifestation", "resourcefulness", "power", "inspired action"],
    meaningUpright:
      "You have all the tools you need to succeed. Channel your willpower and transform your dreams into reality.",
    meaningReversed:
      "Manipulation or untapped potential. Be wary of illusion and ensure your intentions are pure.",
    element: "air",
    planet: "Mercury",
    description:
      "The Magician stands before his altar, one hand raised to the heavens, the other pointing to earth.",
  },
  {
    id: 2,
    name: "The High Priestess",
    arcana: "major",
    keywords: [
      "intuition",
      "sacred knowledge",
      "divine feminine",
      "subconscious",
    ],
    meaningUpright:
      "Trust your inner voice. Hidden knowledge is being revealed to you through dreams and intuition.",
    meaningReversed:
      "Secrets, disconnected intuition, or hidden agendas. Take time to reconnect with your inner wisdom.",
    element: "water",
    planet: "Moon",
    description:
      "The High Priestess sits between the pillars of light and darkness, holding the scroll of hidden knowledge.",
  },
  {
    id: 3,
    name: "The Empress",
    arcana: "major",
    keywords: ["femininity", "beauty", "nature", "nurturing", "abundance"],
    meaningUpright:
      "Abundance flows to you. Embrace creativity, sensuality, and the nurturing energy of the divine feminine.",
    meaningReversed:
      "Creative block, dependence on others, or neglecting self-care. Reconnect with nature and your body.",
    element: "earth",
    planet: "Venus",
    description:
      "The Empress sits in a lush garden, surrounded by wheat and flowing water, pregnant with creative potential.",
  },
  {
    id: 4,
    name: "The Emperor",
    arcana: "major",
    keywords: ["authority", "structure", "father figure", "control"],
    meaningUpright:
      "Take charge of your life with discipline and structure. Leadership and stability bring success.",
    meaningReversed:
      "Tyranny, rigidity, or lack of discipline. Balance authority with compassion.",
    element: "fire",
    planet: "Mars",
    description:
      "The Emperor sits on his throne of stone, holding the orb and scepter, embodying worldly power.",
  },
  {
    id: 5,
    name: "The Hierophant",
    arcana: "major",
    keywords: [
      "spiritual wisdom",
      "religious beliefs",
      "conformity",
      "tradition",
    ],
    meaningUpright:
      "Seek wisdom from tradition and spiritual teachers. Conventional approaches will serve you now.",
    meaningReversed:
      "Rebellion against tradition, non-conformity, or challenging established beliefs. Find your own path.",
    element: "earth",
    planet: "Jupiter",
    description:
      "The Hierophant sits between two pillars, blessing two acolytes with divine wisdom.",
  },
  {
    id: 6,
    name: "The Lovers",
    arcana: "major",
    keywords: ["love", "harmony", "relationships", "choices", "values"],
    meaningUpright:
      "A significant relationship or choice is before you. Align your heart with your highest values.",
    meaningReversed:
      "Disharmony, one-sided love, or difficult choices. Reevaluate what truly matters to you.",
    element: "air",
    planet: "Venus",
    description:
      "The Lovers stand in the Garden of Eden, blessed by an angel, representing sacred union and choice.",
  },
  {
    id: 7,
    name: "The Chariot",
    arcana: "major",
    keywords: ["control", "willpower", "success", "action", "determination"],
    meaningUpright:
      "Victory through determination and focus. Harness opposing forces and drive forward with confidence.",
    meaningReversed:
      "Lack of control, aggression, or directionless energy. Find balance before charging ahead.",
    element: "water",
    planet: "Moon",
    description:
      "The Charioteer commands two sphinxes of opposite colors, representing the mastery of duality.",
  },
  {
    id: 8,
    name: "Strength",
    arcana: "major",
    keywords: [
      "courage",
      "persuasion",
      "influence",
      "compassion",
      "inner strength",
    ],
    meaningUpright:
      "True strength comes from gentle persuasion and compassion. Tame your inner beast with love.",
    meaningReversed:
      "Self-doubt, weakness, or raw aggression. Channel your energy with patience and kindness.",
    element: "fire",
    planet: "Sun",
    description:
      "A woman gently closes the jaws of a lion, representing the power of inner strength over brute force.",
  },
  {
    id: 9,
    name: "The Hermit",
    arcana: "major",
    keywords: [
      "soul-searching",
      "introspection",
      "being alone",
      "inner guidance",
    ],
    meaningUpright:
      "Withdraw to find your inner light. Solitude brings the wisdom you seek. Trust your inner guidance.",
    meaningReversed:
      "Isolation, loneliness, or withdrawal from the world. Balance solitude with connection.",
    element: "earth",
    planet: "Mercury",
    description:
      "The Hermit stands on a mountain peak, holding a lantern that illuminates the path within.",
  },
  {
    id: 10,
    name: "Wheel of Fortune",
    arcana: "major",
    keywords: ["good luck", "karma", "life cycles", "destiny", "turning point"],
    meaningUpright:
      "The wheel turns in your favor. Embrace change and trust the cyclical nature of life.",
    meaningReversed:
      "Bad luck, resistance to change, or unwanted cycles. Accept what you cannot control.",
    element: "fire",
    planet: "Jupiter",
    description:
      "The Wheel of Fortune turns, surrounded by the four living creatures, representing the cycles of fate.",
  },
  {
    id: 11,
    name: "Justice",
    arcana: "major",
    keywords: ["justice", "fairness", "truth", "cause and effect", "law"],
    meaningUpright:
      "Truth and fairness prevail. Your actions have consequences; act with integrity and honesty.",
    meaningReversed:
      "Unfairness, dishonesty, or lack of accountability. Seek the truth, even when it is difficult.",
    element: "air",
    planet: "Venus",
    description:
      "Justice sits between two pillars, holding the scales and sword, representing balanced judgment.",
  },
  {
    id: 12,
    name: "The Hanged Man",
    arcana: "major",
    keywords: ["pause", "surrender", "letting go", "new perspectives"],
    meaningUpright:
      "Surrender to the moment. Letting go brings new perspectives and spiritual growth.",
    meaningReversed:
      "Stalling, resistance, or martyrdom. Release control and embrace the flow of life.",
    element: "water",
    planet: "Neptune",
    description:
      "The Hanged Man hangs upside down from a tree, seeing the world from a new perspective.",
  },
  {
    id: 13,
    name: "Death",
    arcana: "major",
    keywords: ["endings", "change", "transformation", "transition"],
    meaningUpright:
      "A significant transformation is underway. Let go of the old to make way for the new.",
    meaningReversed:
      "Resistance to change, stagnation, or inability to move on. Embrace the natural cycle of life.",
    element: "water",
    planet: "Pluto",
    description:
      "Death rides a white horse, carrying a banner of transformation. A new dawn follows the darkest night.",
  },
  {
    id: 14,
    name: "Temperance",
    arcana: "major",
    keywords: ["balance", "moderation", "patience", "purpose", "meaning"],
    meaningUpright:
      "Find balance and harmony in all things. Patience and moderation lead to lasting success.",
    meaningReversed:
      "Imbalance, excess, or lack of harmony. Seek the middle path and avoid extremes.",
    element: "fire",
    planet: "Jupiter",
    description:
      "Temperance pours water between two cups, blending the elements in perfect harmony.",
  },
  {
    id: 15,
    name: "The Devil",
    arcana: "major",
    keywords: [
      "shadow self",
      "attachment",
      "addiction",
      "restriction",
      "sexuality",
    ],
    meaningUpright:
      "Examine your attachments and shadow self. What binds you? Awareness is the first step to freedom.",
    meaningReversed:
      "Breaking free, releasing limiting beliefs, or reclaiming power. You hold the key to your chains.",
    element: "earth",
    planet: "Saturn",
    description:
      "The Devil presides over two chained figures, representing the bonds of materialism and desire.",
  },
  {
    id: 16,
    name: "The Tower",
    arcana: "major",
    keywords: ["sudden change", "upheaval", "chaos", "revelation", "awakening"],
    meaningUpright:
      "Sudden upheaval clears the way for truth. What falls was built on unstable foundations.",
    meaningReversed:
      "Avoiding disaster, delaying the inevitable, or resisting necessary change. Let the old structures fall.",
    element: "fire",
    planet: "Mars",
    description:
      "Lightning strikes the tower, casting figures into the abyss. Destruction precedes rebirth.",
  },
  {
    id: 17,
    name: "The Star",
    arcana: "major",
    keywords: ["hope", "faith", "purpose", "renewal", "spirituality"],
    meaningUpright:
      "Hope shines brightly. Renew your faith in the universe and pour your gifts into the world.",
    meaningReversed:
      "Despair, lack of faith, or disconnection from purpose. Reconnect with your inner light.",
    element: "air",
    planet: "Uranus",
    description:
      "A woman pours water onto land and sea beneath a star-filled sky, representing hope and renewal.",
  },
  {
    id: 18,
    name: "The Moon",
    arcana: "major",
    keywords: ["illusion", "fear", "anxiety", "subconscious", "intuition"],
    meaningUpright:
      "Navigate the shadows with intuition. What seems frightening may be an illusion. Trust your instincts.",
    meaningReversed:
      "Confusion, fear, or repressed emotions. Bring your fears into the light of awareness.",
    element: "water",
    planet: "Moon",
    description:
      "The Moon illuminates a path between two towers, with a crayfish emerging from the water below.",
  },
  {
    id: 19,
    name: "The Sun",
    arcana: "major",
    keywords: ["positivity", "fun", "warmth", "success", "vitality"],
    meaningUpright:
      "Joy and success radiate from you. Bask in the warmth of life and share your light with others.",
    meaningReversed:
      "Temporary depression, lack of enthusiasm, or ego issues. Remember your inner sunshine.",
    element: "fire",
    planet: "Sun",
    description:
      "A child rides a white horse beneath a blazing sun, representing pure joy and radiant success.",
  },
  {
    id: 20,
    name: "Judgement",
    arcana: "major",
    keywords: ["judgement", "rebirth", "inner calling", "absolution"],
    meaningUpright:
      "A call to rise and be reborn. Answer your inner calling and embrace your true purpose.",
    meaningReversed:
      "Self-doubt, refusal to hear the call, or avoiding self-evaluation. Heed your inner voice.",
    element: "fire",
    planet: "Pluto",
    description:
      "An angel blows a trumpet, calling figures from their graves to rise and be judged.",
  },
  {
    id: 21,
    name: "The World",
    arcana: "major",
    keywords: [
      "completion",
      "integration",
      "accomplishment",
      "travel",
      "unity",
    ],
    meaningUpright:
      "A cycle completes. You have achieved wholeness and integration. Celebrate your accomplishments.",
    meaningReversed:
      "Incompletion, shortcuts, or lack of closure. Finish what you started before moving on.",
    element: "earth",
    planet: "Saturn",
    description:
      "A dancer holds two wands in a wreath, surrounded by the four living creatures, representing completion.",
  },
  // Minor Arcana - Wands (Fire)
  {
    id: 22,
    name: "Ace of Wands",
    arcana: "minor",
    suit: "wands",
    number: 1,
    keywords: ["creation", "inspiration", "new opportunity", "potential"],
    meaningUpright:
      "A spark of creative energy ignites. A new opportunity for growth and passion is at hand.",
    meaningReversed:
      "Missed opportunity, lack of motivation, or delayed creation. Reignite your creative fire.",
    element: "fire",
    description:
      "A hand emerges from clouds, offering a wand sprouting with new leaves.",
  },
  {
    id: 23,
    name: "Two of Wands",
    arcana: "minor",
    suit: "wands",
    number: 2,
    keywords: ["planning", "decisions", "discovery", "future planning"],
    meaningUpright:
      "You have the world in your hands. Plan your next move with confidence and vision.",
    meaningReversed:
      "Fear of the unknown, poor planning, or indecision. Step out of your comfort zone.",
    element: "fire",
    description:
      "A figure holds a globe and wand, looking out over a vast landscape of possibilities.",
  },
  {
    id: 24,
    name: "Three of Wands",
    arcana: "minor",
    suit: "wands",
    number: 3,
    keywords: ["expansion", "foresight", "leadership", "exploration"],
    meaningUpright:
      "Your ships are coming in. Expansion and success await those who plan ahead.",
    meaningReversed:
      "Delays, obstacles, or lack of foresight. Be patient and adjust your plans.",
    element: "fire",
    description:
      "A figure watches ships sailing into the horizon, representing the fruits of foresight.",
  },
  {
    id: 25,
    name: "Four of Wands",
    arcana: "minor",
    suit: "wands",
    number: 4,
    keywords: ["celebration", "harmony", "marriage", "home", "community"],
    meaningUpright:
      "Celebrate your achievements with loved ones. Harmony and joy fill your home and community.",
    meaningReversed:
      "Lack of support, unstable home, or cancelled celebrations. Build stronger foundations.",
    element: "fire",
    description:
      "A celebratory scene with four wands and a garland, representing joyful union and community.",
  },
  {
    id: 26,
    name: "Five of Wands",
    arcana: "minor",
    suit: "wands",
    number: 5,
    keywords: ["conflict", "disagreement", "competition", "tension"],
    meaningUpright:
      "Competition and conflict arise. Navigate tensions with diplomacy and find common ground.",
    meaningReversed:
      "Resolution, avoiding conflict, or finding agreement. Peace is possible through understanding.",
    element: "fire",
    description:
      "Five figures clash with wands, representing conflict and competition.",
  },
  {
    id: 27,
    name: "Six of Wands",
    arcana: "minor",
    suit: "wands",
    number: 6,
    keywords: ["victory", "success", "public recognition", "progress"],
    meaningUpright:
      "Victory is yours! Public recognition and success crown your efforts. Celebrate your triumph.",
    meaningReversed:
      "Private victory, excessive pride, or delayed recognition. Success is still yours.",
    element: "fire",
    description:
      "A rider on horseback is crowned with a laurel wreath, celebrating public victory.",
  },
  {
    id: 28,
    name: "Seven of Wands",
    arcana: "minor",
    suit: "wands",
    number: 7,
    keywords: [
      "perseverance",
      "defensive stance",
      "maintaining control",
      "standing your ground",
    ],
    meaningUpright:
      "Stand your ground against opposition. Your position is strong; defend it with courage.",
    meaningReversed:
      "Overwhelmed, giving up, or inability to defend your position. Find allies and regroup.",
    element: "fire",
    description:
      "A figure stands on higher ground, defending against six wands below.",
  },
  {
    id: 29,
    name: "Eight of Wands",
    arcana: "minor",
    suit: "wands",
    number: 8,
    keywords: ["rapid action", "movement", "quick decisions", "air travel"],
    meaningUpright:
      "Things move quickly now. Swift action and communication bring rapid progress.",
    meaningReversed:
      "Delays, frustration, or resistance to change. Prepare for obstacles in your path.",
    element: "fire",
    description:
      "Eight wands fly through the air, representing swift movement and rapid communication.",
  },
  {
    id: 30,
    name: "Nine of Wands",
    arcana: "minor",
    suit: "wands",
    number: 9,
    keywords: ["resilience", "courage", "persistence", "test of faith"],
    meaningUpright:
      "You have been through battles and stand wounded but strong. Persevere; victory is near.",
    meaningReversed:
      "Exhaustion, giving up, or chronic fatigue. Rest and recover before the final push.",
    element: "fire",
    description:
      "A weary but determined figure stands with one wand, having survived many battles.",
  },
  {
    id: 31,
    name: "Ten of Wands",
    arcana: "minor",
    suit: "wands",
    number: 10,
    keywords: ["burden", "responsibility", "hard work", "stress"],
    meaningUpright:
      "You carry a heavy burden. Delegate and release what is not yours to carry.",
    meaningReversed:
      "Release of burden, delegation, or finding support. You do not have to do this alone.",
    element: "fire",
    description:
      "A figure struggles under the weight of ten wands, approaching a village in the distance.",
  },
  {
    id: 32,
    name: "Page of Wands",
    arcana: "minor",
    suit: "wands",
    number: 11,
    keywords: ["enthusiasm", "exploration", "discovery", "free spirit"],
    meaningUpright:
      "A messenger of creative energy arrives. Embrace new ideas and adventurous spirit.",
    meaningReversed:
      "Bad news, lack of direction, or immature enthusiasm. Ground your creative energy.",
    element: "fire",
    description:
      "A young figure holds a wand, looking toward distant mountains with eager curiosity.",
  },
  {
    id: 33,
    name: "Knight of Wands",
    arcana: "minor",
    suit: "wands",
    number: 12,
    keywords: ["action", "adventure", "fearlessness", "impulsiveness"],
    meaningUpright:
      "Charge forward with passion and courage. Adventure calls; answer it boldly.",
    meaningReversed:
      "Recklessness, haste, or unfinished projects. Channel your energy with focus.",
    element: "fire",
    description:
      "A knight in armor rides a rearing horse, charging forward with fiery determination.",
  },
  {
    id: 34,
    name: "Queen of Wands",
    arcana: "minor",
    suit: "wands",
    number: 13,
    keywords: ["confidence", "passion", "determination", "social butterfly"],
    meaningUpright:
      "Radiate confidence and passion. Your warmth and determination inspire those around you.",
    meaningReversed:
      "Self-doubt, jealousy, or demanding behavior. Reconnect with your inner fire.",
    element: "fire",
    description:
      "The Queen of Wands sits on her throne, holding a wand and a black cat at her feet.",
  },
  {
    id: 35,
    name: "King of Wands",
    arcana: "minor",
    suit: "wands",
    number: 14,
    keywords: ["leadership", "vision", "entrepreneur", "honor"],
    meaningUpright:
      "Lead with vision and honor. Your entrepreneurial spirit and courage inspire success.",
    meaningReversed:
      "Impulsive leadership, tyranny, or unrealistic expectations. Lead with wisdom.",
    element: "fire",
    description:
      "The King of Wands sits on his throne, holding a wand and looking toward the future.",
  },
  // Minor Arcana - Cups (Water)
  {
    id: 36,
    name: "Ace of Cups",
    arcana: "minor",
    suit: "cups",
    number: 1,
    keywords: ["love", "new feelings", "emotional awakening", "creativity"],
    meaningUpright:
      "Love overflows from your heart. New emotional experiences and creative inspiration flow freely.",
    meaningReversed:
      "Emotional block, repressed feelings, or empty love. Open your heart to receive.",
    element: "water",
    description:
      "A hand offers a cup overflowing with water, representing the abundance of emotion and love.",
  },
  {
    id: 37,
    name: "Two of Cups",
    arcana: "minor",
    suit: "cups",
    number: 2,
    keywords: ["unity", "partnership", "harmony", "mutual attraction"],
    meaningUpright:
      "A union of hearts and minds. Partnership and mutual attraction create beautiful harmony.",
    meaningReversed:
      "Broken union, imbalance, or miscommunication in relationships. Seek understanding.",
    element: "water",
    description:
      "Two figures exchange cups beneath a caduceus, representing the union of hearts and minds.",
  },
  {
    id: 38,
    name: "Three of Cups",
    arcana: "minor",
    suit: "cups",
    number: 3,
    keywords: ["friendship", "community", "happiness", "celebration"],
    meaningUpright:
      "Joyful celebration with friends and community. Happiness multiplies when shared.",
    meaningReversed:
      "Overindulgence, gossip, or isolation from community. Find your tribe and celebrate.",
    element: "water",
    description:
      "Three women raise their cups in celebration, representing friendship and communal joy.",
  },
  {
    id: 39,
    name: "Four of Cups",
    arcana: "minor",
    suit: "cups",
    number: 4,
    keywords: ["apathy", "contemplation", "disconnectedness", "meditation"],
    meaningUpright:
      "A time of contemplation and introspection. What is being offered that you are not seeing?",
    meaningReversed:
      "Awareness, new perspective, or re-engagement with life. Open your eyes to possibilities.",
    element: "water",
    description:
      "A figure sits beneath a tree, contemplating three cups while a fourth is offered from above.",
  },
  {
    id: 40,
    name: "Five of Cups",
    arcana: "minor",
    suit: "cups",
    number: 5,
    keywords: ["loss", "grief", "disappointment", "acceptance"],
    meaningUpright:
      "Grief for what is lost, but two cups remain standing. Hope persists even in sorrow.",
    meaningReversed:
      "Acceptance, moving on, or finding the silver lining. Healing follows every loss.",
    element: "water",
    description:
      "A figure mourns three spilled cups, unaware that two cups still stand behind them.",
  },
  {
    id: 41,
    name: "Six of Cups",
    arcana: "minor",
    suit: "cups",
    number: 6,
    keywords: ["nostalgia", "innocence", "childhood", "past influences"],
    meaningUpright:
      "Sweet memories of the past bring comfort. Innocence and nostalgia guide your heart.",
    meaningReversed:
      "Stuck in the past, unrealistic expectations, or childhood issues. Live in the present.",
    element: "water",
    description:
      "Children exchange cups in a garden, representing the innocence and sweetness of childhood.",
  },
  {
    id: 42,
    name: "Seven of Cups",
    arcana: "minor",
    suit: "cups",
    number: 7,
    keywords: ["choices", "fantasy", "wishful thinking", "illusion"],
    meaningUpright:
      "Many choices and fantasies lie before you. Choose wisely between dreams and reality.",
    meaningReversed:
      "Clarity, decision-making, or overcoming illusions. Ground your dreams in reality.",
    element: "water",
    description:
      "Seven cups float in the clouds, each containing a different vision or fantasy.",
  },
  {
    id: 43,
    name: "Eight of Cups",
    arcana: "minor",
    suit: "cups",
    number: 8,
    keywords: [
      "walking away",
      "disillusionment",
      "seeking truth",
      "leaving behind",
    ],
    meaningUpright:
      "It is time to walk away from what no longer serves you. Seek deeper meaning and truth.",
    meaningReversed:
      "Fear of change, stagnation, or avoiding necessary departure. Trust the journey ahead.",
    element: "water",
    description:
      "A figure walks away from eight cups, seeking something more meaningful on the path ahead.",
  },
  {
    id: 44,
    name: "Nine of Cups",
    arcana: "minor",
    suit: "cups",
    number: 9,
    keywords: ["contentment", "satisfaction", "gratitude", "wish come true"],
    meaningUpright:
      "Your wish is granted. Contentment and satisfaction fill your heart. Enjoy this moment.",
    meaningReversed:
      "Dissatisfaction, smugness, or unfulfilled wishes. Practice gratitude for what you have.",
    element: "water",
    description:
      "A figure sits before nine cups, smiling with contentment and satisfaction.",
  },
  {
    id: 45,
    name: "Ten of Cups",
    arcana: "minor",
    suit: "cups",
    number: 10,
    keywords: ["happiness", "family", "fulfillment", "emotional harmony"],
    meaningUpright:
      "Emotional fulfillment and family harmony. True happiness is found in love and connection.",
    meaningReversed:
      "Domestic discord, broken family, or misaligned values. Work toward harmony at home.",
    element: "water",
    description:
      "A family celebrates beneath a rainbow of ten cups, representing emotional fulfillment.",
  },
  {
    id: 46,
    name: "Page of Cups",
    arcana: "minor",
    suit: "cups",
    number: 11,
    keywords: [
      "creative opportunity",
      "intuition",
      "curiosity",
      "emotional exploration",
    ],
    meaningUpright:
      "A creative and emotional opportunity arrives. Follow your intuition and explore your feelings.",
    meaningReversed:
      "Emotional immaturity, creative block, or bad news. Nurture your inner child.",
    element: "water",
    description:
      "A young figure holds a cup with a fish, representing creative and emotional curiosity.",
  },
  {
    id: 47,
    name: "Knight of Cups",
    arcana: "minor",
    suit: "cups",
    number: 12,
    keywords: ["romance", "charm", "imagination", "idealism"],
    meaningUpright:
      "A romantic and charming energy enters your life. Follow your heart and embrace idealism.",
    meaningReversed:
      "Unrealistic expectations, moodiness, or disappointment in love. Balance heart with mind.",
    element: "water",
    description:
      "A knight rides calmly, holding a cup, representing the romantic and idealistic pursuit of love.",
  },
  {
    id: 48,
    name: "Queen of Cups",
    arcana: "minor",
    suit: "cups",
    number: 13,
    keywords: ["compassion", "calm", "comfort", "emotional security"],
    meaningUpright:
      "Compassion and emotional depth radiate from you. Nurture yourself and others with gentle care.",
    meaningReversed:
      "Emotional insecurity, dependency, or martyrdom. Set healthy emotional boundaries.",
    element: "water",
    description:
      "The Queen of Cups sits on her throne, holding a cup and gazing into its depths with compassion.",
  },
  {
    id: 49,
    name: "King of Cups",
    arcana: "minor",
    suit: "cups",
    number: 14,
    keywords: ["emotional balance", "diplomacy", "wisdom", "counselor"],
    meaningUpright:
      "Emotional mastery and diplomatic wisdom guide your actions. You are a source of calm counsel.",
    meaningReversed:
      "Emotional manipulation, moodiness, or suppressed feelings. Seek emotional balance.",
    element: "water",
    description:
      "The King of Cups sits on his throne, holding a cup and scepter, embodying emotional mastery.",
  },
  // Minor Arcana - Swords (Air)
  {
    id: 50,
    name: "Ace of Swords",
    arcana: "minor",
    suit: "swords",
    number: 1,
    keywords: ["clarity", "breakthrough", "new idea", "intellectual power"],
    meaningUpright:
      "A breakthrough of clarity and truth. A new idea cuts through confusion with intellectual power.",
    meaningReversed:
      "Confusion, chaos, or lack of clarity. Seek the truth and cut through deception.",
    element: "air",
    description:
      "A hand emerges from clouds, holding a sword crowned with a wreath, representing clarity and truth.",
  },
  {
    id: 51,
    name: "Two of Swords",
    arcana: "minor",
    suit: "swords",
    number: 2,
    keywords: ["difficult choices", "stalemate", "indecision", "avoidance"],
    meaningUpright:
      "A difficult decision requires careful thought. Balance opposing viewpoints and choose with clarity.",
    meaningReversed:
      "Indecision, confusion, or information overload. Remove the blindfold and see clearly.",
    element: "air",
    description:
      "A blindfolded figure holds two crossed swords, representing a difficult decision and stalemate.",
  },
  {
    id: 52,
    name: "Three of Swords",
    arcana: "minor",
    suit: "swords",
    number: 3,
    keywords: ["heartbreak", "grief", "sorrow", "emotional pain"],
    meaningUpright:
      "Heartbreak and sorrow pierce your heart. Allow yourself to grieve; healing will follow.",
    meaningReversed:
      "Recovery, forgiveness, or releasing pain. The storm passes and healing begins.",
    element: "air",
    description:
      "Three swords pierce a heart, representing heartbreak and the pain of loss.",
  },
  {
    id: 53,
    name: "Four of Swords",
    arcana: "minor",
    suit: "swords",
    number: 4,
    keywords: ["rest", "restoration", "contemplation", "recuperation"],
    meaningUpright:
      "Rest and recuperation are essential. Withdraw to restore your mind, body, and spirit.",
    meaningReversed:
      "Restlessness, burnout, or lack of progress. Take the rest you need to move forward.",
    element: "air",
    description:
      "A figure rests on a tomb with three swords above and one beneath, representing rest and restoration.",
  },
  {
    id: 54,
    name: "Five of Swords",
    arcana: "minor",
    suit: "swords",
    number: 5,
    keywords: ["conflict", "defeat", "winning at all costs", "betrayal"],
    meaningUpright:
      "Conflict and betrayal leave scars. Winning at all costs may cost you relationships.",
    meaningReversed:
      "Reconciliation, making amends, or past resentment. Choose peace over victory.",
    element: "air",
    description:
      "A figure collects swords while others walk away in defeat, representing hollow victory.",
  },
  {
    id: 55,
    name: "Six of Swords",
    arcana: "minor",
    suit: "swords",
    number: 6,
    keywords: ["transition", "change", "moving on", "mental clarity"],
    meaningUpright:
      "Transition to calmer waters. Leave turmoil behind and move toward mental clarity and peace.",
    meaningReversed:
      "Resistance to change, unfinished business, or emotional baggage. Release the past.",
    element: "air",
    description:
      "A boatman ferries a figure and child across calm waters, leaving turbulent waves behind.",
  },
  {
    id: 56,
    name: "Seven of Swords",
    arcana: "minor",
    suit: "swords",
    number: 7,
    keywords: ["deception", "strategy", "sneakiness", "tactics"],
    meaningUpright:
      "Strategy and cunning may be needed. Be aware of deception, including your own self-deception.",
    meaningReversed:
      "Coming clean, rethinking approach, or conscience. Choose honesty over deception.",
    element: "air",
    description:
      "A figure sneaks away with five swords, leaving two behind, representing deception and strategy.",
  },
  {
    id: 57,
    name: "Eight of Swords",
    arcana: "minor",
    suit: "swords",
    number: 8,
    keywords: [
      "restriction",
      "imprisonment",
      "self-victimization",
      "negative thoughts",
    ],
    meaningUpright:
      "You feel trapped by your own thoughts. The bindings are loose; free yourself from mental prison.",
    meaningReversed:
      "Freedom, release, or taking control. Break free from self-imposed limitations.",
    element: "air",
    description:
      "A figure is bound and surrounded by swords, but the bindings are loose and escape is possible.",
  },
  {
    id: 58,
    name: "Nine of Swords",
    arcana: "minor",
    suit: "swords",
    number: 9,
    keywords: ["anxiety", "worry", "fear", "nightmares", "negative thinking"],
    meaningUpright:
      "Anxiety and worry keep you awake. Your fears may be exaggerated; seek help and perspective.",
    meaningReversed:
      "Hope, reaching out, or despair. Share your burdens and find relief from anxiety.",
    element: "air",
    description:
      "A figure sits up in bed, head in hands, surrounded by nine swords representing anxiety and worry.",
  },
  {
    id: 59,
    name: "Ten of Swords",
    arcana: "minor",
    suit: "swords",
    number: 10,
    keywords: ["painful endings", "deep wounds", "betrayal", "loss", "crisis"],
    meaningUpright:
      "A painful ending brings deep wounds. But the worst is over; a new dawn awaits.",
    meaningReversed:
      "Recovery, regeneration, or resisting an inevitable end. Rise from the ashes and begin again.",
    element: "air",
    description:
      "A figure lies face down with ten swords in their back, representing a painful ending and crisis.",
  },
  {
    id: 60,
    name: "Page of Swords",
    arcana: "minor",
    suit: "swords",
    number: 11,
    keywords: [
      "new ideas",
      "curiosity",
      "thirst for knowledge",
      "communication",
    ],
    meaningUpright:
      "New ideas and curiosity spark intellectual growth. Communicate your thoughts with clarity.",
    meaningReversed:
      "Deception, manipulation, or all talk and no action. Ensure your words match your actions.",
    element: "air",
    description:
      "A young figure holds a sword, ready for action, representing new ideas and intellectual curiosity.",
  },
  {
    id: 61,
    name: "Knight of Swords",
    arcana: "minor",
    suit: "swords",
    number: 12,
    keywords: ["action", "impulsiveness", "defending beliefs", "haste"],
    meaningUpright:
      "Swift action and intellectual defense. Charge forward with your ideas, but think before acting.",
    meaningReversed:
      "No direction, disregard for consequences, or unpreparedness. Plan before you charge.",
    element: "air",
    description:
      "A knight charges forward with sword raised, representing swift action and intellectual pursuit.",
  },
  {
    id: 62,
    name: "Queen of Swords",
    arcana: "minor",
    suit: "swords",
    number: 13,
    keywords: [
      "independence",
      "unbiased judgment",
      "clear boundaries",
      "direct communication",
    ],
    meaningUpright:
      "Independent judgment and clear communication guide you. Set boundaries and speak your truth.",
    meaningReversed:
      "Cold-heartedness, cruelty, or deceptive manipulation. Balance truth with compassion.",
    element: "air",
    description:
      "The Queen of Swords sits on her throne, holding a sword, representing clear judgment and truth.",
  },
  {
    id: 63,
    name: "King of Swords",
    arcana: "minor",
    suit: "swords",
    number: 14,
    keywords: ["mental clarity", "intellectual power", "authority", "truth"],
    meaningUpright:
      "Mental clarity and intellectual authority guide your decisions. Truth and justice prevail.",
    meaningReversed:
      "Quiet power, inner truth, or misuse of authority. Lead with wisdom and integrity.",
    element: "air",
    description:
      "The King of Swords sits on his throne, holding a sword, representing intellectual mastery and truth.",
  },
  // Minor Arcana - Pentacles (Earth)
  {
    id: 64,
    name: "Ace of Pentacles",
    arcana: "minor",
    suit: "pentacles",
    number: 1,
    keywords: [
      "manifestation",
      "new financial opportunity",
      "prosperity",
      "abundance",
    ],
    meaningUpright:
      "A new opportunity for prosperity manifests. Abundance flows to those who are ready to receive.",
    meaningReversed:
      "Lost opportunity, lack of planning, or greed. Prepare yourself for abundance.",
    element: "earth",
    description:
      "A hand emerges from clouds, offering a pentacle, representing material manifestation and opportunity.",
  },
  {
    id: 65,
    name: "Two of Pentacles",
    arcana: "minor",
    suit: "pentacles",
    number: 2,
    keywords: ["balance", "adaptability", "time management", "prioritization"],
    meaningUpright:
      "Balance and adaptability keep you juggling successfully. Prioritize and manage your time wisely.",
    meaningReversed:
      "Overwhelm, disorganization, or reprioritization needed. Find balance in your responsibilities.",
    element: "earth",
    description:
      "A figure juggles two pentacles in an infinity loop, representing balance and adaptability.",
  },
  {
    id: 66,
    name: "Three of Pentacles",
    arcana: "minor",
    suit: "pentacles",
    number: 3,
    keywords: ["teamwork", "collaboration", "learning", "implementation"],
    meaningUpright:
      "Teamwork and collaboration bring success. Learn from others and implement your skills.",
    meaningReversed:
      "Lack of teamwork, poor quality, or skill mismatch. Find the right collaborators.",
    element: "earth",
    description:
      "A craftsman works with two others, representing teamwork, collaboration, and skilled implementation.",
  },
  {
    id: 67,
    name: "Four of Pentacles",
    arcana: "minor",
    suit: "pentacles",
    number: 4,
    keywords: [
      "control",
      "stability",
      "security",
      "conservation",
      "possessiveness",
    ],
    meaningUpright:
      "Control and stability bring security. Conserve your resources but avoid possessiveness.",
    meaningReversed:
      "Greed, materialism, or self-protection. Release your grip and trust in abundance.",
    element: "earth",
    description:
      "A figure sits on a throne, holding four pentacles tightly, representing control and possessiveness.",
  },
  {
    id: 68,
    name: "Five of Pentacles",
    arcana: "minor",
    suit: "pentacles",
    number: 5,
    keywords: ["financial loss", "poverty", "lack", "isolation", "worry"],
    meaningUpright:
      "Financial hardship or isolation weighs on you. Help is available; do not be too proud to ask.",
    meaningReversed:
      "Recovery from loss, finding help, or improved circumstances. The light is closer than you think.",
    element: "earth",
    description:
      "Two figures walk past a lit window in the snow, representing hardship and the need for help.",
  },
  {
    id: 69,
    name: "Six of Pentacles",
    arcana: "minor",
    suit: "pentacles",
    number: 6,
    keywords: [
      "generosity",
      "charity",
      "giving",
      "prosperity",
      "sharing wealth",
    ],
    meaningUpright:
      "Generosity and charity flow both ways. Share your prosperity and receive with gratitude.",
    meaningReversed:
      "Debt, selfishness, or strings attached. Give freely without expectation of return.",
    element: "earth",
    description:
      "A merchant gives coins to beggars, representing generosity and the flow of prosperity.",
  },
  {
    id: 70,
    name: "Seven of Pentacles",
    arcana: "minor",
    suit: "pentacles",
    number: 7,
    keywords: [
      "long-term view",
      "sustainable results",
      "perseverance",
      "investment",
    ],
    meaningUpright:
      "Patience and long-term investment bear fruit. Your perseverance is paying off.",
    meaningReversed:
      "Lack of long-term vision, impatience, or wasted effort. Reevaluate your investments.",
    element: "earth",
    description:
      "A figure leans on a staff, contemplating growing pentacles, representing patience and investment.",
  },
  {
    id: 71,
    name: "Eight of Pentacles",
    arcana: "minor",
    suit: "pentacles",
    number: 8,
    keywords: [
      "apprenticeship",
      "repetition",
      "craftsmanship",
      "skill development",
    ],
    meaningUpright:
      "Dedication to your craft brings mastery. Practice and repetition build lasting skill.",
    meaningReversed:
      "Self-criticism, lack of focus, or uninspired work. Rediscover your passion for your craft.",
    element: "earth",
    description:
      "A craftsman works diligently on eight pentacles, representing dedication and skill development.",
  },
  {
    id: 72,
    name: "Nine of Pentacles",
    arcana: "minor",
    suit: "pentacles",
    number: 9,
    keywords: [
      "abundance",
      "luxury",
      "self-sufficiency",
      "financial independence",
    ],
    meaningUpright:
      "Abundance and luxury are yours. Enjoy the fruits of your labor with gratitude and grace.",
    meaningReversed:
      "Self-worth issues, superficiality, or living beyond means. True abundance comes from within.",
    element: "earth",
    description:
      "A figure stands in a lush garden with a falcon, representing abundance and self-sufficiency.",
  },
  {
    id: 73,
    name: "Ten of Pentacles",
    arcana: "minor",
    suit: "pentacles",
    number: 10,
    keywords: [
      "wealth",
      "financial security",
      "family",
      "long-term success",
      "inheritance",
    ],
    meaningUpright:
      "Wealth and financial security bless your family. Long-term success and legacy are assured.",
    meaningReversed:
      "Financial failure, loneliness, or family disputes. Build lasting foundations for future generations.",
    element: "earth",
    description:
      "A family gathers in a courtyard with ten pentacles, representing wealth and family legacy.",
  },
  {
    id: 74,
    name: "Page of Pentacles",
    arcana: "minor",
    suit: "pentacles",
    number: 11,
    keywords: [
      "manifestation",
      "financial opportunity",
      "skill development",
      "ambition",
    ],
    meaningUpright:
      "A new opportunity for growth and manifestation arrives. Nurture your ambitions with practical action.",
    meaningReversed:
      "Lack of progress, procrastination, or missed opportunity. Take practical steps toward your goals.",
    element: "earth",
    description:
      "A young figure holds a pentacle, studying it with curiosity and ambition.",
  },
  {
    id: 75,
    name: "Knight of Pentacles",
    arcana: "minor",
    suit: "pentacles",
    number: 12,
    keywords: ["hard work", "productivity", "routine", "conservatism"],
    meaningUpright:
      "Steady and methodical progress brings success. Hard work and routine build lasting results.",
    meaningReversed:
      "Self-discipline issues, laziness, or obsession with detail. Find balance in your work ethic.",
    element: "earth",
    description:
      "A knight rides a steady horse, holding a pentacle, representing methodical and productive energy.",
  },
  {
    id: 76,
    name: "Queen of Pentacles",
    arcana: "minor",
    suit: "pentacles",
    number: 13,
    keywords: ["nurturing", "practicality", "financial security", "abundance"],
    meaningUpright:
      "Nurturing and practical energy creates abundance. Care for yourself and others with generosity.",
    meaningReversed:
      "Work-home imbalance, financial insecurity, or smothering. Find balance in nurturing.",
    element: "earth",
    description:
      "The Queen of Pentacles sits on her throne, surrounded by nature, representing nurturing abundance.",
  },
  {
    id: 77,
    name: "King of Pentacles",
    arcana: "minor",
    suit: "pentacles",
    number: 14,
    keywords: ["wealth", "business", "leadership", "security", "discipline"],
    meaningUpright:
      "Wealth and business success crown your efforts. Lead with discipline and generosity.",
    meaningReversed:
      "Financially inept, obsessed with wealth, or stubborn. Balance material success with spiritual growth.",
    element: "earth",
    description:
      "The King of Pentacles sits on his throne, holding a pentacle and scepter, representing wealth and leadership.",
  },
];
