import type { City } from '@/lib/cities';
import type { BirthProfile } from '@/lib/profile';

/**
 * Every report in the store, live or coming. Only `live` reports can be bought (see products.ts,
 * which checkout reads). The rest show in the store with a full sample. Prices in US cents.
 */
export type ReportKey =
  | 'portrait'
  | 'career'
  | 'child'
  | 'horoscope-2027'
  | 'month'
  | 'season'
  | 'year-detailed'
  | 'two-year'
  | 'year'
  | 'solar-return'
  | 'synastry'
  | 'synastry-global'
  | 'love-calendar'
  | 'horoscope';

export type ReportGroup = 'Portraits' | 'Detailed forecasts' | 'Standard forecasts' | 'Compatibility' | 'Calendars' | 'Horoscope';
export const GROUPS: ReportGroup[] = ['Portraits', 'Detailed forecasts', 'Standard forecasts', 'Compatibility', 'Calendars', 'Horoscope'];

export type CatalogItem = {
  key: ReportKey;
  group: ReportGroup;
  name: string;
  tagline: string;
  amount: number;
  people: 1 | 2;
  /** Sold today. The rest show a sample and "coming soon". */
  live: boolean;
  /** Card art: the element photograph and a symbol. */
  element: 'fire' | 'earth' | 'air' | 'water';
  symbol: string;
  /** Percent off, shown as a ribbon (demo of sale prices). */
  sale?: number;
  includes: string[];
};

