import type { ToolGuide } from '../types';

export const GUIDE: ToolGuide = {
  slug: "planetary-hours",
  title: "Planetary Hours Calculator: Today's Planetary Hours by City",
  description: "Free planetary hours calculator. See sunrise, sunset, the day ruler and all 24 planetary hours in your city's local time, with what each planet's hour suits.",
  h1: "Planetary Hours",
  lead: "Each day and each night is split into twelve planetary hours, and every hour belongs to a planet. Pick a city and a date to see today's hours and find the right one for your task.",
  sections: [
    {
      id: "what-are-planetary-hours",
      title: "What planetary hours are",
      paras: [
        "Planetary hours are an old system for timing your day. The time from sunrise to sunset is split into twelve equal parts, and the time from sunset to the next sunrise into twelve more. Each part is called a planetary hour, and each one is ruled by one of the seven classical planets: the Sun, the Moon, Mercury, Venus, Mars, Jupiter and Saturn.",
        "The idea is simple. Each planet has its own nature, so each hour carries a different flavor. A Venus hour suits love, beauty and social plans. A Mercury hour suits writing, calls and study. By matching a task to the right hour, you work with the energy of the moment instead of against it. It is a small habit that adds a sense of rhythm to an ordinary day.",
        "Planetary hours have been used for well over a thousand years, by astrologers, farmers and anyone who wanted a little help with timing. They need no birth chart at all. Everyone in the same city shares the same hours on the same day, which makes them one of the easiest astrology tools to start using right away. All you need is your city and today's date.",
        "Picture a plain Wednesday. You wake at 7, and the calculator shows a Mercury day with a Mercury hour right at sunrise. That is a good moment to clear your inbox. Around lunch a Venus hour comes up, so you book dinner with a friend. Late in the afternoon a Saturn hour arrives, and you use it to pay bills. Nothing about your day had to change. You simply placed each task in the hour that fits it.",
      ],
    },
    {
      id: "planetary-hours-astronomy",
      title: "The astronomy behind planetary hours",
      paras: [
        "Planetary hours follow the Sun instead of the clock on the wall. Because the day is measured from sunrise to sunset, the length of a planetary hour changes with the seasons and with your latitude. In summer, when days are long, the twelve day hours stretch past 60 minutes and the twelve night hours shrink. In winter, it works the other way around.",
        "Near the equator, day and night stay close to twelve hours each all year, so planetary hours stay close to 60 minutes. The farther you go from the equator, the bigger the swing. In London on 21 June 2026, the calculator shows sunrise at 04:43 and sunset at 21:21, so each day hour lasts about 83 minutes and each night hour about 37. On 21 December 2026, sunrise is at 08:03 and sunset at 15:53, so each day hour lasts about 39 minutes and each night hour about 81.",
        "Compare that with Singapore, close to the equator. On the same June day, sunrise comes at 07:00 and sunset at 19:12, and every day hour runs about 61 minutes while every night hour runs about 59. The two cities share one date and two very different days. In London a June Mars hour gives you nearly an hour and a half for a long run, while a December one barely fits a short walk.",
        "Because sunrise and sunset depend on your exact place, two cities on the same date can have very different hours, even inside one time zone. That is why the calculator asks for a city. Its latitude and longitude set the sunrise and sunset, and its time zone sets the clock times you see. A city at the western edge of a time zone sees the Sun rise later on the clock than a city at the eastern edge.",
      ],
    },
    {
      id: "planetary-hours-order",
      title: "The Chaldean order and the planetary days",
      paras: [
        "The planets take turns in a fixed sequence called the Chaldean order. It lists the seven classical planets from the slowest to the fastest, as seen from Earth: Saturn, Jupiter, Mars, the Sun, Venus, Mercury and the Moon. After the Moon, the order starts again with Saturn. Hour after hour, day and night, the rulers follow this loop. Each planet hands the next hour to the planet that comes after it in the list.",
        "The first hour after sunrise belongs to the ruler of the weekday. Sunday starts with the Sun, Monday with the Moon, Tuesday with Mars, and so on through the week. Then the Chaldean order takes over. Because there are 24 hours in a full day and seven planets in the loop, the sequence lands each new sunrise on exactly the next weekday ruler. The two systems fit together perfectly.",
        "Here is the loop worked out for a Sunday. Day hour 1 is the Sun, then Venus, Mercury, the Moon, Saturn, Jupiter and Mars. Day hour 8 is the Sun again, and so is night hour 3 and night hour 10. Night hour 11 is Venus and night hour 12 is Mercury. The next planet in line is the Moon, and Monday's first hour belongs to the Moon. Since 24 hours hold three full loops of seven plus three extra hours, the day ruler and the two planets after it each get four hours, and the other four planets get three.",
        "This pattern is also where many weekday names come from. Saturday, Sunday and Monday still carry the names of Saturn, the Sun and the Moon in English. In Spanish, French and Italian, the names for Tuesday to Friday come from Mars, Mercury, Jupiter and Venus. English uses old Norse and Germanic gods for those four days, matched long ago to the same planets.",
      ],
      list: {
        title: "Planetary day rulers",
        items: [
          "Sunday: the Sun",
          "Monday: the Moon",
          "Tuesday: Mars",
          "Wednesday: Mercury",
          "Thursday: Jupiter",
          "Friday: Venus",
          "Saturday: Saturn",
        ],
      },
    },
    {
      id: "how-we-calculate-planetary-hours",
      title: "How our planetary hours calculator works",
      paras: [
        "You pick a city and a date. With no date chosen, the calculator shows the planetary day you are in right now, which before sunrise is still yesterday's. It finds the exact times of sunrise and sunset for that city with the astronomy-engine library, plus the next sunrise after it. It splits the daylight into twelve equal day hours and the darkness into twelve equal night hours, then assigns each hour its ruler, starting from the weekday ruler at sunrise.",
        "Every start and end time is shown in the city's local time, with daylight saving taken into account. If you are looking at today, the current hour is highlighted so you can see at a glance which planet rules right now. A tile at the top names that planet and counts the minutes left before the next hour begins. Each planet's hour comes with a short note on what it suits and what to hold off on, so you can plan without looking anything up.",
        "A third tile shows the length of every day hour and every night hour for the date. On an equinox in a city like London, both numbers sit near 60 minutes. Around the solstices the gap opens wide. The calculator rounds each length down to whole minutes, so a day hour of 83.2 minutes shows as 83 min. The start and end times in the table come from the exact split, so they always add up to the real sunrise and sunset.",
        "There is one special case. Above the Arctic Circle or below the Antarctic Circle, the Sun can stay up all day in summer or stay below the horizon all day in winter. With no sunrise or no sunset, there is nothing to split into hours, so the calculator tells you that planetary hours are unavailable for that day. Pick a date closer to the equinox and the hours return.",
      ],
      list: {
        title: "What the planetary hours page shows",
        items: [
          "Sunrise and sunset for your city and date",
          "The ruler of the day",
          "The planet ruling right now and the minutes left in its hour",
          "The length of each day hour and each night hour",
          "All 24 planetary hours with start and end times",
          "The current hour highlighted when you view today",
          "What each planet's hour suits and what to hold off on",
        ],
      },
    },
    {
      id: "planetary-hour-guide",
      title: "Each planetary hour and what it suits",
      paras: [
        "Every planetary hour takes on the nature of its ruler. Think of the list below as a quick guide to the seven hours you will meet each day. The calculator gives a fuller note for each one, including what to save for a different hour. Over time you may add your own notes, since each person feels the hours a little differently.",
        "The hours of the day ruler tend to be the strongest of the day. On a Friday, for example, Venus rules the first hour after sunrise and returns several times through the day and night, so Friday is a natural day for Venus tasks. If you have a choice of days, pick the day that matches your task, then pick the matching hour within it.",
        "Here is a worked example. In New York on Friday 4 December 2026, the calculator shows sunrise at 07:03 and sunset at 16:28. Venus rules day hour 1 from 07:03, day hour 8 from 12:33, night hour 1 from 18:54 and night hour 8 from 03:25. Each day hour lasts about 47 minutes and each night hour about 73. If you want to ask someone on a date, the lunch window from 12:33 to about 13:20 is easy to reach. If you want a long, slow dinner, the 18:54 Venus hour gives you more time.",
        "Some tasks fit two planets, and that is fine. A job interview could suit a Sun hour, for being seen, or a Jupiter hour, for asking for more. A hard talk with a partner could suit a Moon hour, for care, or a Venus hour, for peace. Pick the one that matches the result you want most. If you want to be noticed, choose the Sun. If you want to be heard kindly, choose the Moon.",
      ],
      list: {
        title: "The seven planetary hours",
        items: [
          "Sun hour: being seen, leading and asking someone in charge for support",
          "Moon hour: home, family, food and self care",
          "Mercury hour: writing, calls, study and short trips",
          "Venus hour: love, beauty, art and social plans",
          "Mars hour: exercise, hard tasks and bold action",
          "Jupiter hour: growth, teaching, travel plans and asking for more",
          "Saturn hour: planning, cleaning up and finishing long jobs",
        ],
      },
    },
    {
      id: "reading-planetary-hours",
      title: "How to read your planetary hours table",
      paras: [
        "The table lists all 24 hours in order, starting at sunrise. The first twelve rows are the day hours, marked Day 1 to Day 12, and the last twelve are the night hours, marked Night 1 to Night 12. Each row shows the ruling planet, the start time, the end time and two things that hour suits. Because the length of an hour changes with the seasons, the day rows and night rows will rarely be 60 minutes long.",
        "To use the table, decide what you want to do and find the planet that matches it. Then scan the table for that planet's hours. Each planet appears three or four times in a full day, so you usually have a few choices. Pick the one that fits your schedule, and start your task inside that window. Many people care most about the start, since the beginning of a task sets its tone.",
        "Watch the times near midnight. The night hours run past 00:00 and on into the early morning of the next calendar date. In London on 21 June 2026, night hour 6 is a Moon hour that starts at 00:25, and the last night hour, ruled by Mercury, starts at 04:06 and ends at the next sunrise. Those early rows still belong to Sunday's planetary day, even though your phone already says Monday.",
        "If you are watching the table on the day, look for the highlighted row. It shows the hour you are in right now. Many people like to check the current hour before sending an important message or starting a meeting, just to see what kind of energy is in the air. A quick look takes only a moment and can become part of your routine.",
      ],
    },
    {
      id: "using-planetary-hours",
      title: "Practical ways to use planetary hours",
      paras: [
        "Start small. Choose one task a day and time it with a matching hour. Send a hard email in a Mercury hour, plan a date in a Venus hour, or go for a run in a Mars hour. After a few weeks, you will notice which hours feel best for you and which ones you would rather skip. Those notes become your own personal guide.",
        "Planetary hours also help you avoid friction. If you need a calm talk, a Mars hour may add heat you would rather leave out. If you want to celebrate, a Saturn hour may feel heavy. Use the hold off notes in the calculator to steer around those mismatches when your schedule allows. Often a better hour is only an hour or two away.",
        "Try planning one whole week. On Sunday, look at the next seven days and pick one task for each day ruler. Monday is good for a family meal, Tuesday for a workout you keep putting off, Wednesday for a long call, Thursday for a request at work, Friday for a date or a gift, Saturday for clearing out a closet and Sunday for a small step that puts you in view. Then pick the matching hour inside each day. By the next Sunday you will have a real sense of how the system feels.",
        "Workers on fixed shifts can still use the hours. If you start at 9 every morning, check which planet rules that hour on each day of the week. You may find that Tuesday starts in a Mars hour, which suits a hard push, while Thursday starts in a Saturn hour, which suits careful planning. You can also time your breaks. A five minute call to a friend during a Venus hour costs nothing and can lift the rest of the day.",
        "Treat planetary hours as a light touch. Your schedule, your energy and common sense still come first. When you have some freedom in when to do something, the hours give you a simple way to choose. When you have none, do the task anyway and enjoy the rest of the day. A good plan in a plain hour still beats a rushed plan in a perfect one.",
      ],
      list: {
        title: "Easy planetary hour habits",
        items: [
          "Check the day ruler each morning",
          "Pick one task to time with a matching hour",
          "Save hard talks for calmer hours than Mars",
          "Use Saturn hours for chores and paperwork",
          "Use Venus hours for gifts, dates and art",
          "Note how each hour feels in a short journal",
        ],
      },
    },
    {
      id: "planetary-hours-seasons",
      title: "Planetary hours through the seasons and near the poles",
      paras: [
        "Planetary hours breathe with the year. Around the spring and autumn equinoxes, day and night are close to equal, so every hour is close to 60 minutes. In London on 20 March 2026, sunrise is at 06:03 and sunset at 18:13, and each day hour lasts about 61 minutes against about 59 at night. As summer comes on, the day hours stretch and the night hours shrink. As winter arrives, the opposite happens.",
        "The swing grows as you move toward the poles. In Reykjavik on 21 June 2026, the Sun rises at 02:55 and sets at 00:03, just after midnight. Each day hour lasts about 105 minutes, close to two hours, and each night hour only about 14. The whole night, all twelve hours of it, fits into less than three hours of clock time. A night Mars hour there lasts about as long as a coffee break.",
        "Past the polar circles, there are days when the Sun never sets or never rises. In Tromso in northern Norway, the Sun stays up all through 21 June, so there is no sunset to split the day from the night. On those days the calculator explains that planetary hours are unavailable, since there is no sunrise or sunset to measure from. Choose a date in spring or autumn and the hours come back.",
        "Checking the table across a few months is a nice way to feel the turning of the seasons. Save the same city on four dates: one near each equinox and one near each solstice. Look at how a Venus hour that lasted an hour and a half in June becomes a short window in December. You start to notice the light outside your window in a new way, which is one of the small gifts of this old system.",
      ],
    },
    {
      id: "planetary-hours-mix-ups",
      title: "Common planetary hours mix ups",
      paras: [
        "The most common mix up is starting the day at midnight. Planetary days begin at sunrise, so the hours before dawn on a Tuesday still belong to the night of Monday's planetary day. The calculator handles this for you when you leave the date on now: before sunrise it shows the previous planetary day. If you type in a date yourself, remember that you get the hours from that date's sunrise onward, so pick the previous date to see the pre dawn hours you are in.",
        "Another mix up is assuming each planetary hour lasts 60 minutes. They match clock hours only near the equinoxes or near the equator. A third is counting hours from 6 in the morning, as some simple charts do. A fixed 6 o'clock start ignores your real sunrise, which in London can be as early as 04:43 or as late as 08:03, and every hour after it shifts by the same amount.",
        "People also confuse planetary hours with transits. Planetary hours are the same for everyone in one city, while transits are personal and depend on your birth chart. The two work well together, but they answer different questions. Some also confuse the hour ruler with the Moon's sign for the day. The Moon may be in Leo while a Saturn hour rules the clock, and each tells you something different.",
        "A last mix up is reading too much into one hour. If a Mars hour brings a sharp email from your boss, that one hour says little about every Mars hour to come. Watch for patterns over weeks, and give more weight to the hours of the day ruler and to the hours you choose on purpose. A habit built on many small tries will tell you far more than a single dramatic hour.",
      ],
    },
    {
      id: "planetary-hours-next",
      title: "Planetary hours accuracy and what to explore next",
      paras: [
        "Planetary hours need no birth time, since they depend only on the place and the date. Accuracy comes from picking the right city. If you live in a small town, choose the nearest city in our list. A short distance makes little difference, though hundreds of miles can shift sunrise and sunset by several minutes, which shifts every hour with them.",
        "Sunrise in the calculator means the moment the top edge of the Sun appears over a flat, open horizon at sea level. Hills, tall buildings or a sea view can make the Sun appear a few minutes later or earlier where you stand. That small gap rarely matters. If a task falls right at the edge between two hours, give yourself five minutes of room and start a little after the change.",
        "Once you have your hours, open your free birth chart to see which planets are strongest for you. Many people favor the hours of their chart ruler or the planet closest to their Ascendant. The daily horoscope adds today's personal transits, and the zodiac sign pages explain the signs each planet rules. The compatibility page shows how two charts meet, a good next step for a Venus hour.",
      ],
      list: {
        title: "Where to go after your planetary hours",
        items: [
          "Free birth chart: the planets that matter most to you",
          "Chart ruler: the planet that guides your chart",
          "Daily horoscope: today's sky for you",
          "Transits: the sky on any date",
          "Retrograde checker: which planets are moving backward now",
          "Compatibility: how two charts meet",
        ],
      },
    },
  ],
  faq: [
    {
      q: "What are planetary hours?",
      a: "Planetary hours split the day from sunrise to sunset into twelve equal parts and the night from sunset to the next sunrise into twelve more. Each part is ruled by one of the seven classical planets, in a fixed order. People use them to time tasks to the planet that suits them best.",
    },
    {
      q: "How are planetary hours calculated?",
      a: "The calculator finds sunrise and sunset for your city and date, then divides the daylight into twelve equal day hours and the darkness into twelve equal night hours. The first hour after sunrise goes to the ruler of the weekday. The rest follow the Chaldean order: Saturn, Jupiter, Mars, Sun, Venus, Mercury and Moon.",
    },
    {
      q: "Why are planetary hours longer or shorter than 60 minutes?",
      a: "They follow the Sun instead of the clock. In summer, daylight is long, so each day hour stretches and each night hour shrinks. In London in late June, a day hour runs about 83 minutes and a night hour about 37. Near the equinoxes and near the equator, the hours come close to 60 minutes each.",
    },
    {
      q: "What planetary hour is it right now?",
      a: "Pick your city in the calculator above, leave the date on now, and the current hour is highlighted in the table. A tile at the top names the ruling planet and the minutes left in its hour. The row shows the start and end time in your local time, along with what that hour suits.",
    },
    {
      q: "When does a planetary day start?",
      a: "At sunrise. The first hour after sunrise belongs to the weekday ruler, and the planetary day runs until the next sunrise. That means the hours between midnight and dawn still belong to the previous planetary day. On a Tuesday at 5 in the morning, before sunrise, you are still in Monday's night hours.",
    },
    {
      q: "How many times does each planet rule an hour in one day?",
      a: "Three or four times. A full day holds 24 hours and the loop has seven planets, so three full loops leave three extra hours. Those go to the day ruler and the two planets after it in the Chaldean order. On a Sunday, the Sun, Venus and Mercury each rule four hours, and the other four planets rule three.",
    },
    {
      q: "Which planetary hour is best for love?",
      a: "Venus hours suit love, dates, gifts and anything to do with beauty or art. Friday, ruled by Venus, is the natural day for it. The Moon hour also works well for close, caring time at home. For a first move or a bold message, some people prefer a Mars hour.",
    },
    {
      q: "Which planetary hour is best for work and money?",
      a: "A Jupiter hour suits asking for a raise, pitching a plan or anything that should grow. A Sun hour suits being seen by people in charge. A Saturn hour suits budgets, contracts and long, careful tasks. A Mercury hour suits emails, calls and short deals. Pick the planet that matches the kind of work in front of you.",
    },
    {
      q: "Do I need my birth chart for planetary hours?",
      a: "No birth data is needed. Planetary hours depend only on the city and the date, so everyone in the same place shares them. If you want to go further, look at your birth chart and favor the hours of your chart ruler or of planets that are strong in your chart.",
    },
    {
      q: "Why does the calculator say hours are unavailable?",
      a: "Above the Arctic Circle or below the Antarctic Circle, the Sun can stay up all day in summer or stay down all day in winter. Without a sunrise or a sunset, there is no day or night to divide into twelve parts, so the calculator marks those days as unavailable.",
    },
    {
      q: "Where do the weekday names come from?",
      a: "Many come from the planetary day rulers. In English, Saturday, Sunday and Monday carry the names of Saturn, the Sun and the Moon. In Spanish, French and Italian, Tuesday to Friday are named for Mars, Mercury, Jupiter and Venus. English uses Norse and Germanic gods for those four days, matched to the same planets.",
    },
  ],
};
