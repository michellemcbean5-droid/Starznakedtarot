/**
 * Shared zodiac metadata, previously duplicated in HoroscopeScreen and
 * CompatibilityScreen. Single source of truth for symbol/dates/element.
 */
export interface ZodiacInfo {
  symbol: string;
  dates: string;
  element: 'Fire' | 'Earth' | 'Air' | 'Water';
}

export const ZODIAC_DATA: Record<string, ZodiacInfo> = {
  Aries: { symbol: '♈', dates: 'Mar 21 - Apr 19', element: 'Fire' },
  Taurus: { symbol: '♉', dates: 'Apr 20 - May 20', element: 'Earth' },
  Gemini: { symbol: '♊', dates: 'May 21 - Jun 20', element: 'Air' },
  Cancer: { symbol: '♋', dates: 'Jun 21 - Jul 22', element: 'Water' },
  Leo: { symbol: '♌', dates: 'Jul 23 - Aug 22', element: 'Fire' },
  Virgo: { symbol: '♍', dates: 'Aug 23 - Sep 22', element: 'Earth' },
  Libra: { symbol: '♎', dates: 'Sep 23 - Oct 22', element: 'Air' },
  Scorpio: { symbol: '♏', dates: 'Oct 23 - Nov 21', element: 'Water' },
  Sagittarius: { symbol: '♐', dates: 'Nov 22 - Dec 21', element: 'Fire' },
  Capricorn: { symbol: '♑', dates: 'Dec 22 - Jan 19', element: 'Earth' },
  Aquarius: { symbol: '♒', dates: 'Jan 20 - Feb 18', element: 'Air' },
  Pisces: { symbol: '♓', dates: 'Feb 19 - Mar 20', element: 'Water' },
};

export function getZodiacElement(sign: string): string | undefined {
  return ZODIAC_DATA[sign]?.element.toLowerCase();
}
