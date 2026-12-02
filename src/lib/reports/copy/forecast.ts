/**
 * Framing text for the forecast reports and the Personal Horoscope. The transit readings themselves
 * come from TRANSIT_SLOW and TRANSIT_FAST. Sign arrays: index 0 is Aries. House arrays: index 0 is the
 * 1st house. "{x}" marks a value filled in by the page. Original Astronomads copy.
 */

export type ForecastCopyKind = 'horoscope-2027' | 'month' | 'season' | 'year-detailed' | 'two-year' | 'year';
type SlowKey = 'jupiter' | 'saturn' | 'uranus' | 'neptune' | 'pluto';
type FastKey = 'sun' | 'mercury' | 'venus' | 'mars';
type Tone = 'blend' | 'ease' | 'tension';

/** The opening of each report. */
export const KIND_INTRO: Record<ForecastCopyKind, { lead: string; intro: string[] }> = {
  month: {
    lead: 'One month, read day by day from your own chart.',
    intro: [
      'This forecast follows the sky through {span}. Each day that brings something new for you has its own entry, with the exact date of each contact and how long you will feel it.',
      'The fast planets set the pace of a month. The Sun brings focus, Mercury brings talk, Venus brings warmth and Mars brings push. The slow planets run underneath as longer chapters, and the new and full Moons mark the start and the peak of each lunar cycle.',
    ],
  },
  season: {
    lead: 'The three months of winter, from solstice to equinox.',
    intro: [
      'This forecast runs from the winter solstice on {start} to the spring equinox on {end}. Those two dates come from the Sun itself, so the season here matches the sky to the minute.',
      'Winter is a season for roots. Daylight is short in the north, and many people turn toward home and long plans. Read each month as its own chapter, then look at the season as a whole to see where your energy wants to go.',
    ],
  },
  'year-detailed': {
    lead: 'A full year from today: long chapters and fast days.',
    intro: [
      'This forecast covers the twelve months from {start} to {end}. It starts with the slow planets, Jupiter to Pluto, which shape the big chapters of a year. Then it turns to the fast planets and the days they light up in your chart.',
      'After that you will find each retrograde of the year and the part of your chart it touches, your progressed Moon, which shows your inner season, and a timeline that puts every date in order month by month.',
    ],
  },
  'two-year': {
    lead: 'Two years ahead, for big decisions and long plans.',
    intro: [
      'This forecast covers twenty four months, from {start} to {end}. It keeps to the slow planets, since they decide the shape of long plans. A move, a new job or a family change is easier to time when you can see these chapters coming.',
      'Each year gets its own summary. Your progressed Moon and Sun show how you grow from the inside over the same stretch of time.',
    ],
  },
  year: {
    lead: 'The big chapters of your next year, in plain words.',
    intro: [
      'This forecast covers the twelve months from {start} to {end}. It keeps to the slow planets, Jupiter to Pluto, which set the big chapters of a year. Each one gets its dates and a short reading.',
    ],
  },
  'horoscope-2027': {
    lead: 'Your whole year, month by month, from your own chart.',
    intro: [
      'This is your horoscope for {year}, read from the exact positions of the planets and your birth chart. It opens with the big picture of your year. Then each month gets its own chapter, with the long themes and the fast days. It ends with the retrogrades of the year and the part of your chart each one touches.',
      'Keep it close and come back to it at the start of each month. The dates are exact, so you can plan around them.',
    ],
  },
};

/** How to read a forecast. */
export const HOW_TO_READ: string[] = [
  'A transit is a planet in the sky making an angle to a planet or point in your birth chart. Your birth chart stays fixed, and the sky keeps moving across it. Each contact wakes up the part of you that the natal point stands for.',
  'Slow planets move so slowly that one contact can last for months. Because a planet seems to back up during its retrograde, it can cross the same degree up to three times. Each crossing is an exact pass. The first pass raises the theme, the middle one tests it and the last one settles it.',
  'Each transit has a tone. A meeting blends two energies into one. A helping angle makes things flow. A testing angle asks you to change something, and it often brings the most growth. Both kinds of tone carry gifts, and most people live some of each.',
];

