/**
 * Solar Return report copy. House arrays: index 0 is the 1st house.
 * Original Astronomads copy.
 */

/** What a solar return is, at the top of the report. */
export const SR_INTRO: string[] = [
  'Once a year the Sun comes back to the exact degree it held when you were born. That moment is your solar return, and it falls within a day of your birthday. Astrologers cast a full chart for that minute and read it as the map of the year that follows, from this birthday to the next one.',
  'Your birth chart describes who you are for life. The solar return chart describes the weather you walk through for twelve months. Its rising sign sets the mood. The house that holds its Sun shows where your energy wants to go, and its Moon shows how the year feels from the inside. Read it next to your birth chart, since the two work as a pair.',
];

/** Where the chart is cast. */
export const SR_PLACE =
  'This sample is cast for the city where you were born. Many astrologers cast the solar return for the place where you spend your birthday instead, since the angles and houses move with the place while the planets stay put. The full report asks where you plan to be, so the chart fits your real birthday.';

/** Shown when the birth time is unknown. */
export const SR_NO_TIME =
  'Your birth time is unknown, so your natal Sun could be off by up to half a degree. That can move the return moment by about twelve hours and change its rising sign. The planets by sign stay reliable. Add a birth time for exact angles, and for the chapter on how the return falls in your birth houses.';

/** The ruler of the year: the planet that rules the return's rising sign, by its house in the return chart. */
export const SR_RULER_HOUSE: string[] = [
  'The ruler of your year sits in the 1st house of the return, so the year runs through you in a very direct way. Your choices, your body and your style carry the story. Start things yourself rather than waiting to be asked. A fresh daily habit set up in the first weeks can steer the whole twelve months.',
  'The ruler of your year sits in the 2nd house, so money and self worth carry the plot. You may earn in a new way or decide what you truly want to own. Every choice about spending says something about your values this year. Set one clear money goal and check on it at each new moon.',
  'The ruler of your year sits in the 3rd house, so the year moves through words, short trips and the people close by. A class, a blog or a long talk with a sibling could open the main door. Keep a notebook with you. The ideas you write down this year may grow into the next big step.',
  'The ruler of your year sits in the 4th house, so home and family steer the twelve months. You may move, fix up your space or spend more time with relatives. Roots matter now. Build a calm base first, since the rest of the year grows out of how safe you feel at home.',
  'The ruler of your year sits in the 5th house, so joy and creative play guide the year. Romance, children, art and sport all sit close to the center of the story. Make room for fun on purpose. Something you make for the pleasure of it may turn out to matter more than you expect.',
  'The ruler of your year sits in the 6th house, so daily work and health lead the year. Small routines carry real weight now. A better sleep rhythm or a cleaner work setup could change everything else. Pick two habits to improve and track them for a month before you add more.',
  'The ruler of your year sits in the 7th house, so other people shape your year. A partner, a client or a close friend plays a lead role. You learn about yourself through how you meet them. Choose your allies with care and talk openly about what each of you expects.',
  'The ruler of your year sits in the 8th house, so the year goes deep. Shared money, trust and old fears may rise for review. This is a strong year to clear a debt or have a brave talk. Letting go of something worn out makes room for a real renewal later in the year.',
  'The ruler of your year sits in the 9th house, so travel and learning point the way. A trip abroad, a course or a new belief can change your view of life. Say yes to what widens your world. Teach what you learn along the way, since passing it on helps it sink in.',
  'The ruler of your year sits in the 10th house, so career and reputation lead the year. Your work is more visible now, and people may hand you more duty. Aim for one clear goal you could name in a sentence. Effort you put in this year tends to show in public.',
  'The ruler of your year sits in the 11th house, so friends and groups steer the year. A team, a club or an online circle may bring the chances you need. Your hopes for the future come into focus. Share a plan with people who believe in it and let them help you build it.',
  'The ruler of your year sits in the 12th house, so much of the year happens on the inside. Rest, reflection and private work matter more than public wins. Give yourself time alone without guilt. Dreams, journals and long walks may show you what to do when the next birthday comes.',
];

