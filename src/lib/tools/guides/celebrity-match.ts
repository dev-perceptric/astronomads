import type { ToolGuide } from '../types';

export const GUIDE: ToolGuide = {
  slug: "celebrity-match",
  title: "Celebrity Match: Which Famous Person Is Your Best Match?",
  description: "Compare your birth chart with nearly 4,000 famous people. See your top celebrity matches, filter by field, and meet chart twins who share your Sun and Moon.",
  h1: "Your celebrity match",
  lead: "Compare your chart with nearly 4,000 famous people born since 1700 and see whose planets meet yours most warmly. Filter by field and meet your chart twins.",
  sections: [
    {
      id: "what-is-the-celebrity-match",
      title: "What the celebrity match does",
      paras: [
        "The celebrity match compares your birth chart with the charts of 3,936 famous people and shows the ones whose planets meet yours most warmly. It uses the same love compatibility engine as our Compatibility page, so each match rests on real contacts between two charts. You might find that your Venus sits right on a famous singer's Sun, or that your Moon and a great inventor's Moon share a sign.",
        "Think of it as a playful way into synastry, the art of comparing two charts. Famous people are a fun mirror because you already know a little about them. When your chart lines up with someone you admire, the contacts between you give you a story to explore. You may also spot names you have never heard of, and those can be the best surprises of all.",
        "The page gives you three things. At the top is your best match overall, named in the headline. Below that is a list of your top 12 matches, which you can narrow to one field of fame. At the bottom is a list of your chart twins, famous people who share both your Sun sign and your Moon sign. Each name links to that person's encyclopedia page, so you can read their story in one tap.",
        "The celebrity match is made for fun and curiosity. It makes no claim that you would get along with any of these people in real life. Each famous chart uses noon Universal Time on the birth day, since most birth times are unknown, and the houses are left out. The sections below explain exactly what that means for your results, so you can enjoy them with clear eyes.",
      ],
    },
    {
      id: "how-we-calculate-your-celebrity-match",
      title: "How we calculate your celebrity match",
      paras: [
        "First we build your chart from your birth date, time and city. We turn your local time into Universal Time using your city's own time zone history, then compute true planet positions with the astronomy-engine library, the same engine behind our free birth chart. Each famous chart was built ahead of time with the same engine, for noon Universal Time on their birth day, from the Sun out to Pluto.",
        "Then we run the love compatibility engine between your chart and each famous chart, using planets only. The engine looks at every pair of planets across the two charts, ten of yours against ten of theirs, which makes 100 pairs for each famous person. It finds conjunctions, sextiles, squares, trines and oppositions. The orbs are a little tighter than in a single chart: 6 degrees for a conjunction, 3 for a sextile, 4.5 for a square or trine and 5.25 for an opposition.",
        "Each contact gets a weight. The Sun counts most, then the Moon, then Venus, with Mercury, Mars and the outer planets after them and Pluto the lightest. A contact between two heavy points counts more, and a close contact counts more than a loose one. The engine adds the contacts into five themes, attraction, emotional bond, communication, commitment and growth, each on a scale from 8 to 97 with 50 as neutral. The number you see beside each match is the average of those five.",
        "Here is a worked example. Say your Venus sits 1 degree from a famous person's Sun. That contact links two heavy points and sits close to exact, so it carries a weight of about 1.4. Now say your Neptune sits exactly on their Pluto. Both are light, slow points, so even an exact contact carries a weight of only about 0.6. One close Venus to Sun link counts for more than twice as much as that exact generational link.",
        "Finally we sort every famous person and show the top of the list. The order leans mostly on the match score, at three quarters of the weight, with fame from the Pantheon list as the last quarter, so the people at the top are often names you know. A filter lets you narrow the list to one field, such as Music or Science. Separately, we look for your chart twins. All of this runs in your browser in a moment, so you can try a friend's birth details right after your own.",
      ],
      list: {
        title: "Steps behind your celebrity match",
        items: [
          "Your full chart from your birth date, time and city",
          "A noon chart for each of 3,936 famous people",
          "Every planet contact between your chart and theirs, 100 pairs each",
          "Five theme scores from the love compatibility engine, averaged into one number",
          "A ranking that leans on the score, with a lighter weight for fame",
          "Your top 12 matches, with a filter by field",
          "Your chart twins with the same Sun and Moon signs",
        ],
      },
    },
    {
      id: "celebrity-match-noon-charts",
      title: "Why celebrity match charts use noon",
      paras: [
        "Most famous people have no published birth time, and the times that do exist often come from sources we have no license to use. So every famous chart in the celebrity match is cast for noon Universal Time on the birth day. Noon sits in the middle of the day, which keeps the error small when the real time is unknown. For slow planets this works very well.",
        "The Moon is the planet most affected. It moves about 13 degrees a day, or a little over half a degree an hour. For someone born near Greenwich, the noon Moon is within about 7 degrees of the truth. For someone born far to the east or west, local midnight can sit many hours from noon Universal Time, so the Moon can be off by more than 10 degrees in the extreme case. Sometimes that moves the Moon into the next sign.",
        "The Sun moves only about a degree a day, so it stays within about a degree, though a person born on the day the Sun changed signs may show either sign. Mercury can move up to about 2 degrees a day, Venus a little over 1 and Mars under 1. Jupiter, Saturn, Uranus, Neptune and Pluto barely move in a day at all, so their places in a noon chart are as good as exact.",
        "Without a birth time there are also no houses and no Ascendant, so we leave them out. Your matches rest on planets alone. That makes every result a sketch, honest about what it knows. If a famous Moon contact matters to you, keep in mind that it could be a few degrees off, and treat the Sun to Pluto contacts as the firmer part of the match.",
      ],
      list: {
        title: "What noon charts mean for your results",
        items: [
          "The famous Sun is within about a degree",
          "The famous Moon can be off by several degrees, more for births far from Greenwich",
          "A famous Moon near a sign edge may sit in the next sign",
          "Houses and the Ascendant are left out",
          "Jupiter to Pluto are as good as exact",
        ],
      },
    },
    {
      id: "how-to-read-your-celebrity-match",
      title: "How to read your celebrity match results",
      paras: [
        "Your results start with your top matches, the famous people whose planets meet yours most warmly. Each line shows the match score, the rank, the person's name and occupation, their birth date and their Sun sign. Under that you see the two strongest contacts between your charts, each with a short reading and a link to the full page for that contact.",
        "Read the contacts first. A match built on your Moon and their Venus feels different from one built on your Mars and their Sun, even if the two sit side by side in the list. A line might read: Your Moon trine their Venus, followed by a reading on how easy affection flows between those two points. Tap Read the meaning to open the full synastry page for that aspect.",
        "Notice that the rank and the score can disagree a little. Since fame carries a quarter of the ranking, a match scoring 74 for someone very well known can sit above a match scoring 80 for someone less known. If you care only about the strongest chart link, scan the score numbers down the list and look for the highest one.",
        "Use the field filter to see your best match in each area of fame. Your top actor and your top scientist may tell you very different things about yourself. Then scroll to your chart twins. These famous people share your Sun and Moon signs, so they share the same basic mix of purpose and feeling. They can feel like long lost cousins in the sky.",
        "When a match surprises you, ask what the two of you have in common. Look up their story and notice the parts that echo your own life. The contacts between your charts point to the themes, while their life shows one way those themes can play out. That is where the celebrity match becomes more than a list and turns into a good conversation.",
      ],
    },
    {
      id: "celebrity-match-by-field",
      title: "Celebrity match by field of fame",
      paras: [
        "Every famous person in the celebrity match belongs to one field, and you can filter your results by any of them. The fields follow the work each person is best known for. Filtering is a fun way to see a side of your chart. Someone with a strong match in Science may enjoy careful thinking, while a strong match in Music may hint at a love of rhythm and feeling. These are playful hints and nothing more.",
        "The fields differ a lot in size. Film and TV is the largest, with 1,285 people. Sports has 742, Science 540, Music 514 and Writers 472. Builders has 184, Art and fashion 146 and Activists 53. A big field gives the engine more charts to try, so your best match there often scores higher than your best match in a small field. A strong score in Activists, with only 53 charts, is a real find.",
        "To keep the celebrity match light and kind, some groups are left out on purpose. Politicians, soldiers, royalty and religious figures are skipped, and so is anyone filed under crime or extremism. The idea is that every match should be someone you can enjoy reading about. The eight fields that remain still cover a wide range of human talent from the 1700s to today.",
        "Try this with friends. Each of you picks a field, say Sports, and runs your own chart. Then compare your top athlete. One friend might get a long distance runner, another a goalkeeper, a third a tennis player. The contacts behind each match can start a fun talk about how each of you handles drive, nerves and a long season.",
      ],
      list: {
        title: "The fields in the celebrity match",
        items: [
          "Film and TV, 1,285 people: actors, directors and screen makers",
          "Sports, 742 people: athletes from many games",
          "Science, 540 people: researchers and discoverers",
          "Music, 514 people: singers, composers and players",
          "Writers, 472 people: novelists, poets and thinkers on the page",
          "Builders, 184 people: inventors, engineers, business people, architects, explorers, astronauts and chefs",
          "Art and fashion, 146 people: painters, designers and makers",
          "Activists, 53 people: people who worked for causes and rights",
        ],
      },
    },
    {
      id: "celebrity-match-chart-twins",
      title: "Chart twins in the celebrity match",
      paras: [
        "A chart twin is a famous person who shares both your Sun sign and your Moon sign. The Sun shows your core purpose and the Moon shows your emotional needs, so sharing both means sharing the same basic recipe. You and a chart twin may still look very different on the outside, since the rest of the chart adds its own flavor, yet the base notes match.",
        "Since famous Moons come from noon charts, we take care with twins. A famous person makes the twin list only when their Moon stayed in one sign for their whole birthday in every time zone on Earth. That way, a chart twin truly shares your Moon sign whatever hour they were born. The cost is that many people drop out, since the Moon changes sign every two and a half days. Only a few hundred of the 3,936 pass the test.",
        "There are 144 Sun and Moon pairs, so the twins spread thin. Some pairs have a dozen famous twins, and some have none. The list shows up to 12, with the best known first. If you see the note that no one shares your pair, take it as a sign of a rare mix rather than a gap in your chart.",
        "Read a twin's story as a mirror. Say you have a Taurus Sun and a Scorpio Moon, and your twin is a painter from the 1800s. Notice how that person used steady patience, the Taurus side, alongside deep private feeling, the Scorpio side, in their work. Their path might suggest one of your own, or simply show you that your mix has worked well for others.",
      ],
    },
    {
      id: "celebrity-match-uses",
      title: "Fun and practical uses for the celebrity match",
      paras: [
        "The simplest use is pure fun. Share your top match with friends and compare lists. A group can learn a lot of astrology this way, since each person brings a different chart and a different set of famous names. You may also find a role model. A writer or inventor who matches you strongly can be a good person to read about when you feel stuck.",
        "The celebrity match is also a gentle way to learn synastry. Open the contacts for a top match and read what each one means. Then open the Synastry Chart with a real partner or friend and look for the same kinds of links. Practice with famous charts builds your eye, so the real comparisons that matter to you feel easier to read.",
        "Here is a simple study plan. Run your chart and write down the two contacts shown for each of your top five matches. That gives you ten contacts. Count which of your planets show up most. If your Venus appears in six of the ten, Venus is a strong point of contact for you, and it is worth reading about your Venus sign and house in your birth chart.",
        "It can also make a nice gift. Run the chart of a friend or family member, find their top match in a field they love, and share the result with a note. A friend who plays guitar may enjoy learning that their Sun sits on the Moon of a famous composer. It is a small, playful way to show you thought of them.",
      ],
      list: {
        title: "Ways to enjoy your celebrity match",
        items: [
          "Compare top matches with friends",
          "Find your best match in each field",
          "Read the life story of a chart twin",
          "Use famous contacts to learn synastry",
          "Count which of your planets show up most",
          "Try the birth details of a partner or friend",
        ],
      },
    },
    {
      id: "celebrity-match-mix-ups",
      title: "Common celebrity match mix ups",
      paras: [
        "The biggest mix up is reading a top match as a promise. The celebrity match compares charts for fun and learning, and it says nothing about how you would get along with that person in real life. Another mix up is expecting houses or rising signs. Famous charts use noon, so the houses and Ascendant are left out and the match rests on planets alone.",
        "People also forget the effect of age. Uranus, Neptune and Pluto move very slowly, so famous people born close to your own year share many of your slow planet contacts. Saturn takes about 29 years to go around the zodiac, and Jupiter about 12, so people born near your year, or 12 or 29 years apart, may share those placements too. Those links belong to a whole generation. Read the personal planet contacts for the more personal story.",
        "Another mix up is reading the rank as the score. The list order mixes the match score with fame, so the number one name may have a slightly lower score than someone further down. Both lists are useful. The rank brings familiar faces to the top, and the score shows the pure chart link.",
        "A last mix up is assuming every famous Moon is exact. Noon charts can move the Moon by several degrees, so a Moon contact in your results may be a little off. The list stays useful, since most of each match comes from planets that move slowly enough to be close at noon. If a Moon link feels central to a match, hold that one link a little more loosely than the rest of the list.",
      ],
    },
    {
      id: "celebrity-match-birth-time",
      title: "Your birth time and the celebrity match",
      paras: [
        "Your own birth time helps the celebrity match in one main way: it sets your Moon exactly. The Moon moves about 13 degrees a day, so a missing time can move your Moon by up to about 7 degrees. That can change which Moon contacts appear and, near a sign edge, even your Moon sign, which changes your chart twins. A birth certificate or hospital record is the best source.",
        "Here is how much that can change. Say your true Moon sits at 3 degrees Gemini, but with no time the chart puts it at 28 degrees Taurus. Your chart twins would switch from Gemini Moon people to Taurus Moon people, a very different list. Your top matches might shift a few places too, since Moon contacts carry a lot of weight.",
        "Your Sun, Mercury, Venus and Mars move slowly enough that a missing time makes little difference to them. Since the match uses planets only, your houses and Ascendant play no part in the scoring. If you have no time at all, the chart uses noon on your birthday in your own city. Read the results with the same kind eye you use for the famous charts. You are on an even footing with them then.",
      ],
    },
    {
      id: "what-to-explore-after-your-celebrity-match",
      title: "What to explore after your celebrity match",
      paras: [
        "The celebrity match is a starting point. The Compatibility page at /compatibility compares your chart with a real partner, friend or family member, with five theme scores and every contact explained. The Synastry Chart draws both charts as a double wheel with house overlays, which the celebrity match leaves out. Both tools give a fuller answer when you know both birth times.",
        "The sign pair pages read two Sun signs in depth, such as Leo and Aquarius at /compatibility/leo-and-aquarius, which is a nice way to compare your sign with a top match's sign. The zodiac sign pages at /zodiac explain your Sun and Moon signs in detail, and each one lists more famous people born under that Sun. Every free calculator lives at /tools.",
        "Our famous people come from the Pantheon 2025 list, shared under the CC BY-SA 4.0 license. We calculated every famous chart ourselves from the birth date in that list, at noon Universal Time, with the same astronomy engine that draws your own chart.",
      ],
      list: {
        title: "Next steps on Astronomads",
        items: [
          "Compatibility for two full charts at /compatibility",
          "Synastry Chart with house overlays",
          "Synastry aspect pages from the Read the meaning links",
          "Sign pair pages such as /compatibility/leo-and-aquarius",
          "Zodiac sign pages at /zodiac",
          "Every free calculator at /tools",
        ],
      },
    },
  ],
  faq: [
    {
      q: "How does the celebrity match work?",
      a: "We build your chart and compare it with a noon chart for each of 3,936 famous people, using our love compatibility engine on planets only. Every contact between your planets and theirs adds to five theme scores, which average into one match score. You see your top 12 matches, a filter by field, and your chart twins who share your Sun and Moon signs.",
    },
    {
      q: "What does the number beside each match mean?",
      a: "It is the match score, the average of five love themes: attraction, emotional bond, communication, commitment and growth. Each theme runs from 8 to 97, with 50 as neutral. A score in the 70s or above means many warm contacts between your planets and theirs.",
    },
    {
      q: "Why is a lower score ranked above a higher one?",
      a: "The ranking uses the match score for three quarters of its weight and fame for the last quarter. That brings well known names toward the top. A very famous person with a score of 74 can rank above a less known person with a score of 80. Scan the numbers if you want the strongest chart link alone.",
    },
    {
      q: "Where do the famous people come from?",
      a: "They come from the Pantheon 2025 list, a public dataset of famous people shared under the CC BY-SA 4.0 license. We use people born in 1700 or later with a full birth date. Politicians, soldiers, royalty, religious figures and anyone filed under crime or extremism are left out on purpose, so matches stay fun.",
    },
    {
      q: "Why do the famous charts use noon?",
      a: "Most famous people have no published birth time. Noon Universal Time sits in the middle of the day, which keeps the error small. The Sun and slower planets stay close to their true places. The Moon can be off by several degrees, and houses and the Ascendant are left out.",
    },
    {
      q: "What is a chart twin?",
      a: "A chart twin is a famous person who shares both your Sun sign and your Moon sign. You share the same basic mix of purpose and feeling, even if the rest of your charts differ. We list only people whose Moon stayed in one sign all through their birthday in every time zone, so their Moon sign is certain.",
    },
    {
      q: "Why do I have no chart twins, or only a few?",
      a: "There are 144 Sun and Moon pairs, and only a few hundred famous people have a Moon sign that is certain from the date alone. That spreads the twins thin. Some pairs get a dozen names and some get none. An empty list simply means your pair is rare in our data.",
    },
    {
      q: "Does a high celebrity match mean we would get along?",
      a: "The celebrity match is for fun and learning. It shows how your planets meet theirs, and it makes no claim about real life. A strong match points to themes you share, which can make their story fun to read. For a real relationship, use the Compatibility page with full birth details for both people.",
    },
    {
      q: "Why are so many of my matches close to my age?",
      a: "Uranus, Neptune and Pluto move very slowly, so people born within a few years of you share many slow planet contacts with you. Those contacts belong to a whole generation and can lift the match for people near your age. Read the Sun, Moon, Venus and Mars contacts for the more personal story.",
    },
    {
      q: "Which fields can I filter by?",
      a: "You can filter by Film and TV, Music, Sports, Writers, Science, Builders, Art and fashion, and Activists. Builders covers inventors, engineers, business people, architects, explorers, astronauts and chefs. Each famous person belongs to the field they are best known for, and your top match in each field can tell a different story.",
    },
    {
      q: "Do I need my birth time for the celebrity match?",
      a: "It helps. Your birth time sets your Moon exactly, which shapes your Moon contacts and your chart twins. Your other planets move slowly enough that a missing time changes little. The match uses planets only, so your houses and Ascendant play no part in the scoring either way.",
    },
    {
      q: "Why is a famous person I expected missing?",
      a: "The list covers people born in 1700 or later with a full birth date in the Pantheon 2025 data. Some famous names have no full date, and some fall in groups we leave out on purpose, such as politicians and royalty. The rest of the list still offers thousands of matches across eight fields.",
    },
  ],
};