/** What each slow planet brings as a chapter, and the color of a year it leads. */
export const SLOW_THEME: Record<SlowKey, { title: string; text: string; year: string }> = {
  jupiter: {
    title: 'Growth and open doors',
    text: 'Jupiter grows whatever it touches. Its chapters last a few weeks to a few months and bring chances, teachers and a lift in hope. The task is to choose well, since Jupiter can also grow habits you would rather shrink.',
    year: 'Jupiter leads this year, so the mood leans toward growth. Doors open, and people offer help. Choose the few chances that fit your real goals and give them your full effort.',
  },
  saturn: {
    title: 'Structure and commitment',
    text: 'Saturn asks for proof. Its chapters last several months and bring work, limits and a clear sense of what is real. The reward is something solid that lasts for years, built one honest step at a time.',
    year: 'Saturn leads this year, so the mood leans toward building. Some things take longer than you would like, and the work you put in now holds for a long time. Pick one goal and commit to it.',
  },
  uranus: {
    title: 'Change and freedom',
    text: 'Uranus wakes you up. Its chapters can last close to a year and bring news, sudden turns and a strong need for room. Old patterns break so a truer way of living can come through.',
    year: 'Uranus leads this year, so expect a few surprises. Plans may change fast, and some of the changes free you. Keep a little room in your schedule and say yes to the new idea that keeps coming back.',
  },
  neptune: {
    title: 'Dreams and softness',
    text: 'Neptune softens edges. Its chapters can last a year or more and bring dreams, music and a pull toward faith or art. Clear facts help a lot during these months, since things can feel blurry.',
    year: 'Neptune leads this year, so the mood is soft and inward. Feelings run deep, and your imagination is strong. Write down your dreams, check the facts on big choices and give time to art or rest.',
  },
  pluto: {
    title: 'Deep change and power',
    text: 'Pluto works below the surface. Its chapters can last up to two years and bring endings that make space for new life. What leaves during a Pluto chapter has usually finished its work.',
    year: 'Pluto leads this year, so change runs deep. Something old ends, and something stronger grows in its place. Let go with care, and trust that you will come out of it with more power over your own life.',
  },
};

/** What each fast planet brings for a few days. */
export const FAST_THEME: Record<FastKey, string> = {
  sun: 'The Sun puts a spotlight on the point it touches for a few days. You notice that part of your life and feel like acting on it.',
  mercury: 'Mercury brings talk, news and plans to the point it touches. Messages and short trips cluster around these dates.',
  venus: 'Venus brings warmth, pleasure and a softer mood. It is a good time for people you love and for money choices made with care.',
  mars: 'Mars brings push and heat. Energy rises, and so does impatience, so give it a clear task.',
};

/** Framing for the number of exact passes. */
export const PASS_COUNT: { one: string; three: string; many: string } = {
  one: 'This one has a single exact pass. It builds, peaks on that day and fades after.',
  three: 'Retrograde motion brings this one back three times. The first pass opens the subject, the second asks for a real change and the third settles what you have learned.',
  many: 'This chapter has several exact passes. Each one brings the theme back for another round, a little deeper each time.',
};

/** The tone of a transit, as a short label. */
export const TONE_LABEL: Record<Tone, string> = { blend: 'A meeting', ease: 'A helping angle', tension: 'A testing angle' };

/** The area of life a moving planet crosses, by natal house. */
export const TRANSIT_HOUSE: string[] = [
  'It moves through your 1st house, so the change shows in your body, your looks and the way you meet the world.',
  'It moves through your 2nd house, so the change shows in money, belongings and your sense of worth.',
  'It moves through your 3rd house, so the change shows in talk, study, siblings and your daily trips.',
  'It moves through your 4th house, so the change shows at home, in family and in your roots.',
  'It moves through your 5th house, so the change shows in romance, play, children and the things you make.',
  'It moves through your 6th house, so the change shows in work, health and your daily habits.',
  'It moves through your 7th house, so the change shows in close partners and one to one deals.',
  'It moves through your 8th house, so the change shows in intimacy, shared money and deep trust.',
  'It moves through your 9th house, so the change shows in travel, study and what you believe.',
  'It moves through your 10th house, so the change shows in your career and your public name.',
  'It moves through your 11th house, so the change shows in friends, groups and your hopes for later.',
  'It moves through your 12th house, so the change shows in rest, private life and the work done behind the scenes.',
];

