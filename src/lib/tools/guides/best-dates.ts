import type { ToolGuide } from '../types';

export const GUIDE: ToolGuide = {
  slug: "best-dates",
  title: "Best Dates Together: Your Best Days as a Couple in 90 Days",
  description: "Score the next 90 days for you and your partner. Find your best dates for romance, talk, adventure, home, plans and care, with ideas and days to go easy.",
  h1: "Best Dates Together",
  lead: "We score each of the next 90 days against both of your charts and label the best ones with a kind and a date idea. Plan your next evening out with the sky on your side.",
  sections: [
    {
      id: "what-is-best-dates-together",
      title: "What Best Dates Together does",
      paras: [
        "Best Dates Together looks at the next 90 days and finds the ones that suit the two of you best. For each day, it checks where the Moon, Mercury, Venus, Mars and Jupiter will be, and how they meet the Sun, Moon, Venus and Mars in both of your charts. Days when the sky touches both charts warmly score highest. The best dates come with a label and an idea for how to spend them.",
        "Each of the best days gets one of six kinds: romance, talk, adventure, home, plans or care. On the page they read Romance, Good talks, Adventure, Home time, Making plans and Caring. The kind tells you what the day favors, so you can match your plans to the mood of the sky. A romance day is lovely for a dinner out, while a home day may be better for cooking together and an early night. The tool also lists a few days to go easy.",
        "You get up to 12 best dates in one list, set out in calendar order. When the filter is on All, the tool first takes the two best days of each kind and then fills the rest of the list with the highest scores left. That way you see a spread of moods, and the list never fills up with twelve talk days in a row. Pick one kind with the filter and you see the 12 best days of that kind alone.",
        "The tool is made for couples, though it works for any two people who spend time together, such as best friends, a parent and a grown child, or two roommates. The point is simple. Some days are easier to share than others, and a little planning can turn an ordinary evening into one you both remember for a long time.",
        "Picture a couple with a free Saturday every other week. Without the list, they pick a weekend at random and hope for the best. With the list, they see that one Saturday is a romance day and the next is a go easy day. They book the special dinner for the first and keep the second for takeout and a film. Nothing about their lives changed. They simply gave their best plan to the day most likely to carry it.",
      ],
    },
    {
      id: "how-we-score-your-best-dates",
      title: "How we score your best dates",
      paras: [
        "First we build both birth charts. We turn each local birth time into Universal Time using the city's own time zone history, then compute true planet positions with the astronomy-engine library, the same engine behind our free birth chart. From each chart we take four personal points: the Sun, Moon, Venus and Mars. These are the parts of a chart most tied to mood, affection and energy.",
        "Then we step through each of the next 90 days. For every day we place the Moon, Mercury, Venus, Mars and Jupiter in the sky at noon Universal Time and check the aspects they make to all eight personal points across your two charts. We use five aspects: the conjunction, sextile, square, trine and opposition. Conjunctions, sextiles and trines count as warm contacts and feed a kind of day. Squares and oppositions count as friction.",
        "Each planet of the day has an orb, the number of degrees a contact may be off from exact and still count. The Moon gets 6 degrees, since it moves so fast. Mercury, Venus, Mars and Jupiter get 3 degrees each. The sextile is a little tighter for the Moon, at 4 degrees. The closer a contact is to exact, the more it adds. An exact contact counts three times as much as one right at the edge of its orb.",
        "Here is a worked example. Say your Venus sits at 14 degrees Taurus and your partner's Venus sits at 20 degrees Capricorn. On one day, Venus in the sky reaches 13 degrees Virgo. That is 1 degree from a trine to your Venus, well inside the 3 degree orb, so it adds a strong romance contact for you. The same day, the Moon sits at 22 degrees Taurus, 2 degrees from a trine to your partner's Venus. That adds a romance contact for your partner too.",
        "Because both of you have a romance contact that day, the romance total gets a boost of 40 percent. In this example the two contacts add to about 2.1 points, and the boost lifts that to about 2.9. A day that reaches only one of you gets no boost. This is the heart of the tool: shared days beat solo days. Last, any friction from Mars or the Moon is taken away, at a little over half its size, to give the final score.",
      ],
      list: {
        title: "What goes into each day's score",
        items: [
          "The Moon, Mercury, Venus, Mars and Jupiter of the day, at noon Universal Time",
          "Your Sun, Moon, Venus and Mars",
          "Your partner's Sun, Moon, Venus and Mars",
          "Conjunctions, sextiles and trines that feed one of the six kinds",
          "A 40 percent boost when a kind reaches both charts",
          "Friction from squares and oppositions that involve Mars or the Moon",
        ],
      },
    },
    {
      id: "how-to-read-your-best-dates",
      title: "How to read your best dates",
      paras: [
        "Your result lists your best dates in order of the calendar, each with its date, its kind, the sign the Moon is in, a short reading and four date ideas. Read the kind first. It tells you the mood the day supports. Then read the idea and adjust it to your own life. A suggestion to try a new trail might become a bike ride along the river, as long as it keeps the same spirit of trying something together.",
        "The Moon sign on each line is worth a look. The Moon sets the emotional weather of a day, and its sign gives a hint about tone. A romance day with the Moon in Leo may suit something showy and fun, like a rooftop dinner. A romance day with the Moon in Cancer may suit something soft, like a meal at home with old photos. Same kind, two moods. Let the Moon sign shape the details.",
        "Below the best dates you will find up to five days to go easy. These are the days when the sky leans tense against your charts. They make no claim that anything will go wrong. They simply suggest a softer plan, like a calm night at home or extra patience in conversation. Many couples like to save big talks and big plans for a better day.",
        "Look at the spread of kinds across the 90 days. If you see several talk days within a week, that stretch may be good for planning a trip or working through a question together. If romance days cluster near a birthday or anniversary, you have a ready made window to celebrate. The calendar works best as a gentle guide for choices you were already making.",
        "Use the filter when you have a goal in mind. Say you want to plan a weekend away. Set the filter to Adventure and look for a day that falls on a Friday or Saturday. Then switch to Making plans and pick a day a few weeks earlier to sit down and book it. Two filters, two dates, one trip that starts and ends on the right foot.",
      ],
      list: {
        title: "What your best dates result shows",
        items: [
          "Up to 12 best days over the next 90 days, in date order",
          "The kind of each best day and the sign the Moon is in",
          "A short reading and four date ideas for each best day",
          "A filter to show one kind of day at a time",
          "Up to five days to go easy",
        ],
      },
    },
    {
      id: "best-dates-by-kind",
      title: "Best dates by kind of day",
      paras: [
        "Each kind of day comes from a set of contacts. Romance days come mostly from Venus: Venus in the sky meeting your Sun, Venus or Mars, or the Moon, Mars or Jupiter meeting your natal Venus. Good talks come from Mercury meeting your Sun, Moon or Venus. Adventure comes from Mars meeting your Sun or Mars, Jupiter meeting your Mars, or the Moon meeting your Mars.",
        "Making plans comes from Mercury meeting your Mars, Mars meeting your Moon, or Jupiter meeting your Sun. Caring comes from Venus or Jupiter meeting your Moon, or the Moon meeting your Sun. Home time comes from the Moon in the sky meeting your natal Moon. The Moon in a water sign, which means Cancer, Scorpio or Pisces, also gives home time a small push, since those signs favor comfort and closeness.",
        "Use the list below for ideas, then make them your own. A great date depends most on the attention you give each other. The right day for a long walk and a deep talk might be worth more than a fancy dinner on a day when one of you feels tired. Match the plan to the kind and you give the day its best chance.",
        "Think of the kinds as six different rooms in one house. Romance is the candlelit dining room. Good talks is the kitchen table late at night. Adventure is the front door, open to the road. Home time is the couch with the good blanket. Making plans is the desk with the calendar on the wall. Caring is the bathroom with the warm towels. Each room has its own use, and a good week moves through several.",
        "Some couples find that one kind shows up far more than the others. That says something about how the sky is moving against your charts this season. If you see mostly Good talks, Mercury is busy near your personal points. If you see mostly Adventure, Mars or Jupiter is making contacts. The mix will change as the window rolls forward, so check back in a month and the balance may look quite different.",
      ],
      list: {
        title: "The six kinds of best dates",
        items: [
          "Romance: a candlelit dinner at home, a sunset walk or a short love note",
          "Good talks: a long walk with a big question, coffee over trip plans or a trivia night",
          "Adventure: a new trail, a day trip to a new town or a climbing gym",
          "Home time: a family recipe, a blanket fort for movie night or warm bread from the oven",
          "Making plans: a budget for the season, dates for the next trip or a list of yearly goals",
          "Caring: a shoulder massage, an errand to lighten a load or breakfast in bed",
        ],
      },
    },
    {
      id: "best-dates-sky-planets",
      title: "The planets behind your best dates",
      paras: [
        "The five planets we use move at very different speeds. The Moon moves about 13 degrees a day and changes sign every two or three days, so it shapes the mood of most dates. With a 6 degree orb, a single Moon contact lasts about a day. That is why the Moon gives you single bright days rather than long seasons. It also has slightly less weight per contact than the other planets, at 80 percent, since its touch is so brief.",
        "Mercury and Venus each move about one degree a day on average, sometimes faster and sometimes slower. With a 3 degree orb on each side, their contacts last around five or six days. That gives you a small window to plan around. When Mercury or Venus slows down to turn retrograde, a contact can linger for a week or more, and the same kind of day may show up again and again.",
        "Mars moves about half a degree a day, so its contacts last longer and add a steady push of energy. A Mars trine to your Sun might run for ten or twelve days. Jupiter is the slowest of the five. It moves only a small fraction of a degree each day, so a Jupiter contact can color several weeks at once. When a Jupiter trine overlaps with a warm Moon and Venus day, you get some of the brightest best dates of the season.",
        "Here is how they stack. Say Jupiter has been trine your partner's Sun for three weeks, which adds a steady plans contact every single day. On most days that alone is a quiet background. Then one Thursday the Moon passes over your Sun and Venus moves within a degree of your Mars. Now three contacts pile up at once, across both charts, and that Thursday jumps near the top of the list.",
      ],
      list: {
        title: "The day's planets at a glance",
        items: [
          "Moon: mood and comfort, about 13 degrees a day, 6 degree orb",
          "Mercury: talk and plans, about one degree a day on average, 3 degree orb",
          "Venus: love and pleasure, about one degree a day, 3 degree orb",
          "Mars: energy and drive, about half a degree a day, 3 degree orb",
          "Jupiter: luck and generosity, a small fraction of a degree a day, 3 degree orb",
        ],
      },
    },
    {
      id: "best-dates-go-easy-days",
      title: "Days to go easy on your best dates calendar",
      paras: [
        "Every 90 days include a few tense ones. Friction builds when the planets of the day form squares or oppositions that involve Mars or the Moon: Mars in the sky, the Moon in the sky, or your natal Mars. These are the contacts most tied to short tempers and low patience. A day goes on the go easy list when its friction passes a set level, and the tool shows the five days with the most friction.",
        "Here is a worked example. Say the Moon is exactly square your Mars on a Tuesday. That adds a full 1.5 points of friction. On the same day, Mars in the sky sits 1 degree from opposing your partner's Moon, which adds about 1.2 more. The total, near 2.7, is well past the line, so Tuesday shows up as a day to go easy. It also drops in the best dates ranking, since friction is taken off the warm score.",
        "Go easy days are perfect for simple plans. Order in, watch a comfort film or take separate time to rest and catch up later. If a hard talk is coming, try to hold it for a better day. If it has to happen on a go easy day, slow down, listen more and take a break if voices rise. These small steps help the day pass gently.",
        "A go easy day for the two of you can still be a fine day for one of you alone. If most of the tense contacts fall on one chart, that person may want some extra space while the other feels well. Use the day to support each other in small ways. A warm meal, a kind message in the afternoon or an early night can make a tense sky feel much lighter.",
        "Notice that a day can hold both warm and tense contacts. A day may carry a lovely Venus trine and a sharp Moon square at once. The score weighs them against each other, so a day with lots of warmth can still make the best list even with some friction. In that case, follow the kind on the label and keep the evening short and sweet, ending before anyone gets tired.",
      ],
    },
    {
      id: "best-dates-uses",
      title: "Practical uses for your best dates",
      paras: [
        "The most common use is choosing when to go out. Pick a romance or adventure day for a special evening, and keep go easy days for staying in. Many people use the list for bigger moments too: a proposal, a first trip together, meeting the family or moving in. A warm day gives those moments a little extra help from the sky.",
        "The list also helps with everyday life. Making plans days can be good for budgets, chores and shared calendars. Caring days can be good for checking in after a busy week. Friends can use the list to plan a reunion, and a parent and a grown child can pick a day for a long lunch. Come back now and then, since the 90 day window rolls forward each day.",
        "Here is one way to plan a month. Open the list on the first of the month and note one romance day, one adventure day and one caring day. Put them in your shared calendar with a short plan beside each. Then mark the go easy days in a softer color. You now have a simple rhythm: a few bright days to look forward to and a few gentle ones to protect.",
        "A long distance couple can use the list too. If you see each other only once a month, look for the strongest day in the window when you plan a visit. Two days of travel and one great evening is a better trade on a romance day than on a go easy day. On the days apart, a Good talks day is a nice time for a long video call.",
        "The list can help with timing a hard question too. If you need to talk about money, a move or a change at work, look for a Good talks or Making plans day. Those days lean toward clear words and calm choices. Write down the main points first, so the talk stays on track, and plan something kind for after, even if it is just a walk around the block.",
      ],
      list: {
        title: "Ways to use your best dates",
        items: [
          "Plan a special evening on a romance day",
          "Book a trip for an adventure day",
          "Save big talks for Good talks or Making plans days",
          "Check in with each other on Caring days",
          "Keep go easy days simple and restful",
          "Time visits and video calls if you live apart",
        ],
      },
    },
    {
      id: "best-dates-mix-ups",
      title: "Common best dates mix ups",
      paras: [
        "The most common mix up is treating a best date as a guarantee. The score shows how the sky meets your charts, and your own choices still matter most. A thoughtful plan on an average day can be wonderful, and a rushed plan on a top day can fall flat. Another mix up is reading a go easy day as a bad day. It is simply a day to keep things gentle.",
        "People also forget that the score uses a single moment each day: noon Universal Time. The Moon moves about half a degree every hour, so a day can feel a little different in the morning and the evening. If you live far from Greenwich, say in California or Australia, your local evening sits many hours away from that noon moment. The label describes the day as a whole, so treat it as the theme for that date.",
        "Another mix up is thinking a day missing from the list is a bad day. The list shows only the top 12, and only days with a warm score above zero. Many good days fall just outside the top. If your free evening lands on a day with no label, that only means it scored a little lower than the leaders. A good plan still makes for a good night.",
        "Finally, remember that the score looks at both of you. A day that lifts only one of you ranks lower than a day that lifts you both, because of the 40 percent shared boost. If you run the tool with a different partner or friend, the list will look completely different, even for the same 90 days. Each pair of charts has its own calendar.",
      ],
    },
    {
      id: "best-dates-birth-times",
      title: "Birth time accuracy for your best dates",
      paras: [
        "Birth times matter most for each person's Moon. The Moon moves about 13 degrees a day, so a missing birth time can move a natal Moon by up to about 7 degrees either way. That can shift which days the sky touches your Moon, and Moon contacts play a big part in the score. With both birth times, your best dates are as sharp as they can be.",
        "Here is what that looks like. Say your true Moon sits at 10 degrees Libra, but with no birth time the chart puts it at 16 degrees Libra. A Venus trine in the sky that is exact to your true Moon would read 6 degrees off to the chart, outside its 3 degree orb. The tool would miss that caring day and might mark a different one a few days later. The overall pattern stays similar, though single days can move.",
        "The Sun, Venus and Mars in your charts move slowly, so they stay close even without birth times. If you know only your birth dates, the list still gives you a useful picture, and the days driven by Venus, Mars and Jupiter stay reliable. Treat Home time and Caring days with a little more flexibility, since those often lean on the Moon. A birth certificate is the best place to find a time.",
        "If one of you has a time and the other does a rough guess, use the guess. A time within an hour or two is far better than none, since it pins the Moon to within about a degree. Ask a parent, look in a baby book or check hospital papers. Even a memory like early morning or just after lunch can narrow things down.",
      ],
    },
    {
      id: "what-to-explore-after-your-best-dates",
      title: "What to explore after your best dates",
      paras: [
        "Best Dates Together looks at the next 90 days. For the bigger picture, the Couple's Year Ahead follows the slow planets across your relationship chart for the next 12 months. The Compatibility page at /compatibility compares your two charts with five theme scores and every contact explained. The Synastry Chart draws both charts as a double wheel, so you can see the links behind your best dates.",
        "The sign pair pages read your two Sun signs in depth, such as Gemini and Libra at /compatibility/gemini-and-libra. The zodiac sign pages at /zodiac explain the signs of your Moon, Venus and Mars, which shape so many of your best dates. Every free calculator lives at /tools, including the Composite Chart Calculator and the Davison Chart Calculator for the chart of your relationship.",
        "A good order to try them is this. Start with Compatibility to see your five theme scores. Then open the Synastry Chart to see which planets link your charts. Come back here to put those links into dates on a calendar. When a new season starts, check the Couple's Year Ahead for the slow themes, and use this tool for the single days inside them.",
      ],
      list: {
        title: "Next steps on Astronomads",
        items: [
          "Couple's Year Ahead for the next 12 months",
          "Compatibility at /compatibility",
          "Synastry Chart with house overlays",
          "Sign pair pages such as /compatibility/gemini-and-libra",
          "Zodiac sign pages at /zodiac",
          "Every free calculator at /tools",
        ],
      },
    },
  ],
  faq: [
    {
      q: "How does Best Dates Together pick our best dates?",
      a: "For each of the next 90 days, we check how the Moon, Mercury, Venus, Mars and Jupiter of that day meet the Sun, Moon, Venus and Mars in both of your charts. Warm aspects build up a score for one of six kinds of day, and a kind that reaches both of you gets a 40 percent boost. Friction from Mars and the Moon is taken off. The highest scoring days become your best dates.",
    },
    {
      q: "What are the six kinds of days?",
      a: "The kinds are Romance, Good talks, Adventure, Home time, Making plans and Caring. Each one describes what the day favors, based on the contacts doing the most work. Romance days suit dinners and sunset walks, talk days suit long chats, and adventure days suit day trips. Home time, Making plans and Caring days suit evenings in, shared goals and gentle check ins.",
    },
    {
      q: "How many best dates does the tool show?",
      a: "Up to 12, sorted by date. With the filter on All, the tool first picks the two best days of each kind, then fills the rest with the highest scores left. With one kind picked, you see the 12 best days of that kind. Only days with a warm score above zero make the list.",
    },
    {
      q: "What is a day to go easy?",
      a: "It is a day when squares and oppositions involving Mars or the Moon build up past a set level across your two charts. It makes no claim that anything will go wrong. It simply suggests simple plans, extra patience and saving big talks for a better day. Up to five of these days appear below your best dates.",
    },
    {
      q: "Why does the Moon matter so much?",
      a: "The Moon moves about 13 degrees a day, faster than any other planet, so it meets new points in your charts almost every day. It also rules mood and comfort, which shape how a date feels. It has the widest orb, 6 degrees, and plays a part in friction too. Mercury, Venus, Mars and Jupiter move more slowly and add longer themes behind the Moon's daily changes.",
    },
    {
      q: "What does the Moon sign on each date mean?",
      a: "It shows the sign the Moon is in at noon Universal Time that day. It works as a hint about tone. A fire sign Moon leans lively, an earth sign Moon leans practical, an air sign Moon leans chatty and a water sign Moon leans soft. A water sign Moon also gives Home time a small push in the scoring.",
    },
    {
      q: "Do we need birth times for best dates?",
      a: "Birth times sharpen the results, mostly through each person's Moon. Without a time, a natal Moon can be off by up to about 7 degrees, which can shift Moon contacts by a day or so and can hide some 3 degree contacts from the slower planets. The Sun, Venus and Mars stay close without times, so days driven by those contacts remain reliable.",
    },
    {
      q: "Can friends use Best Dates Together?",
      a: "Yes. The scoring works for any two people. Friends can pick a talk or adventure day for a catch up or a trip, and a parent and a grown child can choose a caring or home day for a long visit. The date ideas work well for many kinds of bonds, with a little adjusting.",
    },
    {
      q: "How far ahead can I see?",
      a: "The tool covers the next 90 days from today. The window rolls forward each day, so you can come back any time for fresh dates. For the bigger picture, the Couple's Year Ahead shows the slow planet seasons across your relationship chart for the next 12 months.",
    },
    {
      q: "Why did our list change when I swapped the two people?",
      a: "It should stay the same, since the score adds up contacts to both charts in the same way. If your list looks different, check that both birth dates, times and cities are the same as before. A small change to a birth time can move a Moon by a few degrees and shuffle the order of close days.",
    },
    {
      q: "Can a day be a best date and a go easy day at once?",
      a: "Yes, now and then. A day can carry strong warm contacts and strong friction together. The friction lowers its score, yet a lot of warmth can keep it in the top 12. On such a day, follow the kind on the label and keep plans short and relaxed, with room to rest if moods dip.",
    },
    {
      q: "Is a best date a guarantee of a great time?",
      a: "A best date is a day when the sky meets your charts warmly, and it gives a good plan a little extra help. Your choices still matter most. Attention, kindness and a plan that suits you both will make any day better. Use the list as a friendly guide for choices you were already making.",
    },
  ],
};
