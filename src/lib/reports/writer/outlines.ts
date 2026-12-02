import type { ReportKey } from '../catalog';

/** What each written report covers, in order, and how long it runs. The writer follows this plan. */
export type Outline = { words: [number, number]; chapters: string[] };

export const OUTLINES: Record<ReportKey, Outline> = {
  portrait: {
    words: [9000, 12000],
    chapters: ['The heart of your chart: Sun, Moon and Ascendant as one picture', 'Your balance: elements, modes and the chart ruler', 'Mind and voice: Mercury', 'Love and value: Venus', 'Drive and courage: Mars', 'Growth and limits: Jupiter and Saturn', 'The deep currents: Uranus, Neptune and Pluto', 'Your path: the North and South Node', 'Your houses: where life asks the most of you', 'The great aspects: the three or four strongest patterns in the chart', 'Living your chart: practices for every day'],
  },
  career: {
    words: [6000, 8000],
    chapters: ['Your calling: the Midheaven and its ruler', 'How you work best', 'Money and worth', 'Where you build mastery: Saturn', 'Where work luck grows: Jupiter', 'Planets in your 10th house and aspects to the Midheaven', 'Work as practice: bringing presence to the working day', 'Career timing for the next two years'],
  },
  child: {
    words: [6000, 8000],
    chapters: ['A letter to the grown ups', 'Feeling safe: the Moon', 'Who they are growing into: the Sun', 'Meeting the world: the Ascendant', 'Learning and talking: Mercury', 'Friends and loves: Venus', 'Energy and play: Mars', 'Fears and slow lessons: Saturn', 'Their natural rhythm', 'Raising a whole person: presence for parent and child'],
  },
  'horoscope-2027': {
    words: [12000, 15000],
    chapters: ['Your 2027 in one picture', 'The big chapters of the year', 'January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December', 'Retrogrades and eclipses for you', 'Carrying the year: practices'],
  },
  month: {
    words: [4000, 5500],
    chapters: ['Your month in one picture', 'The slow chapters underneath', 'Week one', 'Week two', 'Week three', 'Week four and the last days', 'New Moon and Full Moon', 'Practices for the month'],
  },
  season: {
    words: [5000, 6500],
    chapters: ['Your winter in one picture', 'The slow chapters of the season', 'The first month', 'The second month', 'The third month', 'Retrogrades in the season', 'Wintering: practices for the dark months'],
  },
  'year-detailed': {
    words: [9000, 11000],
    chapters: ['Your year in one picture', 'The slow chapters, one by one', 'Your progressed Moon this year', 'The year month by month', 'Retrogrades and how they touch you', 'Key dates', 'Living the year: practices'],
  },
  'two-year': {
    words: [9000, 11000],
    chapters: ['Your two years in one picture', 'Year one', 'Year two', 'The long chapters, one by one', 'Your progressed Moon and Sun', 'Big decisions and good timing', 'Walking the long road: practices'],
  },
  year: {
    words: [3500, 4500],
    chapters: ['Your year in one picture', 'The slow chapters, one by one', 'How the chapters meet', 'Practices for the year'],
  },
  'solar-return': {
    words: [4500, 6000],
    chapters: ['Your birthday year in one picture', 'The rising sign of the year and its ruler', 'Where the Sun shines this year', 'The Moon of the year', 'Planets on the angles', 'The strongest aspects of the year', 'How the year meets your birth chart', 'Practices for the year'],
  },
  synastry: {
    words: [6000, 8000],
    chapters: ['The two of you in one picture', 'Attraction', 'Feelings and safety', 'Talking and understanding', 'Commitment and the long run', 'Growing together', 'The strongest contacts between your charts', 'Love as practice'],
  },
  'synastry-global': {
    words: [10000, 13000],
    chapters: ['The two of you in one picture', 'Who each of you is: the big three', 'How your big threes meet', 'The five themes', 'The strongest contacts', 'How each of you loves: Mercury, Venus and Mars', 'Where you land in each other’s lives: house overlays', 'The chart of the two of you: the composite', 'The year ahead together', 'One field, two people: practices'],
  },
  'love-calendar': {
    words: [5000, 6500],
    chapters: ['Your year of love in one picture', 'The kinds of day and how to use them', 'The best days, season by season', 'The touchy days and how to soften them', 'The slow chapters for the two of you', 'Venus and Mars retrogrades', 'Practices for a year of love'],
  },
  horoscope: {
    words: [1200, 1800],
    chapters: ['Your week in one picture', 'Day by day', 'A practice for the week'],
  },
};