/** A new Moon in each sign. */
export const NEW_MOON_SIGN: string[] = [
  'A new Moon in Aries is a starting gun. Begin one brave thing and let the first step be small.',
  'A new Moon in Taurus favors slow, steady starts. Plant a habit or a savings plan that can grow for months.',
  'A new Moon in Gemini opens a new conversation. Sign up for the class or send the message you keep drafting.',
  'A new Moon in Cancer starts a new chapter at home. Make your space kinder or reach out to family.',
  'A new Moon in Leo invites you to be seen. Start a creative project or say yes to more fun.',
  'A new Moon in Virgo is good for a fresh routine. Pick one habit to fix and keep it simple.',
  'A new Moon in Libra starts a new chapter with others. Begin a partnership or reset a bond with a frank talk.',
  'A new Moon in Scorpio asks you to go deep. Start something private that matters to you.',
  'A new Moon in Sagittarius opens the map. Plan a trip, start a course or set a big goal.',
  'A new Moon in Capricorn is a time to set long goals. Write down where you want to be by the end of the year.',
  'A new Moon in Aquarius favors new friends and fresh ideas. Join a group or try a new tool.',
  'A new Moon in Pisces starts a softer cycle. Rest, dream and let a hope take shape.',
];

/** A full Moon in each sign. */
export const FULL_MOON_SIGN: string[] = [
  'A full Moon in Aries brings feelings out fast. Speak up, then take a breath before you push.',
  'A full Moon in Taurus shows what you value. Enjoy what you have and let go of one thing you keep out of habit.',
  'A full Moon in Gemini fills the air with news. Listen well and keep your replies short.',
  'A full Moon in Cancer brings home and family into the light. Let yourself feel it and ask for care.',
  'A full Moon in Leo puts your heart on show. Celebrate something you made, and share the stage.',
  'A full Moon in Virgo shows what needs fixing. Clear one task and be kind to yourself about the rest.',
  'A full Moon in Libra brings a relationship to a peak. Look for the fair middle and say what you need.',
  'A full Moon in Scorpio stirs deep feelings. Let an old hurt go and trust a person who has earned it.',
  'A full Moon in Sagittarius shows the bigger picture. Share what you believe and let others share too.',
  'A full Moon in Capricorn brings work to a peak. Notice what you have built and where you need help.',
  'A full Moon in Aquarius brings friends and causes into the light. Give your group a little of your time.',
  'A full Moon in Pisces softens everything. Rest more, and let tears or music clear the air.',
];

/** A new Moon falling in each natal house. */
export const NEW_MOON_HOUSE: string[] = [
  'For you it falls in the 1st house, a personal new year in miniature. Start something just for you.',
  'For you it falls in the 2nd house. Set a money goal or start saving for something you love.',
  'For you it falls in the 3rd house. Start a new study, a new journal or a new habit of reaching out.',
  'For you it falls in the 4th house. Begin a home project or plant a new family habit.',
  'For you it falls in the 5th house. Start a creative project or plan more time for play and romance.',
  'For you it falls in the 6th house. Begin a health routine or a better way to run your workday.',
  'For you it falls in the 7th house. Start fresh with a partner or open a new working bond.',
  'For you it falls in the 8th house. Start an honest talk about trust or shared money.',
  'For you it falls in the 9th house. Plan travel, start a course or open your mind to a new view.',
  'For you it falls in the 10th house. Set a career goal and take the first visible step.',
  'For you it falls in the 11th house. Join a group, make a new friend or write down a hope for later.',
  'For you it falls in the 12th house. Begin a rest practice and give yourself time alone.',
];

/** A full Moon falling in each natal house. */
export const FULL_MOON_HOUSE: string[] = [
  'For you it falls in the 1st house. You feel more visible, and others react to you strongly. Balance your needs with theirs.',
  'For you it falls in the 2nd house. Money matters come to a head. Look at what you earn and what you spend with open eyes.',
  'For you it falls in the 3rd house. A talk or a piece of news peaks. Say what you mean in simple words.',
  'For you it falls in the 4th house. Home and work pull on you at once. Give some time to the people under your roof.',
  'For you it falls in the 5th house. Romance, children or a creative project reach a high point. Enjoy the moment.',
  'For you it falls in the 6th house. Your body asks for care. Look at your routines and drop one that drains you.',
  'For you it falls in the 7th house. A partner shows you something about yourself. Listen before you answer.',
  'For you it falls in the 8th house. Deep feelings and shared money surface. Speak plainly about what you need.',
  'For you it falls in the 9th house. A plan to travel or study comes to a head. Decide if it still fits who you are.',
  'For you it falls in the 10th house. Your work is in the spotlight. Take credit for what you have done.',
  'For you it falls in the 11th house. Friends and groups bring news or a choice. See which bonds still lift you.',
  'For you it falls in the 12th house. You may feel tired or tender. Rest, and let something old fade away.',
];

