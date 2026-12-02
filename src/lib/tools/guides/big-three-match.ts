import type { ToolGuide } from '../types';

export const GUIDE: ToolGuide = {
  slug: "big-three-match",
  title: "Big Three Compatibility: Compare Sun, Moon and Rising Signs",
  description: "Compare your Sun, Moon and rising signs with someone else's. See all nine pairings by sign distance, a reading for each, and how many flow with ease.",
  h1: "Big three compatibility",
  lead: "Put your Sun, Moon and rising signs next to someone else's and see how all nine pairings meet. It is a quick, clear first look at how two people fit together.",
  sections: [
    {
      id: "what-is-big-three-compatibility",
      title: "What big three compatibility means",
      paras: [
        "Your big three are your Sun, Moon and rising signs. The Sun shows your core self and what drives you. The Moon shows your feelings and what you need to feel safe. The rising sign, also called the Ascendant, shows your first impression and the way you meet the world. Big three compatibility puts your three signs next to the three signs of another person and looks at how each one meets each of theirs.",
        "Most quick compatibility checks look only at Sun signs. That gives a useful first hint, yet two people are much more than their birthdays. Two Sun signs that seem far apart can be joined by a warm Moon link, and two matching Sun signs can still feel different at home when their Moons sit in distant signs. Looking at all three signs at once gives a fuller and fairer picture in a few seconds, for couples, friends, siblings or coworkers alike.",
        "Think of it as nine short conversations instead of one. Your Sun talks to their Sun, their Moon and their rising sign. Your Moon does the same, and so does your rising sign. Some of those talks will be easy, some will be lively, and some will need a little patience. The mix of all nine tells you far more than any single sign pair could.",
        "The tool is quick by design. It reads whole signs and uses no exact degrees, so you can try it with a new crush, an old friend or a coworker in under a minute. When something in the nine pairings catches your eye, the full compatibility report is one tap away and measures every planet by degree.",
      ],
    },
    {
      id: "how-we-calculate-big-three-compatibility",
      title: "How we calculate big three compatibility",
      paras: [
        "You enter a birth date, a birth time and a birth city for each person. We turn each local time into Universal Time using the city's own time zone history, so daylight saving and old clock rules are handled for you. Then we find the true positions of the Sun and Moon with the astronomy-engine library and work out each rising sign from the time and place of birth. These are the same steps behind our full birth chart.",
        "Next, the calculator builds all nine pairings. Your Sun meets their Sun, Moon and rising sign, and your Moon and rising sign do the same. For each pairing we count how many signs apart the two are around the zodiac wheel, from zero to six, and give that distance its name. Each distance comes with a short reading written for that kind of pairing, so a Moon to Moon square reads differently from a Sun to rising square.",
        "There are six kinds of pairing: Sun with Sun, Moon with Moon, rising with rising, Sun with Moon, Sun with rising, and Moon with rising. Each kind has seven readings, one for each sign distance. That makes 42 readings in all, each written in our own words for that exact meeting of points and distance.",
        "Last, the calculator sorts every pairing into one of three groups and puts the counts in the headline. Easy pairings are sextiles and trines. Lively pairings are squares and opposites. Mixed pairings are same sign, neighbors and quincunx. A headline might read 2 easy, 4 lively, 3 mixed. A link takes you on to the full compatibility report, which compares every planet in both charts by exact degree. Think of big three compatibility as the front door of your shared chart and the full report as the rest of the house.",
      ],
      list: {
        title: "What your big three compatibility result shows",
        items: [
          "A headline with the count of easy, lively and mixed pairings",
          "A grid of all nine pairings, your signs down the side and theirs across the top",
          "The sign distance for each pairing, from same sign to opposites",
          "A short reading for every pairing",
          "A link to the full two chart compatibility report",
          "A link to the sign pair page for your two Sun signs",
        ],
      },
    },
    {
      id: "how-to-read-big-three-compatibility",
      title: "How to read your big three compatibility result",
      paras: [
        "Start with the headline. A high count of easy pairings suggests a bond that flows on its own. A high count of lively pairings suggests a bond with plenty of spark that grows through honest talks. A high count of mixed pairings suggests two people who are a little different in many small ways and learn a lot from each other. No count is good or bad. Each one simply sets the tone.",
        "Then look at the grid. Your three signs run down the left side, and the other person's three signs run across the top. Each square of the grid names the distance between the two signs. Scan the Moon row and the Moon column first, since those cells touch daily comfort. Then scan the Sun row and column for goals, and the rising row and column for style.",
        "Here is a worked example. Say you are a Leo Sun, Pisces Moon and Gemini rising. Your partner is a Sagittarius Sun, Cancer Moon and Virgo rising. Your Suns are four signs apart, a trine. Your Moons are also four signs apart, another trine. Your Pisces Moon and their Sagittarius Sun are three apart, a square. Your Pisces Moon and their Virgo rising are opposites. Your Gemini rising and their Sagittarius Sun are opposites too, and your two rising signs form a square.",
        "The other three cells are neighbors: your Leo Sun with their Cancer Moon, your Leo Sun with their Virgo rising, and your Gemini rising with their Cancer Moon. The headline reads 2 easy, 4 lively, 3 mixed. What does that say? Your core goals and your home comforts line up well, through the two trines. The lively pairings sit mostly in style and first impressions, which means the two of you may clash over pace and plans while feeling deeply at ease at home.",
        "Give each reading a real test. Think of a recent day together and ask which pairing showed up. A Sun square might explain a friendly argument about weekend plans, while a Moon trine might explain why an evening on the couch feels so easy. The goal is understanding. No single pairing decides a relationship, and every pairing has a useful side once you know how it works.",
      ],
    },
    {
      id: "big-three-compatibility-sign-distances",
      title: "Sign distances in big three compatibility",
      paras: [
        "Every pairing in big three compatibility is labeled by sign distance. Picture the twelve signs as the face of a clock. Count the steps from one sign to the other the short way around, and you get a number from zero to six. Each number has its own flavor, drawn from the classic aspects of astrology. Zero steps means the same sign, and six steps means the sign directly across the wheel.",
        "Here is how to count it yourself. The signs in order are Aries, Taurus, Gemini, Cancer, Leo, Virgo, Libra, Scorpio, Sagittarius, Capricorn, Aquarius and Pisces. From Taurus to Virgo is four steps forward, so that is a trine. From Taurus to Aquarius is nine steps forward, or three steps back the short way, so that is a square. Always take the shorter way around the wheel.",
        "Distance tells you about rhythm. Signs four steps apart share an element, so they speak the same basic language. Signs two steps apart sit in friendly elements, such as fire with air or earth with water. Signs three steps apart share a mode, so both of you want to lead, both want to hold steady, or both want to adapt. That shared mode brings drive and friction together. Signs five steps apart have little in common, so they need a bit of translation.",
        "Each distance has a gift and a growth point of its own. An easy trine can grow sleepy if you two never stretch, and a lively square can become one of your strongest teams once you learn each other's pace. Read the distance as a hint about how the energy moves between you, then let the reading for that pairing fill in the details.",
      ],
      list: {
        title: "The seven sign distances",
        items: [
          "Same sign, zero steps, mixed: a mirror. You understand each other fast and may share the same blind spots.",
          "Neighbors, one step, mixed: different styles side by side. Each of you has what the other is still learning.",
          "Sextile, two steps, easy: friendly and easy to talk to. Good teamwork with a little effort.",
          "Square, three steps, lively: friction and drive. You push each other to grow.",
          "Trine, four steps, easy: the same element. Natural ease and shared values.",
          "Quincunx, five steps, mixed: very different and a little puzzling. Small adjustments keep it smooth.",
          "Opposites, six steps, lively: the pull of opposites. Together you find balance.",
        ],
      },
    },
    {
      id: "nine-pairings-in-big-three-compatibility",
      title: "The nine pairings in big three compatibility",
      paras: [
        "Each pairing in big three compatibility tells a different part of your story. Moon pairings speak to the heart, while Sun and rising pairings speak more to goals and outer style. The pairings also run in two directions. Your Sun with their Moon is a separate cell from your Moon with their Sun, and the two often sit at different distances. Read them side by side. Together they show how care flows from each of you to the other.",
        "Sun to Moon pairings are among the warmest links in astrology. When one person's Sun sits in the same sign as the other's Moon, or the two sit in friendly signs, the Moon person often feels seen and the Sun person often feels welcome. Moon to Moon shows how well your moods and comfort habits match. Rising to rising shows how you come across as a pair to the people around you.",
        "Here is a small example of the two directions. Say your Sun is in Cancer and their Moon is in Cancer too. That is a same sign pairing, and it often means your presence feels like home to them. Now say your Moon is in Aries and their Sun is in Libra. That pairing is opposites. Their charm and fairness may pull you in, yet their slow way of choosing may test your quick feelings. One bond, two very different currents.",
        "Pairings that involve the rising sign tend to show up early. They shape how you felt when you first met, and how easy it is to share a car on a long drive or a busy kitchen on a holiday. Over time the Sun and Moon pairings carry more weight, since they describe what each of you truly wants and needs. A lively rising pairing with warm Moon links often feels like a slow start that grows into a deep bond.",
      ],
      list: {
        title: "What each of the nine pairings describes",
        items: [
          "Your Sun and their Sun: shared goals and how you each shine",
          "Your Sun and their Moon: how your presence makes them feel",
          "Your Sun and their rising: how you respond to their style",
          "Your Moon and their Sun: how their presence makes you feel",
          "Your Moon and their Moon: daily comfort, moods and home life",
          "Your Moon and their rising: how safe their manner feels to you",
          "Your rising and their Sun: how your style meets their goals",
          "Your rising and their Moon: how gentle your manner feels to them",
          "Your rising and their rising: your rhythm as a pair in public",
        ],
      },
    },
    {
      id: "big-three-compatibility-by-element",
      title: "Big three compatibility by element",
      paras: [
        "Elements give big three compatibility its color. The fire signs are Aries, Leo and Sagittarius. The earth signs are Taurus, Virgo and Capricorn. The air signs are Gemini, Libra and Aquarius, and the water signs are Cancer, Scorpio and Pisces. When you count the elements across both big threes, you often sense the mood of the bond before you read a single pairing.",
        "Try a quick count. Write down all six signs, three for you and three for them, and mark each one fire, earth, air or water. Say you get three water, two earth and one fire. That pair leans toward feeling and comfort, with a single spark of fire to get things moving. A pair with four air signs and two fire signs leans toward talk, plans and fun, and may need to remind itself to slow down and rest.",
        "Fire and air feed each other. Fire brings warmth and courage, and air brings ideas that keep the flame alive. Earth and water also support each other. Earth gives water a shape and a home, and water brings softness to earth. These friendly mixes appear as sextiles and opposites on the wheel, which is why many pairs rich in fire and air, or in earth and water, feel lively and comfortable at the same time.",
        "Other mixes, such as fire with earth or air with water, sit one, three or five signs apart. These pairs move at different speeds. Fire wants to go now, while earth wants a plan first. Air wants to talk it through, while water wants to feel it through. With patience, these mixes often grow into the most well rounded teams, since each person brings what the other is missing.",
      ],
      list: {
        title: "Element mixes in big three compatibility",
        items: [
          "Fire with fire: big energy and shared courage",
          "Earth with earth: steady plans and shared comfort",
          "Air with air: endless talk and shared ideas",
          "Water with water: deep feeling and shared care",
          "Fire with air: ideas that turn into action",
          "Earth with water: care that turns into a safe home",
          "Fire with earth or water: fast meets careful, and both learn",
          "Air with earth or water: thinking meets doing or feeling, and both grow",
        ],
      },
    },
    {
      id: "using-big-three-compatibility",
      title: "Using big three compatibility in daily life",
      paras: [
        "Big three compatibility is most helpful when you turn it into small, kind habits. If your Moons sit in a square, you may comfort people in different ways. One of you may want to talk right away while the other wants some space first. Naming that pattern turns a confusing moment into a simple choice. Ask what helps, then give it.",
        "Sun pairings help with plans and goals. Two Suns in the same mode may both want to steer, so taking turns keeps things fair. Two Suns in the same element may share dreams so closely that you skip the details, so it helps when one of you keeps the list. Rising pairings help with social life, such as how long you stay at a party and who chats with the host.",
        "Here is a real life case. Say your rising sign is Aries and theirs is Cancer, a square. You walk into a party and head straight for the snack table and a group you barely know. They stay near the door, scanning for one familiar face. Neither way is wrong. A simple plan helps: you stay together for the first twenty minutes, then each of you does the party your own way and meets up before leaving.",
        "You can also use the tool to understand people you already love. Run it with a sibling, a parent or an old friend and see which pairings match your shared history. Many people find that a lively pairing explains an old argument, while an easy pairing explains why some friends feel like home from the very first visit, long before either of you knew why.",
        "At work, the tool can help a new team settle in. Two coworkers with Suns in a trine may agree on what matters and get going fast. Two coworkers with rising signs in a quincunx may need a little time to understand each other's style. A short chat about how each of you likes to work can save weeks of small mix ups.",
      ],
      list: {
        title: "Ways to use your big three compatibility",
        items: [
          "Compare Moon signs before a trip or a move",
          "Ask each other what helps on a hard day",
          "Take turns leading when your Suns share a mode",
          "Plan social time around your rising signs",
          "Talk about one lively pairing each week",
          "Celebrate the pairings that feel easy",
        ],
      },
    },
    {
      id: "big-three-compatibility-mix-ups",
      title: "Big three compatibility mix ups",
      paras: [
        "The most common mix up is treating one pairing as the whole answer. A square between two Suns is a single thread in a wide weave. Many happy couples and lifelong friends have lively Sun pairings and warm Moon links, or the other way around. Read all nine pairings first, then look at the counts, and only then decide what stands out for the two of you.",
        "Another mix up is reading a sign distance as an exact aspect. Big three compatibility looks at whole signs. Two Suns in signs four apart count as a trine here, even when one Sun sits early in its sign and the other sits late. The full compatibility report measures exact degrees between every planet, so it can show tight links the sign view leaves out, and some whole sign pairings may fall outside its orbs.",
        "Here is an extreme case. Say one Sun sits at 29 degrees Aries and the other at 0 degrees Leo. By sign, Aries and Leo are four apart, so this tool calls it a trine. By degree, the two Suns are 91 degrees apart, which is almost an exact square. The full report will list it as a square. Both views are honest. The sign view speaks to shared element, and the degree view speaks to the exact angle between the planets.",
        "People also mix up the rising sign with the Sun sign, or forget which sign belongs to whom. The tool labels every row, column and reading with the name of the person it belongs to. Last, remember that order matters. Your Moon with their Sun describes how they make you feel, which can differ from how you make them feel. Reading both directions keeps the picture fair to each of you.",
      ],
    },
    {
      id: "big-three-compatibility-birth-time",
      title: "Birth time accuracy in big three compatibility",
      paras: [
        "The rising sign depends on the exact time and place of birth. It changes about every two hours on average, faster for some signs and slower for others, and the speed also shifts with latitude. A birth time that is off by twenty minutes can move the rising sign when it sits near the edge of a sign. That is why big three compatibility asks for a time and a city for each person.",
        "When a birth time is missing, that person's rising sign is left out, and the tool shows only the pairings it can trust. With one time missing you see six pairings: your three signs with their Sun and Moon, or the other way around. With both times missing you see the four Sun and Moon pairings. The headline counts only the pairings shown, so a result with four pairings might read 2 easy, 1 lively, 1 mixed.",
        "The Sun sign is safe on almost every day, since the Sun changes sign only about once a month. The Moon is the other point to watch. It moves about 13 degrees a day, so on some birth days it changes sign. Without a time, the chart is set for noon, and the Moon could sit in the sign before or after on those days. If that might be you, the Moon Sign Calculator shows both options along with the time of the change.",
        "A quick check helps when a time is shaky. Run the tool once with the time you have, then again with a time an hour earlier and an hour later. If the rising sign stays the same, you can trust it. If it changes, read both sets of rising pairings and see which one matches the way the two of you first got along.",
      ],
      list: {
        title: "Tips for an unsure birth time",
        items: [
          "Check the birth certificate or long form record",
          "Ask a parent or relative about the hour",
          "Try times an hour earlier and later to see if the rising sign holds",
          "Read the neighboring rising sign too when the time is close",
        ],
      },
    },
    {
      id: "what-to-explore-after-big-three-compatibility",
      title: "What to explore after big three compatibility",
      paras: [
        "Big three compatibility is a strong first look, and the rest of your two charts has much more to say. The full Compatibility page compares every planet in both charts and scores five themes: attraction, emotional bond, communication, commitment and growth. Venus and Mars add attraction and drive, which the big three leave out, and Mercury shows how you two talk and solve problems.",
        "If you want to know your own big three better first, the Big Three Calculator explains each of your signs in depth. The zodiac sign pages cover every Sun sign, and the sign pair pages, such as Aries and Leo compatibility or Cancer and Capricorn compatibility, read two Sun signs together at length. The result page links straight to the pair page for your two Suns. For friends and coworkers, the Friendship and Work Compatibility tools use the same chart engine with themes that fit those bonds.",
        "A good path is this. Start here for the quick sign view. Then read the sign pair page for your two Suns. Then open the full Compatibility page for exact degrees and the five theme scores. When you are ready for the chart of the bond itself, try the Composite Chart Calculator, which blends both charts into one.",
      ],
      list: {
        title: "Next steps on Astronomads",
        items: [
          "Full compatibility for two charts",
          "Big Three Calculator",
          "Sign pair compatibility pages",
          "Friendship Compatibility",
          "Work Compatibility",
          "Composite Chart Calculator",
          "Zodiac sign pages",
          "All free tools",
        ],
      },
    },
  ],
  faq: [
    {
      q: "What is big three compatibility?",
      a: "Big three compatibility compares the Sun, Moon and rising signs of two people. It looks at all nine pairings between their signs and labels each one by sign distance, from same sign to opposites. The result shows where you two flow with ease, where you bring each other some lively friction, and where you simply do things differently.",
    },
    {
      q: "What do easy, lively and mixed mean?",
      a: "Easy pairings are sextiles and trines, where the signs share an element or sit in friendly elements. Lively pairings are squares and opposites, which bring friction, spark and growth. Mixed pairings are same sign, neighbors and quincunx, which each carry a blend of comfort and challenge. A healthy mix of all three is common in close, lasting bonds.",
    },
    {
      q: "Which pairing matters most in big three compatibility?",
      a: "For daily life, Moon pairings often matter most, since the Moon describes comfort and moods. Sun to Moon links are also very warm. Sun to Sun shows shared goals, and rising pairings shape first impressions. Read all nine together, since one pairing rarely tells the whole story of a bond.",
    },
    {
      q: "Can we be compatible if our Sun signs clash?",
      a: "Yes. A lively Sun pairing is one of nine, and the Moon and rising pairings often balance it. Plenty of strong couples and friends have Suns in a square or a quincunx. Those pairings bring drive and growth, and they get easier once you understand each other's pace and needs.",
    },
    {
      q: "Do I need a birth time for big three compatibility?",
      a: "A birth time is needed for the rising sign. Without one, the tool leaves that person's rising sign out and shows the pairings it can trust. You will see six pairings with one time missing and four with both missing. A time also confirms the Moon sign on days when the Moon changed signs.",
    },
    {
      q: "How do I count the distance between two signs?",
      a: "List the signs in order from Aries to Pisces and count the steps between the two, taking the shorter way around the wheel. The answer runs from zero, the same sign, to six, the opposite sign. Gemini to Libra is four steps, a trine. Gemini to Pisces is three steps, a square.",
    },
    {
      q: "Why does my Moon with their Sun read differently from my Sun with their Moon?",
      a: "They are two separate cells in the grid. Your Moon with their Sun describes how their presence feels to you, while your Sun with their Moon describes how your presence feels to them. The four signs usually sit in different places on the wheel, so the two pairings often land at different distances and get different readings.",
    },
    {
      q: "Why does the full report call our Suns a square when this tool says trine?",
      a: "This tool reads whole signs, and the full report reads exact degrees. Two Suns at the very end and very start of signs four apart can be about 90 degrees apart, which is a square by degree. Both views are useful. The sign view shows the shared element, and the degree view shows the exact angle.",
    },
    {
      q: "Is big three compatibility the same as synastry?",
      a: "It is a simple form of it. Synastry compares every planet in one chart with every planet in the other, using exact degrees. Big three compatibility looks at three points for each person and uses whole sign distances. Our full Compatibility page runs the complete synastry when you want more depth.",
    },
    {
      q: "Can I use big three compatibility for friends and family?",
      a: "Yes. The nine pairings describe any bond between two people. Friends often notice their Moon links first, siblings may spot old patterns in their Sun pairings, and coworkers may learn the most from rising pairings. The readings are written to fit any close relationship, romantic or otherwise.",
    },
    {
      q: "What does it mean if we share the same big three signs?",
      a: "Sharing a sign is like looking in a mirror. You may understand each other fast, enjoy the same things and finish each other's sentences. The gift is ease. The growth point is that you may share blind spots as well, so it helps to invite fresh views from friends outside the pair.",
    },
  ],
};