/** The return's Ascendant in each natal house: where the year's new beginning lands in your life. */
export const SR_ASC_IN_NATAL: string[] = [
  'The rising degree of your return falls in your natal 1st house. The year begins close to home in the deepest sense: with you. It is a fine year to reset your look, your health and the way you introduce yourself. People respond to the version of you that you choose to show.',
  'The rising degree of your return falls in your natal 2nd house. The year begins with money, comfort and your sense of worth. You may look hard at what you earn and what you keep. A skill you already have could become a source of income if you price it fairly.',
  'The rising degree of your return falls in your natal 3rd house. The year opens through learning and talking. Neighbors, siblings and daily errands may bring more than usual. Write things down, send the message you keep putting off and sign up for the short course.',
  'The rising degree of your return falls in your natal 4th house. The year begins at home. Family needs, a move or a project in your living space may come first. Take care of the base and the rest of your plans will stand on firmer ground.',
  'The rising degree of your return falls in your natal 5th house. The year begins with play and the heart. Romance, children and creative work want more of your time. Let yourself enjoy something simply because you love it, and share it with people who cheer you on.',
  'The rising degree of your return falls in your natal 6th house. The year begins with work habits and health. You may change jobs, tasks or the way you plan your day. Small daily choices add up fast this year, so set them up with care in the first weeks.',
  'The rising degree of your return falls in your natal 7th house. The year begins through other people. A partner, a client or a rival may set the pace. Listen well and say what you need. A good deal or a deeper bond can come from honest talks early on.',
  'The rising degree of your return falls in your natal 8th house. The year begins below the surface. Shared money, intimacy and trust come up first. It may feel intense at times. Face one fear with patience and you may find a strength you forgot you had.',
  'The rising degree of your return falls in your natal 9th house. The year begins with a wider view. Travel, study or a new teacher may arrive early. Your beliefs get a refresh. Plan the trip or the course while the energy is high, since momentum fades if you wait.',
  'The rising degree of your return falls in your natal 10th house. The year begins with your public life. Career moves, a new title or a bigger role may lead the way. Others watch how you handle duty. Show steady effort and the year can raise your standing.',
  'The rising degree of your return falls in your natal 11th house. The year begins with friends and future plans. A group, a network or a shared cause may open doors. Spend time with people who think ahead. Write down three wishes for the year and share one of them.',
  'The rising degree of your return falls in your natal 12th house. The year begins in a soft and inward place. You may need more rest than usual before the outer action starts. Use the first months to heal and plan. The visible progress tends to come later in the year.',
];

/** The return's Midheaven in each natal house: where the year's goals and public life point. */
export const SR_MC_IN_NATAL: string[] = [
  'The return Midheaven falls in your natal 1st house, so your goals this year are about you as a person. A personal project or a new image can carry your public life forward. Be the face of your own work.',
  'The return Midheaven falls in your natal 2nd house, so the year’s aims point to money and resources. A raise, a new client or better savings may be the clearest win. Measure progress in real numbers.',
  'The return Midheaven falls in your natal 3rd house, so your goals this year run through words and contacts. Writing, teaching, sales or media work may lift your name. Your daily network matters.',
  'The return Midheaven falls in your natal 4th house, so a goal at home may be the big aim of the year. Buying, moving or caring for family can count as your main achievement. Treat home as a real project.',
  'The return Midheaven falls in your natal 5th house, so creative work and joy can become your public story. Show what you make. A hobby could turn into something people know you for.',
  'The return Midheaven falls in your natal 6th house, so the year’s aims are practical. Better systems at work, a healthier routine or a new skill may be the win. Steady service earns respect.',
  'The return Midheaven falls in your natal 7th house, so your goals run through partnership. A business partner, a marriage or a key client may shape your path. Choose people who share your aims.',
  'The return Midheaven falls in your natal 8th house, so the year’s aims touch shared money and deep change. Investments, taxes or a joint venture may need your attention. Careful research pays off.',
  'The return Midheaven falls in your natal 9th house, so your goals point far. Study, publishing, law or work abroad may lead the year. Aim for the course or the trip that grows your skills.',
  'The return Midheaven falls in your natal 10th house, so career sits right at the top of the year. This is a strong year to ask for more or step into a lead role. Your work is easy to see.',
  'The return Midheaven falls in your natal 11th house, so the year’s aims run through groups. A team goal, a community role or a long range dream may matter most. Your network carries you.',
  'The return Midheaven falls in your natal 12th house, so your goals this year may be private. Inner work, research or service behind the scenes can be the real achievement. Rest counts as progress.',
];

/** About planets on the return angles. */
export const SR_ANGULAR =
  'Planets in the 1st, 4th, 7th and 10th houses of a solar return sit on its angles. They speak loudest during the year, so their themes tend to show up in real events.';

/** About the aspects in the return chart. */
export const SR_ASPECTS =
  'The aspects in a solar return show which parts of you work as a team this year and which ones push against each other. The tightest ones matter most, so they come first.';

/** Shown when the return chart has no planets on its angles. */
export const SR_NO_ANGULAR =
  'No planet sits on an angle of your return this year. The houses that hold your Sun and Moon carry the story instead, so look to those two chapters first.';

/** Closing of the report. */
export const SR_CLOSING: string[] = [
  'A solar return works like a forecast for the season of your life that starts on your birthday. It shows the climate, and you choose what to plant. Read the rising sign chapter again a few months in. The year often makes more sense once you have lived a little of it.',
  'The planets keep moving after your birthday, so pair this chart with your monthly transits for timing. When your next birthday comes, a new return chart takes over and the story turns a page.',
];
