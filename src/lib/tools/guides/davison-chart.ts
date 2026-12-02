import type { ToolGuide } from '../types';

export const GUIDE: ToolGuide = {
  slug: "davison-chart",
  title: "Davison Chart Calculator: Free Relationship Chart for Two",
  description: "Free Davison chart calculator. Find the moment and place halfway between two births, see the relationship wheel, and read its planets by sign and house.",
  h1: "Davison Chart Calculator",
  lead: "A Davison chart is a real sky for the moment halfway between two births, cast at the place halfway between two birthplaces. Enter both births to see the chart of your relationship.",
  sections: [
    {
      id: "what-is-a-davison-chart",
      title: "What a Davison chart is",
      paras: [
        "A Davison chart is a single birth chart for a relationship. It is cast for the moment exactly halfway in time between two births, at the spot on Earth halfway between the two birthplaces. If one of you was born in March 1990 and the other in March 1994, the Davison moment falls in March 1992. The sky at that moment becomes the chart of the bond you share, as if the relationship had a birthday of its own.",
        "The method is named after the British astrologer who wrote about it in the 1970s. He wanted a chart that described a couple as one unit, with its own Sun, Moon and rising sign. Since a Davison chart is a real moment in time, you can read it with every tool you would use on a personal chart. Signs, houses, aspects and even the Moon phase all work the same way here.",
        "Davison charts work for any pair of people. Couples use them most, yet friends, business partners, siblings and parents with grown children can learn from them too. The chart describes what the two of you create together. It speaks to the shared space between you, the mood that fills a room when you are both in it and the purpose that keeps bringing you back.",
        "There is something oddly moving about the idea. On the Davison date, neither of you may have known the other existed. One of you might have been learning to ride a bike while the other was finishing school in another country. Yet the sky on that day, over a spot neither of you may ever visit, describes the bond you would one day build. Many couples like to look up what the world was doing on their Davison date, just for fun.",
        "Because it is a real chart, the Davison chart also behaves like one. It has a real Moon phase, so you can see whether your bond was born under a new Moon, a full Moon or somewhere in between. It can have retrograde planets. Mercury and Venus stay close to the Sun, as they always do in the sky. To many readers, this makes the Davison chart feel more natural than a chart built from midpoints alone.",
      ],
    },
    {
      id: "how-we-calculate-the-davison-chart",
      title: "How we calculate the Davison chart",
      paras: [
        "Our Davison Chart Calculator asks for both birth dates, birth times and birth cities. First we turn each local birth time into Universal Time using the city's own time zone history, so daylight saving and old clock changes are handled for you. Then we find the exact instant halfway between the two births. A gap of 8 years and 6 months, for example, puts the Davison moment 4 years and 3 months after the first birth, down to the minute.",
        "Next we find the halfway place. The latitude is the average of the two birth latitudes. The longitude is the midpoint of the two birth longitudes, measured the shorter way around the globe. Someone born in New York and someone born in Los Angeles get a Davison place in southern Kansas. Two people born in the same town get that same town. The place can land in open sea, which is fine, since the sky above it is still a real sky.",
        "With the moment and the place set, we cast a full chart with the astronomy-engine library, the same engine behind our free birth chart. Planet positions are true positions for that instant. The Midheaven and Ascendant come from the local sky at the Davison place, and the houses are Placidus, just like your own chart on Astronomads. The readings then describe the planets by sign and by house.",
        "Here is a full worked example of the time step. One person was born on 14 March 1990 at 08:00 Universal Time. The other was born on 20 September 1994 at 20:00 Universal Time. The gap between them is about four and a half years. Half of that gap, added to the first birth, lands on 17 June 1992 at 02:00 Universal Time. That is the Davison moment. Your result shows the time in Universal Time, labeled UTC, so it may differ from the local clock at the Davison place.",
        "Now the place step. New York sits at about 40.7 degrees north and 74.0 degrees west. Los Angeles sits at about 34.1 degrees north and 118.2 degrees west. The average latitude is about 37.4 degrees north, and the midpoint of the longitudes is about 96.1 degrees west. That point lies in southern Kansas. Your result shows the Davison place as a pair of numbers like these, with two decimal places.",
        "The shorter way rule matters for pairs born far apart. Someone born in Tokyo and someone born in Los Angeles are closer across the Pacific than across Asia and Europe. So their Davison longitude lands in the North Pacific, at about 169 degrees west, rather than somewhere over Europe. If the Placidus houses break down because the Davison place sits very far north or south, we switch to whole sign houses, as we do for any birth chart.",
      ],
      list: {
        title: "Steps behind every Davison chart",
        items: [
          "Each birth turned into Universal Time",
          "The exact halfway instant between the two births",
          "The average of the two birth latitudes",
          "The longitude midpoint, the shorter way around",
          "A full chart cast for that moment and place",
          "Readings for the planets by sign and by house",
        ],
      },
    },
    {
      id: "how-to-read-your-davison-chart",
      title: "How to read your Davison chart result",
      paras: [
        "Your result opens with the Davison date, time and place, so you can see the moment your relationship chart describes. Below that sits the wheel, drawn like any birth chart, with the planets around the outside and the Placidus house lines inside. Then come the readings. First you get the Sun, Moon, Mercury, Venus, Mars and Ascendant by sign, followed by the Sun, Moon, Venus and Mars by house.",
        "Start with the Davison Sun. It shows the purpose of the bond, what the two of you are building and what lights you both up when you are together. Then read the Davison Moon for the emotional climate, the things that make your shared life feel safe. Venus and Mars describe affection and drive inside the pair, and Mercury shows how you talk. The Ascendant is the face the relationship shows to friends and family.",
        "The houses add a setting. A Davison Sun in the 4th house places the heart of the bond at home, while a Davison Sun in the 10th turns it toward shared goals and public life. Read the house next to the sign for each planet, and test every line against real moments you have lived together. The readings that ring true are the ones worth keeping close.",
        "After the readings comes a list of aspects inside the chart, up to twelve of them, among the Sun, Moon, Mercury, Venus, Mars, Jupiter, Saturn, Ascendant and Midheaven. Each shows its orb, the gap in degrees from exact. Read the smallest orbs first. A Davison Sun conjunct Venus at 1 degree is a loud, warm theme that runs through the whole bond. A square at 5 degrees is real, yet it speaks in a lower voice.",
        "Here is how a reading might come together. The headline says the pair was born on a date in 1992, with a Gemini Sun. The tiles show the Moon in Libra in the 11th house, Venus in Cancer in the 12th and a Virgo Ascendant. The aspect list opens with Moon trine Sun at 2 degrees. Put together: a talkative, curious bond whose comfort comes from friends and shared causes, whose love is tender and kept fairly private, and which looks neat and helpful to others. The Sun and Moon trine says what the pair wants and what it needs pull in the same direction.",
        "A common mistake is to read the planets one at a time and stop there. Look for repeats instead. If the Sun, the Ascendant and a tight aspect all point toward work and service, that is the real theme of the bond. A single reading that feels off is less important than a theme that shows up three or four times in different places.",
      ],
      list: {
        title: "What your Davison chart result shows",
        items: [
          "The Davison date and time",
          "The Davison place halfway between your birthplaces",
          "A full chart wheel with Placidus houses",
          "The Davison Sun, Moon and Mercury by sign",
          "The Davison Venus, Mars and Ascendant by sign",
          "The Sun, Moon, Venus and Mars by house",
        ],
      },
    },
    {
      id: "davison-chart-vs-composite-chart",
      title: "Davison chart vs composite chart",
      paras: [
        "The composite chart and the Davison chart are both charts of a relationship, and people often confuse them. A composite chart takes each pair of planets, such as your Venus and your partner's Venus, and finds the midpoint between them along the zodiac. The result is a set of halfway points that belong to no single moment in the sky. A Davison chart finds a halfway moment in time and a halfway place on Earth, then reads the real sky there.",
        "That difference matters in a few ways. In a Davison chart every planet sits where it truly was, so the chart follows the rules of the real sky. Mercury stays close to the Sun, Venus stays within about 47 degrees of it, and the Moon phase is a true phase. Planets can be retrograde, just as in a birth chart. A composite chart has no real retrogrades, and now and then its midpoints place a planet somewhere the real sky would never put it.",
        "The slow planets often land in similar places in both charts, while the Sun, the Moon and the Ascendant can differ a lot, sometimes by whole signs. Many astrologers read both. The composite is often described as the inner design of a relationship, and the Davison as the relationship living in real time. Our Composite Chart Calculator gives the same readings, so you can open both and see which picture feels more like the two of you.",
        "Why does the Moon differ so much? In a composite chart, the Moon is the midpoint of your two birth Moons. In a Davison chart, the Moon is wherever the real Moon stood on the Davison date. The real Moon moves about 13 degrees a day and circles the zodiac in about 27 days, so over a gap of years it has gone around many times. Its place on the Davison date has little to do with the midpoint of your two Moons. The two methods can put the Moon in completely different signs.",
        "The Sun works differently, since it returns to the same place every year. Because of that, the Davison Sun lands either close to the composite Sun or close to the point opposite it, depending on the gap between your births. For example, two people born on 14 March, four years apart, get a Pisces Sun in both charts. If both charts agree on the Sun sign, you can treat that theme as extra solid.",
      ],
    },
    {
      id: "davison-chart-planets",
      title: "The planets in a Davison chart",
      paras: [
        "Each planet in a Davison chart describes one part of your shared life. The sign shows the style. A fire sign brings warmth and quick action, an earth sign brings patience and practical care, an air sign brings talk and ideas, and a water sign brings feeling and closeness. Read each planet's sign as the way that part of the relationship likes to work when things go well, and as a hint about what it needs when things feel stuck.",
        "The Davison Sun and Moon carry the most weight. When they sit in signs that get along, such as signs of the same element or signs two apart, the purpose of the bond and its comfort tend to pull the same way. When they sit in signs that clash, the pair may feel a lively push between what it wants to do and what it needs to feel safe. That push often becomes the engine of your growth as a couple.",
        "Davison Mercury is worth a close read for any pair that has to make decisions together. A Davison Mercury in Capricorn tends to plan ahead and stick to the plan. In Sagittarius, the pair may love big talks about life and travel and skip the fine print. In Cancer, the two may talk best in the kitchen or in the car, where things feel safe. If your Davison Mercury was retrograde, the pair may need to go over plans twice and do well with written notes.",
        "Davison Venus and Mars show the warm side and the driving side of the bond. Venus in Libra may love beauty, balance and evenings out with other couples. Venus in Scorpio may want depth and loyalty above all. Mars in Taurus may move slowly and stubbornly, yet it finishes what it starts. Mars in Gemini may scatter energy across many small projects at once. When Venus and Mars form an easy aspect, romance and teamwork tend to help each other.",
        "Do read the Davison Moon phase if you know it from the wheel. A bond born near a new Moon, with the Sun and Moon close together, often has one clear aim and a strong sense of starting fresh. A bond born near a full Moon, with the two lights opposite, often feels lively and aware of each partner as a separate person. Neither is better. They describe two shapes of togetherness.",
      ],
      list: {
        title: "The Davison chart points we read",
        items: [
          "Sun: the shared purpose and what the bond is here to build",
          "Moon: the emotional climate and what makes you feel safe together",
          "Mercury: how you talk, plan and solve problems as a pair",
          "Venus: affection and the pleasures you enjoy together",
          "Mars: shared drive and how you handle conflict",
          "Ascendant: the first impression the relationship gives others",
        ],
      },
    },
    {
      id: "davison-chart-houses",
      title: "Davison chart houses: where the relationship lives",
      paras: [
        "With both birth times, the Davison chart has a full set of Placidus houses. We read the house of the Sun, Moon, Venus and Mars. A planet's house shows the area of life where that part of the relationship does its main work. Two people with a Davison Venus in the 5th house may find their sweetest moments in play and creative projects, while a Davison Venus in the 2nd may show love through shared comforts and a well kept budget.",
        "Houses are the most time sensitive part of the chart. If one birth time is off by an hour, the Davison moment moves by half an hour, and the house lines shift with it. A planet near a house line may then fall into the next house. When that happens, read both houses and keep the one that matches your life together. Your own experience is the best tiebreaker you have.",
        "The house of the Davison Moon is often the easiest to check against real life, since it shows where the pair feels most at ease. A Davison Moon in the 3rd house may love long drives, local walks and catching up over coffee. In the 9th house, the pair may feel closest when traveling or learning something new together. In the 6th, comfort may come from shared routines: the same breakfast every Sunday, a weekly grocery run, a gym habit.",
        "A Davison Sun in the 7th house is a special case for couples. It puts partnership itself at the center of the bond, so the two of you may feel most like yourselves when you are seen as a team. A Davison Sun in the 12th house can point to a private, almost hidden bond, one that others rarely see the depths of. Many lasting couples have this placement and treasure the inner world they share.",
      ],
      list: {
        title: "Davison chart houses at a glance",
        items: [
          "1st house: the bond as a shared identity",
          "2nd house: money and shared values",
          "3rd house: daily talk and short trips",
          "4th house: home and family roots",
          "5th house: fun, romance and creative play",
          "6th house: routines and health habits",
          "7th house: partnership and commitment",
          "8th house: trust, intimacy, shared money and deep change",
          "9th house: travel and big beliefs",
          "10th house: shared goals and public life",
          "11th house: friends and future hopes",
          "12th house: rest and private healing",
        ],
      },
    },
    {
      id: "davison-chart-uses",
      title: "Practical uses for a Davison chart",
      paras: [
        "For couples, the Davison chart is a way to talk about the relationship as a third thing in the room. Instead of 'you always' or 'I never', you can look at the chart and ask what the bond itself needs. A Davison Moon in Cancer may ask for regular nights in, while a Davison Mars in Sagittarius may ask for trips and new plans. Naming those needs out loud makes them far easier to meet.",
        "The chart also works for friends, family and business partners. Two founders can read the Davison Mercury and the 10th house for clues about how they plan and present their work. Siblings can read the Davison Moon to understand the mood of the home they grew up in together. Old friends may find that the Davison Sun names the reason they keep finding their way back to each other after years apart.",
        "Because the Davison chart is a real chart, astrologers also follow transits to it, as they would to a personal chart. When a slow planet crosses the Davison Sun or Moon, the relationship may enter a new chapter. Our Couple's Year Ahead tool uses the composite chart for this kind of timing, and many people like to read the two side by side for a fuller view.",
        "Some couples treat the Davison date as a second anniversary. It falls on the same calendar day every year, and the Sun returns to its Davison place around then, much like a birthday. A small ritual on that day, such as a walk, a shared meal or a look back at the year, gives the bond a moment of its own that belongs to neither partner alone.",
        "A simple exercise works well for any pair. Each of you reads the Davison chart alone and picks the one line that feels most true. Then compare. If you picked the same line, you have found a shared truth about the bond. If you picked different lines, talk about why. Either way, you learn how each of you sees the relationship.",
      ],
      list: {
        title: "Good questions to bring to a Davison chart",
        items: [
          "What is this bond here to build?",
          "What helps us feel safe together?",
          "How do we make decisions as a pair?",
          "Where in life do we shine the most?",
          "How do we look to the people around us?",
        ],
      },
    },
    {
      id: "davison-chart-mix-ups",
      title: "Common Davison chart mix ups",
      paras: [
        "The most common mix up is treating the Davison chart as a score. It describes a relationship, and it gives no grade. Every chart has easy parts and stretching parts, and a Davison chart with many tense aspects can belong to a long, loving and lively bond. The tensions often point to the work the two of you do best together, the places where you keep each other growing.",
        "Another mix up is reading the Davison chart as if it belonged to one of you. The Davison Sun may be in a sign neither of you has, and that is normal. It describes what you create together. People also mix up the Davison place with a place to live or travel to. It is a point used for the math, and the bond needs no visit there to work.",
        "A third mix up is expecting the Davison chart and the composite chart to agree on everything. They use different methods, so their fast points often differ. Neither one is wrong. Read the themes they share with extra confidence, and treat the differences as two views of the same bond. Over time, many couples find that one of the two simply speaks to them more.",
        "People also forget that the time in the result is shown in Universal Time. If your Davison place is in Kansas, the local clock there would have read several hours earlier. The chart itself is right either way, since the sky depends on the true instant. Just keep the label in mind if you want to compare it with a local event.",
        "Last, some people expect the Davison chart to change when they swap the two names. It stays the same. The halfway moment and the halfway place are the same whichever person you enter first, so the chart, the wheel and every reading come out identical. Only the order of the names in the headline changes.",
      ],
    },
    {
      id: "davison-chart-birth-times",
      title: "Birth time accuracy in a Davison chart",
      paras: [
        "Birth times shape the Davison chart in a simple way. The Davison moment is the average of the two births, so an error in one birth time is cut in half. If one time is off by an hour, the Davison moment moves by 30 minutes. In that half hour the Davison Moon moves only about a quarter of a degree, so the Moon sign rarely changes. The Ascendant can move several degrees, though, since it turns through the whole zodiac each day.",
        "When one or both birth times are unknown, read the Davison planets by sign with confidence and treat the Ascendant and houses as open questions. The Sun, Mercury, Venus and Mars move slowly enough that a few hours make little difference. The Moon moves about 13 degrees a day, so a Davison Moon within about 7 degrees of a sign edge could belong to the neighboring sign. Read both Moon signs in that case.",
        "To put numbers on the Ascendant, it moves about 15 degrees an hour on average, faster for some signs and slower for others. A 30 minute shift in the Davison moment can move it by around 7 or 8 degrees. If your Davison Ascendant sits at 25 degrees Leo, a small error in one birth time could make it early Virgo. In that case, read both rising signs and keep the one that sounds more like the two of you.",
        "When either birth time is missing, the tool leaves out the Ascendant and the houses, and a short note says so. The planets by sign and the aspects among them still show. Once you find the times, add them and the full chart appears, with the house readings filled in.",
      ],
      list: {
        title: "Where to look for a birth time",
        items: [
          "A long form birth certificate",
          "Hospital or clinic records",
          "A baby book or birth announcement",
          "Parents or older relatives",
        ],
      },
    },
    {
      id: "what-to-explore-after-your-davison-chart",
      title: "What to explore after your Davison chart",
      paras: [
        "The Davison chart is one view of a relationship. The Compatibility page at /compatibility compares your two charts directly, with theme scores and every contact between them. The Composite Chart Calculator builds the midpoint version of your relationship chart, and the Synastry Chart draws both charts as a double wheel with house overlays. Together they show the bond from the inside and from each person's side.",
        "If you want to start with the basics, the sign pair pages read your two Sun signs in depth, such as Aries and Leo at /compatibility/aries-and-leo. The zodiac sign pages at /zodiac explain the sign of your Davison Sun or Moon in more detail. You can browse every free calculator at /tools, from Big Three Compatibility to Best Dates Together, whenever you want a new angle on the two of you.",
        "A good order for an evening with your partner: open the Davison chart first and read the Sun, Moon and Ascendant aloud. Then open the composite chart from the button below the result and compare the same three points. Last, open the Synastry Chart to see how each of you lands in the other's houses. By the end, you will have three views of the same bond and a lot to talk about.",
      ],
      list: {
        title: "Next steps on Astronomads",
        items: [
          "Compatibility for two full charts at /compatibility",
          "Composite Chart Calculator",
          "Synastry Chart with house overlays",
          "Sign pair pages such as /compatibility/aries-and-leo",
          "Zodiac sign pages at /zodiac",
          "Every free calculator at /tools",
        ],
      },
    },
  ],
  faq: [
    {
      q: "What is a Davison chart?",
      a: "A Davison chart is a relationship chart cast for the moment halfway in time between two births, at the place halfway between the two birthplaces. It is a real sky at a real moment, so it has true planet positions, a true Moon phase and its own houses. Astrologers read it as the birth chart of the bond itself.",
    },
    {
      q: "How is the Davison chart calculated?",
      a: "We turn both births into Universal Time and find the exact instant halfway between them. The place uses the average of the two birth latitudes and the midpoint of the two longitudes, taken the shorter way around the globe. Then we cast a full chart for that moment and place with Placidus houses.",
    },
    {
      q: "What is the difference between a Davison chart and a composite chart?",
      a: "A composite chart finds the midpoint between each pair of planets, which gives halfway points with no single moment behind them. A Davison chart finds the halfway moment and place, then reads the real sky. The slow planets often match closely, while the Moon, the Sun and the Ascendant can differ by whole signs.",
    },
    {
      q: "Do I need birth times for a Davison chart?",
      a: "Birth times matter most for the Ascendant and the houses, which depend on the clock. The planets by sign hold up well without times, since an error in one birth time is cut in half in the Davison moment. The Moon is the one planet to double check, especially when it sits near the edge of a sign.",
    },
    {
      q: "Why is our Davison place in the ocean?",
      a: "The Davison place is a point found by math: the average latitude and the halfway longitude. For two birthplaces far apart, that point often lands in open sea. This is perfectly fine. The sky above the ocean at that moment is still a real sky, and the chart reads the same way as any other.",
    },
    {
      q: "Can a Davison chart show if a relationship will last?",
      a: "A Davison chart describes the style and purpose of a bond. It makes no forecast of an ending. Long, happy relationships come with every kind of Davison chart, including ones with many tense aspects. Use the chart to understand what the two of you build together and what helps the bond feel its best.",
    },
    {
      q: "Can I make a Davison chart for friends or family?",
      a: "Yes. The method works for any two people: friends, siblings, a parent and a grown child, or business partners. The readings speak about the shared space between you, so they fit many kinds of bonds. For friends, the Davison Sun and Moon often describe why the friendship feels the way it does.",
    },
    {
      q: "What does the Davison Sun mean?",
      a: "The Davison Sun shows the purpose of the relationship and what the two of you are building together. Its sign describes the style of that purpose, and its house shows the area of life where it shines. The Davison Sun may sit in a sign neither of you has, since it belongs to the bond itself.",
    },
    {
      q: "Which matters more, the Davison chart or synastry?",
      a: "They answer different questions. Synastry compares two charts and shows how each person affects the other. The Davison chart shows the relationship as a single thing with its own nature. Many people read synastry first to understand the pull between them, then the Davison chart to understand what they create together.",
    },
    {
      q: "Why is the Davison time shown in UTC?",
      a: "The Davison moment is a single instant in time, and Universal Time is the clearest way to name it. The local clock at the Davison place would show a different hour, and the place may sit in open sea with no local clock at all. The planets and houses depend only on the true instant and the place, so the chart is the same either way.",
    },
    {
      q: "Can a Davison chart have retrograde planets?",
      a: "Yes. A Davison chart is a real sky, so any planet that was moving backward from Earth's view at the Davison moment shows as retrograde, just as it would in a birth chart. This is one way the Davison chart differs from a composite chart, where every planet is a midpoint and none can be retrograde.",
    },
    {
      q: "What if we were born on the same day?",
      a: "Then your Davison moment falls between your two birth times on that same day, and the place sits halfway between your birthplaces. If you were born in the same town, the Davison chart can look a lot like both of your charts, with the Moon and Ascendant falling somewhere between yours. Twins born minutes apart get a Davison chart almost identical to their own.",
    },
    {
      q: "Where do we find our Davison place on a map?",
      a: "Your result shows the place as a latitude and a longitude, such as 37.38°N, 96.13°W. You can type those numbers into any map app to see the spot. For two people born in London and Sydney, for example, it lands in the Arabian Sea off the southwest coast of India. The spot is used only for the math.",
    },
  ],
};
