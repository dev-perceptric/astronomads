import type { ToolGuide } from '../types';

export const GUIDE: ToolGuide = {
  slug: "couple-year-ahead",
  title: "Couple's Year Ahead: 12 Month Relationship Forecast for Two",
  description: "See the next 12 months for you and your partner, with dated Jupiter, Saturn, Uranus, Neptune and Pluto aspects to your composite chart and to each chart.",
  h1: "Couple's Year Ahead",
  lead: "Follow the slow planets across your relationship chart, month by month, for the next 12 months. Each dated aspect comes with a reading for the two of you.",
  sections: [
    {
      id: "what-is-the-couples-year-ahead",
      title: "What the Couple's Year Ahead is",
      paras: [
        "The Couple's Year Ahead is a calendar of the next 12 months for two people. It follows the five slow planets, Jupiter, Saturn, Uranus, Neptune and Pluto, as they move through the sky, and marks the dates when they form exact aspects to your relationship chart. It also marks the dates when Jupiter and Saturn touch each of your own charts. Every date comes with a short reading.",
        "In astrology, a transit is a planet in today's sky meeting a point in a chart. Fast planets like the Moon pass by in hours, so their effects come and go. Slow planets linger for weeks or months near the same degree, so their transits shape whole seasons. That makes them the best guide to the chapters a relationship moves through, from a growth spurt to a time of settling down.",
        "This tool is made for couples, though it works for any close pair, such as best friends or business partners. The readings speak about the bond you share and about each of you within it. The goal is to help you plan with care. A season of Saturn may be the right time to build, while a Jupiter season may be the right time to say yes to something new together.",
        "Think of it as a weather outlook for the relationship rather than a list of events. A weather report says a warm front is coming on Thursday; it says nothing about whether you will go to the beach. In the same way, a Jupiter trine to your composite Sun says the season favors growth and good will between you. Whether that turns into a trip, a new home or simply a happy stretch of evenings on the couch depends on what the two of you choose.",
        "Many couples use it once at the start of the year, mark a few dates on a shared calendar, and then check back each month. Others open it before a big decision, such as signing a lease or planning a wedding, to see what the sky looks like around their chosen dates. Both ways work. The tool always counts the next 12 months from the day you open it, so the calendar rolls forward on its own.",
      ],
    },
    {
      id: "how-we-calculate-the-couples-year-ahead",
      title: "How we calculate your Couple's Year Ahead",
      paras: [
        "First we build both birth charts. We turn each local birth time into Universal Time using the city's own time zone history, then compute true planet positions with the astronomy-engine library. Next we build your composite chart, the chart of the relationship. Each composite planet sits at the midpoint of the two matching planets, measured along the shorter arc between them. The composite Ascendant comes from the midpoint of your two Midheavens at your average birth latitude.",
        "Then we follow Jupiter, Saturn, Uranus, Neptune and Pluto through the next 12 months, day by day. Whenever one of them reaches an exact aspect to the composite Sun, Moon, Venus or Ascendant, we refine the moment to the exact date. We do the same for Jupiter and Saturn against each person's own Sun, Moon and Venus. The results are sorted into months, so the year reads like a calendar.",
        "Slow planets turn retrograde for part of each year, so they can cross the same degree more than once. A single aspect may show up as one exact date, or as three dates spread over several months: forward, backward, then forward again. When you see the same aspect listed three times, read it as one long season with three peaks.",
        "Here is a small worked example of the math. Say one partner's Venus sits at 4 degrees Sagittarius and the other's at 20 degrees Sagittarius. Their midpoint, the composite Venus, is 12 degrees Sagittarius. Now picture Jupiter moving through Leo in the sky. A trine is 120 degrees, so when Jupiter reaches 12 degrees Leo, it forms an exact trine to your composite Venus. The tool scans the sky in small steps, finds the day Jupiter crosses 12 Leo, then narrows the time down to within a few minutes and lists that date.",
        "Each aspect is checked from both sides of the zodiac. A square can come from 90 degrees ahead of the point or 90 degrees behind it, and the same goes for the sextile and trine. So for one composite point, a slow planet has eight spots around the zodiac where it would form an aspect: the conjunction, the opposition, and two each for the sextile, square and trine. That is why a fast mover like Jupiter can touch the same point twice in one year by two different aspects.",
      ],
      list: {
        title: "Steps behind your Couple's Year Ahead",
        items: [
          "Both birth charts from your dates, times and cities",
          "A composite chart made from the midpoint of each planet pair",
          "The five slow planets followed through 12 months",
          "Exact aspects to the composite Sun, Moon, Venus and Ascendant",
          "Jupiter and Saturn aspects to each person's Sun, Moon and Venus",
          "Every date sorted by month, each with a reading",
        ],
      },
    },
    {
      id: "how-to-read-your-couples-year-ahead",
      title: "How to read your Couple's Year Ahead",
      paras: [
        "Your result reads like a calendar, one month at a time. Each entry names the slow planet, the aspect, the point it touches and the exact date. A line such as Jupiter trine composite Venus tells you that a season of warmth and generosity in your love life peaks on that day. The reading below each entry explains what the transit tends to bring and how to use it well.",
        "Start by scanning the whole year. Notice the months with several entries and the months with none. Busy months tend to feel eventful, and quiet months can be a welcome rest. Slow planets move so gently that empty months are normal. Then look at which points come up most. A year full of composite Moon entries is a year about home and feelings, while a year of composite Ascendant entries is about how you show up together.",
        "Next, read the personal entries for each of you. When Saturn touches one partner's Sun, that person may feel more serious or busy, and the relationship can support them through it. When Jupiter touches one partner's Venus, that person may feel extra loving and open. Reading both lists side by side helps you understand each other's moods during the year.",
        "The headline tells you how many key dates fall in the next 12 months. Each entry shows a short date, the symbol of the moving planet, and the aspect symbol in its color. Below that sits a line such as \"Saturn square your relationship's Moon\" or a line that names one partner's Venus, using your first names. Entries about the bond carry a reading written for the pair. Entries about one person start with \"For\" and their name, so you can tell at a glance whose season it is.",
        "Here is how a stretch of the calendar might look and read. In March: Jupiter sextile your relationship's Sun. In May: Saturn conjunct one partner's Moon. In June: Jupiter trine your relationship's Venus. Read together, the spring opens with an easy chance to grow as a team, then one of you goes through a heavier, more private stretch, and early summer brings a warm, loving peak. A couple who sees this can plan a light trip for June and keep May calm for the partner who needs it.",
        "A good habit is to circle the conjunctions first. A slow planet sitting right on a point tends to mark the start of a new chapter. Then note the oppositions and squares, which show where effort is needed. The trines and sextiles fill in the easy openings. This gives you a rough shape of the year in a few minutes, before you read each entry in full.",
      ],
      list: {
        title: "The aspects in your calendar",
        items: [
          "Conjunction: a planet lands right on the point and starts a new chapter",
          "Sextile: an easy opening worth acting on",
          "Square: friction that asks for a change",
          "Trine: a smooth season that supports what you already have",
          "Opposition: a moment of balance between your needs and the world's",
        ],
      },
    },
    {
      id: "couples-year-ahead-slow-planets",
      title: "The slow planets in your Couple's Year Ahead",
      paras: [
        "Each slow planet has its own style and pace. Jupiter moves through about one sign a year and brings growth, luck and a wish for more. Saturn spends about two and a half years in each sign and brings structure, tests and lasting results. Their transits are the ones you will see most often, since they move fast enough to hit several points in a year.",
        "Uranus, Neptune and Pluto move much more slowly. Uranus spends about seven years in each sign and brings surprise and change. Neptune spends about fourteen years in each sign and brings dreams, softness and sometimes fog. Pluto spends anywhere from about twelve to thirty years in a sign and brings deep change at the root. When one of these three touches your composite chart, the season can last most of the year.",
        "Speed tells you how long each season lasts. Jupiter moves about 30 degrees a year on average, so it stays within one degree of a point for roughly a week or two on each side of the exact date, longer when it slows to turn. Saturn moves about 12 degrees a year, so its seasons stretch to a month or more on each side. Uranus covers about 4 degrees a year, Neptune about 2, and Pluto only a degree or two. An outer planet near a station can sit on the same degree for months.",
        "Jupiter seasons often feel like doors opening. Couples may get an offer, meet helpful people or simply feel more generous with each other. The one thing to watch is doing too much: Jupiter likes more of everything, including spending and plans. Saturn seasons ask for commitment and real work. They are a good time to set a budget, sign a lease, finish a home project or have the serious talk you have been putting off. What you build under Saturn tends to last.",
        "Uranus often arrives with a surprise. A sudden job offer in another city, a change in routine or a strong need for more freedom inside the bond are all common. The trick is to stay curious instead of rigid. Neptune softens edges, and under its touch a couple may feel more romantic, more spiritual or more confused about what they want. Pluto digs deep. Its seasons tend to clear out what no longer works, so something stronger can grow in its place.",
      ],
      list: {
        title: "The five slow planets at a glance",
        items: [
          "Jupiter: growth and good fortune, about one sign a year",
          "Saturn: commitment and steady effort, about two and a half years per sign",
          "Uranus: change and fresh air, about seven years per sign",
          "Neptune: romance and imagination, about fourteen years per sign",
          "Pluto: deep renewal, about twelve to thirty years per sign",
        ],
      },
    },
    {
      id: "couples-year-ahead-composite-points",
      title: "The four composite points in your Couple's Year Ahead",
      paras: [
        "We track four points in your composite chart, each one a part of the relationship. The composite Sun is the purpose of the bond and what it is building. The composite Moon is the emotional climate, the comfort and closeness you share. The composite Venus is love, pleasure and affection. The composite Ascendant is the face the relationship shows the world and the way you start things as a pair.",
        "A transit to the composite Sun often marks a turning point in what the relationship is about, such as a move, a wedding or a shared project. A transit to the composite Moon often touches home, family and how you care for each other. Venus transits shape romance and money. Ascendant transits change how others see you as a couple and can bring fresh starts.",
        "Each point has its own feel when a slow planet arrives. Saturn on the composite Sun is a classic time for a couple to make things official, whether that means moving in, marrying or starting a business together. Saturn on the composite Moon may bring a season of caring for family, sorting out a home or learning to handle feelings with more patience. Jupiter on composite Venus is one of the sweetest contacts in the calendar, often a season of romance, gifts and plain fun.",
        "Transits to the composite Ascendant change the outer shape of the relationship. Under Uranus, friends may notice the two of you seem different: new looks, new habits, a new city. Under Jupiter, you may be more social as a pair and get invited out more often. Under Saturn, you may take on a more serious public role together, such as hosting a family event or becoming known as the steady couple in your circle.",
        "If you want a quick feel for your year, count which composite point shows up most. Three entries for the composite Moon and one for the Sun says the year is more about home and feelings than about big public steps. The reverse says the year is about direction and purpose, with home life in the background.",
      ],
      list: {
        title: "What each composite point covers",
        items: [
          "Composite Sun: shared purpose and direction",
          "Composite Moon: home, comfort and feelings",
          "Composite Venus: romance and shared pleasures",
          "Composite Ascendant: your image as a couple and new starts",
        ],
      },
    },
    {
      id: "couples-year-ahead-personal-transits",
      title: "Personal transits in your Couple's Year Ahead",
      paras: [
        "A relationship is two people as well as one bond. That is why the Couple's Year Ahead also lists Jupiter and Saturn aspects to each person's Sun, Moon and Venus. These personal transits describe what each of you is going through on your own. A partner with Saturn on their Sun may be working hard on a career goal, while the other partner with Jupiter on their Moon may feel happy and expansive at home.",
        "Reading these side by side builds empathy. When one of you has a heavy Saturn season, the other can offer patience and practical help. When one of you has a bright Jupiter season, the other can share in the joy and say yes to plans. The personal entries also explain why the two of you may feel out of step at times, and they show when you will both feel lifted at once.",
        "Here is a common pattern. One partner has Saturn square their Moon in the autumn. They feel tired, a little low and more in need of routine. The other partner has Jupiter trine their Sun in the same weeks and feels full of energy and ideas. Without the calendar, this can look like one person pulling away and the other pushing too hard. With it, both can see it is simply two different seasons. The bright partner can carry more of the social plans, and the tired one can rest without guilt.",
        "Personal Venus entries deserve a close look in a love calendar. Jupiter on your own Venus often makes you feel more open, more affectionate and more willing to spend on pleasure. Saturn on your Venus can make you more serious about what you want from love, and sometimes more cautious. If your partner gets a Saturn Venus season, it is a good time to show steady care in small ways, such as keeping promises and making time.",
        "When both partners get an easy Jupiter entry within a few weeks of each other, mark that window. It is often one of the lightest stretches of the year for the pair. When both get a Saturn entry close together, plan for a more serious, hard working season and make sure you build in some rest and fun on purpose.",
      ],
    },
    {
      id: "couples-year-ahead-uses",
      title: "Practical uses for your Couple's Year Ahead",
      paras: [
        "The simplest use is planning. A Jupiter trine to the composite Sun is a lovely window for a trip, a celebration or a big shared step. A Saturn conjunction to the composite Moon may be a good season to sort out your home, your budget or your routines. You can use the dates to choose when to start something, and when to give a hard talk the time it needs.",
        "The calendar is also a tool for kindness. Knowing that a tense transit is coming lets you prepare. You can plan extra rest, slow down big choices and check in with each other more often. When the date passes, you can look back and notice what the season taught you. Many couples find that naming a hard season makes it feel smaller and easier to share.",
        "Try a short monthly check in. On the first of each month, open the calendar together and read that month's entries out loud. Then each of you says one thing you want from the month and one thing you might need help with. It takes ten minutes and keeps the year from slipping by. If the month has no entries, talk about what you want to enjoy while things are calm.",
        "The calendar pairs well with Best Dates Together. Use the Couple's Year Ahead to see the big seasons, then open Best Dates Together to pick the exact day for a dinner, a trip or a talk within that season. For example, if June holds Jupiter trine your composite Venus, look at Best Dates Together in late May to find the warmest day in June for an anniversary dinner.",
        "Keep a simple log as the year goes by. Write the date, the transit and one line about what actually happened. After a year, most couples see clear links between the seasons and their real life, and they learn which planets they feel most. That makes the next year's calendar far more useful, because you will know how the two of you tend to respond to each kind of season.",
      ],
      list: {
        title: "Ways to use your calendar",
        items: [
          "Pick dates for trips and celebrations",
          "Plan big talks for steady seasons",
          "Prepare for busy months with extra rest",
          "Support each other through personal Saturn seasons",
          "Look back each month and note what changed",
        ],
      },
    },
    {
      id: "couples-year-ahead-mix-ups",
      title: "Common Couple's Year Ahead mix ups",
      paras: [
        "The most common mix up is reading a tense transit as a warning of trouble. Squares and oppositions bring pressure, and pressure often leads to growth. Many couples make their best changes during Saturn squares. Another mix up is expecting every month to be busy. Slow planets move gently, so a month with no entries is common and simply means a calm stretch.",
        "People also mix up the composite entries with the personal ones. A transit to the composite Venus is about the shared love life. A transit to one partner's Venus is about that person's own heart, which then colors the relationship. Finally, the exact date is a peak, and the season around it can start weeks earlier and fade weeks later, especially with the outer planets.",
        "A third mix up is treating the exact date as the only day that counts. If Saturn opposes your composite Sun on a date in October, the theme may already be in the air in September and still be settling in November. Planning a big talk for the exact day is fine, yet the whole season is open for it. With a triple pass, the theme can run from the first date to the last, sometimes close to a year.",
        "Some people also read every entry as something that will happen to them. The calendar shows themes and timing, and the two of you write the story. A Uranus square to the composite Ascendant may mean a surprise move, or it may mean you dye your hair, change your routines and feel like a fresh couple. Both fit the transit.",
        "Last, keep in mind that the calendar shows only the slow planets. Fast planets like Mars and Venus also move through your charts, and they color individual days and weeks. If you want that finer detail, Best Dates Together covers the Moon, Mercury, Venus, Mars and Jupiter for the next 90 days.",
      ],
    },
    {
      id: "couples-year-ahead-birth-times",
      title: "Birth time accuracy in your Couple's Year Ahead",
      paras: [
        "Birth times matter most for the composite Ascendant and the composite Moon. The composite Ascendant comes from the two Midheavens, which turn through the whole zodiac each day, so it needs both birth times to be close. Without them, treat Ascendant entries as unknown. The composite Moon is the midpoint of two fast Moons, so a missing time can shift it by several degrees and move its transit dates.",
        "The composite Sun and Venus are much steadier, and so are each person's own Sun and Venus. Their transit dates stay close even without birth times. Your own Moon can move by up to about 7 degrees without a time, so personal Moon entries may come early or late. If you know the times, enter them. If you only know one, the results still give you a useful year.",
        "To see why a few degrees matter, think about Saturn. It moves about 12 degrees a year on average. If a missing time shifts your composite Moon by 4 degrees, a Saturn contact to that Moon could move by several months, or slip out of the 12 month window entirely. Jupiter, moving faster, would shift by a few weeks. So the Moon entries are the ones to hold most loosely when a time is missing.",
        "When either birth time is missing, a short note above the calendar tells you that the relationship's Ascendant is left out. The rest of the calendar still runs in full. Once you find the times, come back and enter them. The Ascendant entries will appear, and the Moon dates will shift to their true places.",
      ],
    },
    {
      id: "what-to-explore-after-your-couples-year-ahead",
      title: "What to explore after your Couple's Year Ahead",
      paras: [
        "Your Couple's Year Ahead builds on the composite chart, which you can open in full with the Composite Chart Calculator. The Davison Chart Calculator gives a second view of your relationship chart, and the Compatibility page at /compatibility compares your two charts with theme scores. For day by day planning, Best Dates Together scores the next 90 days for romance, talk and more.",
        "The sign pair pages read your two Sun signs in depth, such as Cancer and Capricorn at /compatibility/cancer-and-capricorn. The zodiac sign pages at /zodiac explain each sign in your charts. Every free calculator lives at /tools, including the Transits Calculator for your own chart and the Saturn Return Calculator for the big personal seasons that can shape a couple's life.",
        "A good order is to read the composite chart first, so you know what your composite Sun, Moon, Venus and Ascendant mean before you see the planets touching them. Then come back to this calendar. A Saturn square means more when you already know that your composite Moon is in Cancer in the 4th house and loves a full fridge and a quiet house.",
      ],
      list: {
        title: "Next steps on Astronomads",
        items: [
          "Composite Chart Calculator",
          "Davison Chart Calculator",
          "Best Dates Together for the next 90 days",
          "Compatibility at /compatibility",
          "Sign pair pages such as /compatibility/cancer-and-capricorn",
          "Zodiac sign pages at /zodiac",
          "Every free calculator at /tools",
        ],
      },
    },
  ],
  faq: [
    {
      q: "What does the Couple's Year Ahead show?",
      a: "It shows the next 12 months for two people, month by month. You see the dates when Jupiter, Saturn, Uranus, Neptune and Pluto make exact aspects to your composite Sun, Moon, Venus and Ascendant, plus Jupiter and Saturn aspects to each person's Sun, Moon and Venus. Each entry has a reading.",
    },
    {
      q: "What is a composite chart?",
      a: "A composite chart is a single chart for a relationship. Each composite planet sits at the midpoint of the two matching planets, measured the shorter way around the zodiac. The composite Ascendant comes from the midpoint of the two Midheavens at the average birth latitude. The Couple's Year Ahead tracks transits to this chart.",
    },
    {
      q: "Why does the same aspect appear three times?",
      a: "Slow planets turn retrograde for part of each year, so they can cross the same degree moving forward, then backward, then forward again. Each crossing is an exact date. Read the three dates as one season with three peaks. The first often starts a theme, and the last often settles it.",
    },
    {
      q: "Why are some months empty?",
      a: "Slow planets move gently, so they reach exact aspects only now and then. A month with no entries is common and simply means a calm stretch for the relationship. Use those months to rest, enjoy each other and follow through on plans made during busier months.",
    },
    {
      q: "Are squares and oppositions bad for a couple?",
      a: "They bring pressure, and pressure often leads to growth. A Saturn square to the composite Sun may push you to make a clear choice together, and many couples look back on such seasons with pride. The readings give practical tips for each tense transit, so you can meet it with care.",
    },
    {
      q: "Why only Jupiter and Saturn for the personal transits?",
      a: "Jupiter and Saturn move fast enough to touch personal points several times a year, and slow enough to shape whole seasons. They describe the growth and the effort each person brings to the relationship in the months ahead. The outer planets appear in the composite part of the calendar.",
    },
    {
      q: "Do we need birth times for the Couple's Year Ahead?",
      a: "Birth times matter most for the composite Ascendant, which needs both times, and for the composite and personal Moons. The Sun and Venus entries stay accurate without times. If you know your times, enter them for the fullest calendar, and treat Ascendant entries as unknown without them.",
    },
    {
      q: "Can we use this for friends or business partners?",
      a: "Yes. The composite chart works for any pair, so the calendar suits close friends, siblings and business partners too. The readings speak about a shared bond, and the personal entries describe what each person is living through. For friendship or work themes, try the Friendship and Work Compatibility tools.",
    },
    {
      q: "How far ahead does the Couple's Year Ahead look?",
      a: "It covers the next 12 months from today. You can come back at any time to see the calendar roll forward. For closer planning, Best Dates Together scores each of the next 90 days for two people, with date ideas for the best days and a few days to go easy.",
    },
    {
      q: "Which aspects does the calendar use?",
      a: "It uses the five main aspects: the conjunction at 0 degrees, the sextile at 60, the square at 90, the trine at 120 and the opposition at 180. The sextile, square and trine are each checked on both sides of a point, so a slow planet has eight places around the zodiac where it can form an aspect to each point.",
    },
    {
      q: "How long does a transit season last around the exact date?",
      a: "It depends on the planet. Jupiter usually stays within a degree of the exact spot for a week or two on each side. Saturn stays for a month or more. Uranus, Neptune and Pluto move so slowly that their seasons can run for many months, and a triple pass can stretch one theme across most of the year.",
    },
    {
      q: "Why do my partner and I have different personal entries?",
      a: "Your personal entries come from your own Sun, Moon and Venus, which sit in different places from your partner's. So Jupiter and Saturn reach your points on different dates. Reading the two lists together shows when one of you is in a heavy season and the other in a light one, and when you are both in the same kind of season at once.",
    },
    {
      q: "Can I see the transits for years further out?",
      a: "The calendar always shows the 12 months starting today, so it moves forward as time passes. For one person, the Transits Calculator reads the sky against a single birth chart, and the Saturn Return Calculator finds Saturn return dates years ahead. Coming back to this tool each season keeps your couple's calendar current.",
    },
  ],
};