/** A new or full Moon landing on a natal point. "{point}" is the point and "{theme}" what it stands for. */
export const LUNATION_TOUCH = 'It lands close to your natal {point}, so this Moon speaks straight to your {theme}.';
export const ECLIPSE_NOTE = 'This one is an eclipse. Eclipses speed things up, and what starts or ends near one often shapes the next six months.';

/** Best days and gentle days. */
export const BEST_DAYS_INTRO = 'These days carry the most helpful transits. Use them to start, ask, launch or sign.';
export const EASY_DAYS_INTRO = 'These days carry the most testing transits. Go easy, leave extra time and save big talks for a calmer day.';

/** How a retrograde touches the chart. "{planet}" is the planet, "{points}" the natal points it crosses. */
export const RETRO_TOUCH = {
  points: 'During this retrograde, {planet} backs over your natal {points}. Expect old subjects tied to {them} to come back for review.',
  none: 'This retrograde crosses no planet in your chart, so it works in the background. Use it for review and repair.',
  houses: 'It moves through your {houses} house, so that part of life is where you will notice the slow down.',
};

/** The overall tone of a span of time, from the balance of its transits. */
export const SPAN_TONE: Record<'ease' | 'tension' | 'mixed', string> = {
  ease: 'Most of the contacts in this stretch are helping angles. Things tend to flow, so it is a good time to start and to ask for what you want.',
  tension: 'Most of the contacts in this stretch are testing angles. Expect to work for results, and know that the effort builds real strength.',
  mixed: 'This stretch mixes helping and testing angles. Some doors open easily while others need a push, so choose your timing day by day.',
};

/** Months with few contacts. */
export const CALM_MONTH = 'This is a calm month with few new contacts. Use it to rest, finish things and get ready for the next chapter.';

/** Progressions. */
export const PROG_INTRO = 'Progressions move your birth chart forward one day for each year of life. The progressed Moon changes sign about every two and a half years and shows your inner season. The progressed Sun changes sign about every thirty years and shows a slow change in who you are.';

/** Birth time unknown. */
export const NO_TIME = 'Your birth time is unknown, so this forecast leaves out the Ascendant, the Midheaven and the houses. Every transit to your planets is still here.';

/** Closing for every forecast. */
export const CLOSING = 'A forecast shows the weather, and you choose how to dress for it. Use the helping dates to move forward and the testing dates to build strength. Your chart is the same chart all year, and you grow into more of it each time the planets come back around.';
export const METHOD = 'Calculated from the true positions of the planets with Placidus houses. Orbs: 2° for the Sun to Jupiter, 1.5° for Saturn and 1.2° for Uranus to Pluto. Dates are given in the time zone of the birth place. Text written by Astronomads.';

/** The Personal Horoscope, written like a weekly letter. */
export const HOROSCOPE = {
  greeting: 'Hi {name},',
  intro: 'Here is your week from {start} to {end}, read from your own chart. Each day has the Moon for you and the one transit that matters most. The longer chapter running in the background is at the top, so you can keep it in mind all week.',
  background: 'The chapter in the background',
  calmBackground: 'No slow planet is close to a point in your chart this week. It is a calm stretch, so the daily Moon and the fast planets set the tone.',
  calmDay: 'No fast planet makes a close contact today. Follow the Moon and keep the day simple.',
  signoff: 'Have a good week. Your next letter arrives on Monday.',
  team: 'The Astronomads team',
};

/** The Moon's phase on a day, for the weekly letter. Keys match moonPhase names. */
export const MOON_PHASE_DAY: Record<string, string> = {
  'New Moon': 'The Moon is new, so the cycle starts over. Set one clear intention.',
  'Waxing Crescent': 'The Moon is a thin crescent and growing. Take the first steps on what you started.',
  'First Quarter': 'The Moon is at first quarter. Push through the first bump and make a choice.',
  'Waxing Gibbous': 'The Moon is almost full. Fine tune your plans and keep going.',
  'Full Moon': 'The Moon is full, so feelings and results come to a peak. Notice what you see.',
  'Waning Gibbous': 'The Moon is past full. Share what you have learned and say thank you.',
  'Last Quarter': 'The Moon is at last quarter. Clear out what you no longer need.',
  'Waning Crescent': 'The Moon is a fading crescent. Rest, reflect and get ready for the next start.',
};

/** When a span has no chapter of a kind. */
export const NO_SLOW = 'No slow planet is close to a point in your chart during this stretch. That gives you a steady base, and the fast planets set the pace.';
export const NO_RETRO = 'No planet turns retrograde in this stretch. Plans tend to move forward on schedule.';