export const CATALOG: CatalogItem[] = [
  { key: 'portrait', group: 'Portraits', name: 'Birth Chart Portrait', tagline: 'Every planet, point and aspect in your chart, explained in depth.', amount: 3900, people: 1, live: true, element: 'water', symbol: 'sun', sale: 30, includes: ['Your Sun, Moon and Ascendant in depth', 'Your elements, modes and chart ruler', 'Every planet, node and angle by sign and house', 'Every aspect in your chart explained'] },
  { key: 'career', group: 'Portraits', name: 'Career and Calling', tagline: 'The work you are built for, how you earn and how you rise.', amount: 3500, people: 1, live: false, element: 'earth', symbol: 'saturn', includes: ['Your Midheaven and its ruler', 'Your 2nd, 6th and 10th houses', 'Your work style and best settings', 'Saturn and Jupiter: where you build and where you grow'] },
  { key: 'child', group: 'Portraits', name: 'Child Portrait', tagline: 'Your child’s chart, written for the grown ups who love them.', amount: 2900, people: 1, live: false, element: 'air', symbol: 'moon', includes: ['What makes them feel safe', 'How they learn and talk', 'Their energy, play and friendships', 'What they fear and how to help'] },
  { key: 'horoscope-2027', group: 'Detailed forecasts', name: 'Grand Horoscope 2027', tagline: 'Your whole 2027, month by month, from your own chart.', amount: 3900, people: 1, live: false, element: 'fire', symbol: 'jupiter', includes: ['The big themes of your year', 'Every month with its dates', 'Slow planet chapters and fast planet days', 'Retrogrades and how they touch you'] },
  { key: 'month', group: 'Detailed forecasts', name: 'Monthly Forecast', tagline: 'One month, day by day, for the month you choose.', amount: 1200, people: 1, live: false, element: 'air', symbol: 'moon', includes: ['Every transit to your chart that month', 'Exact dates and how long each lasts', 'The Moon’s phases for you', 'Best days to act and days to rest'] },
  { key: 'season', group: 'Detailed forecasts', name: 'Winter Forecast', tagline: 'The three months of winter, read from your chart.', amount: 1500, people: 1, live: false, element: 'water', symbol: 'saturn', includes: ['Three months of transits to your chart', 'Month by month themes', 'Exact dates', 'Retrogrades in the season'] },
  { key: 'year-detailed', group: 'Detailed forecasts', name: 'Detailed 12 Month Forecast', tagline: 'A full year from today: slow chapters and fast days.', amount: 3500, people: 1, live: false, element: 'fire', symbol: 'sun', includes: ['Twelve months from the day you order', 'Slow and fast planet transits', 'Your progressed Moon', 'Month by month timeline'] },
  { key: 'two-year', group: 'Detailed forecasts', name: 'Detailed 2 Year Forecast', tagline: 'Two years ahead, for big decisions and long plans.', amount: 4900, people: 1, live: false, element: 'earth', symbol: 'pluto', includes: ['Twenty four months of transits', 'The long chapters of Jupiter to Pluto', 'Your progressed Moon and Sun', 'A year by year summary'] },
  { key: 'year', group: 'Standard forecasts', name: '12 Month Forecast', tagline: 'The big chapters of your next year, in plain words.', amount: 2500, people: 1, live: false, element: 'air', symbol: 'jupiter', includes: ['Twelve months from the day you order', 'The slow planet chapters only', 'Exact dates', 'A short reading for each'] },
  { key: 'solar-return', group: 'Standard forecasts', name: 'Solar Return', tagline: 'The chart of your birthday year, read in full.', amount: 2500, people: 1, live: false, element: 'fire', symbol: 'sun', includes: ['Your solar return chart', 'Its rising sign and Sun house', 'Its Moon sign', 'The year’s strongest aspects'] },
  { key: 'synastry', group: 'Compatibility', name: 'Compatibility Report', tagline: 'Every contact between two charts, with what to work on together.', amount: 2900, people: 2, live: true, element: 'fire', symbol: 'venus', includes: ['Five scores', 'Every contact between your planets', 'How each of you loves'] },
  { key: 'synastry-global', group: 'Compatibility', name: 'Complete Compatibility', tagline: 'Both portraits, every contact and the chart of the two of you.', amount: 4500, people: 2, live: false, element: 'water', symbol: 'venus', includes: ['Everything in the Compatibility Report', 'Each person’s big three', 'Your composite chart', 'Where each of you lands in the other’s houses'] },
  { key: 'love-calendar', group: 'Calendars', name: 'Love Calendar', tagline: 'A year of dates for two: the sweet days and the touchy ones.', amount: 2500, people: 2, live: false, element: 'water', symbol: 'mars', includes: ['Best days for dates, talks and plans', 'Touchy days to go gently', 'Big chapters for the two of you', 'Ideas for each kind of day'] },
  { key: 'horoscope', group: 'Horoscope', name: 'Personal Horoscope', tagline: 'Your week ahead from your own chart, every week by email.', amount: 500, people: 1, live: false, element: 'earth', symbol: 'mercury', includes: ['Your week ahead, day by day', 'The Moon for you each day', 'The transit that matters most', 'Sent every Monday'] },
];

export const catalogItem = (k: string) => CATALOG.find((c) => c.key === k);
export const money = (cents: number) => `$${(cents / 100).toFixed(cents % 100 ? 2 : 0)}`;
export const salePrice = (c: CatalogItem) => (c.sale ? Math.round((c.amount * (100 - c.sale)) / 100 / 100) * 100 : c.amount);

const city = (id: number, name: string, region: string, country: string, lat: number, lon: number, timeZone: string, population: number): City => ({ id, name, region, country, lat, lon, timeZone, population });
const LISBON = city(2267057, 'Lisbon', 'Lisbon', 'Portugal', 38.7251, -9.1498, 'Europe/Lisbon', 517802);
const BARCELONA = city(3128760, 'Barcelona', 'Catalonia', 'Spain', 41.3888, 2.159, 'Europe/Madrid', 1686208);

/** Made up people for the samples. */
export const SAMPLE_A: BirthProfile = { name: 'Maya Rivers', date: '1994-03-14', time: '08:20', city: LISBON };
export const SAMPLE_B: BirthProfile = { name: 'Leo Marín', date: '1991-08-02', time: '21:45', city: BARCELONA };
export const SAMPLE_CHILD: BirthProfile = { name: 'Nina Rivers', date: '2019-06-21', time: '06:10', city: LISBON };
/** The day the samples are written from. */
export const SAMPLE_FROM = new Date(Date.UTC(2026, 11, 2, 12));
