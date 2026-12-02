import type { ToolGuide } from '../types';

export const GUIDE: ToolGuide = {
  slug: "rising-sign",
  title: "Rising Sign Calculator: Find Your Ascendant and What It Means",
  description: "Find your rising sign and exact Ascendant degree from your birth time and city, with your Midheaven, first impression, style and a full birth day timeline.",
  h1: "Your rising sign",
  lead: "Your rising sign, or Ascendant, is the sign that was coming up over the eastern horizon when you were born. Enter your exact birth time and city to find it.",
  sections: [
    {
      id: "what-a-rising-sign-means",
      title: "What a rising sign means",
      paras: [
        "Your rising sign is the zodiac sign that was climbing over the eastern horizon at the exact minute and place of your birth. It is also called the Ascendant, and it marks the start of the first house of your birth chart. As the Earth turns, every sign rises in the east once a day, just as the Sun does each morning, so the rising sign changes much faster than any planet's sign.",
        "Picture yourself standing in your birth city at the moment you were born, facing east. The zodiac is a band of twelve signs that circles the sky. At that moment one small slice of that band was touching the horizon in front of you, half above it and half below. The exact degree touching the horizon is your Ascendant. Ten minutes later, a slightly later degree would have been there instead.",
        "In astrology the rising sign describes your outer layer: the way you enter a room, your first reactions to something new and the impression you make before people know you well. It can shape your style, your body language and even the pace of your speech. Many people find that friends who met them recently describe their rising sign almost perfectly, while old friends describe their Sun.",
        "The rising sign also sets up the whole chart. Because it fixes where the houses begin, it decides which areas of life each planet speaks to. Two people born on the same day in the same city a few hours apart share most planet signs, yet their charts can look very different because their rising signs differ. That is why the rising sign is often called the most personal point in astrology.",
        "Here is a simple case. Two babies are born in the same hospital on the same day, one at 7 in the morning and one at 3 in the afternoon. Both have the Sun in Leo and the Moon in the same sign. Yet one may have Virgo rising and the other Sagittarius rising. The first child's Sun sits near the top of the 12th house, a private corner of the chart. The second child's Sun sits in the 9th house, the house of travel and big ideas. Same planets, very different charts.",
      ],
    },
    {
      id: "how-we-calculate-your-rising-sign",
      title: "How we calculate your rising sign",
      paras: [
        "The Rising Sign Calculator works from your birth date and city plus an exact birth time. We look up the city's latitude, longitude and time zone, then convert your local time to Universal Time with the zone's full history, including past daylight saving changes. From that moment and place we work out how the sky was turned above your birth city, and then the exact degree of the zodiac crossing the eastern horizon.",
        "That degree is your Ascendant, and the sign it falls in is your rising sign. We also compute the Midheaven, the degree of the zodiac at the highest point of its path across your sky, which lies toward the south from most of the Northern Hemisphere. Your houses follow the Placidus system, with whole sign houses used near the poles, where Placidus breaks down because parts of the zodiac rise in sudden jumps.",
        "Precision matters here more than anywhere else in the chart. All twelve signs rise in one turn of the Earth against the stars, which takes about 23 hours and 56 minutes. On average the Ascendant moves about one degree every four minutes, and it moves through a whole sign in about two hours. A birth time off by twenty minutes can move your Ascendant by about five degrees. If your Ascendant sits near the start or end of a sign, that is enough to change your rising sign, so the calculator shows the exact degree to let you see how close you are to an edge.",
        "Here is how that works with real numbers. Say your result reads 27 degrees Taurus. Taurus ends at 30 degrees, so you are three degrees from Gemini. At about four minutes per degree, a birth just twelve minutes later would put Gemini on the horizon. If your recorded time was rounded to the nearest quarter hour, as many hospital times are, your rising sign could be either one. A result of 14 degrees Taurus is a different story. You sit in the middle of the sign, and even a half hour error leaves you in Taurus.",
        "The city matters too. The eastern horizon depends on where you stand, so the same minute gives a different Ascendant in a different place. Moving east by one degree of longitude has about the same effect as being born four minutes later. A birth in a city 300 miles east of the one you entered can shift the Ascendant by several degrees. Always pick the city or town where you were born, or the nearest large place to it, even if your family moved soon after.",
      ],
    },
    {
      id: "how-to-read-your-rising-sign",
      title: "How to read your rising sign result",
      paras: [
        "Your result opens with your rising sign and its degree, then names its ruling planet. After that come four short readings: your first impression, your personal style, your approach to new things and a growth note for the years ahead. Below them you will find your Midheaven sign and a timeline of the whole birth day in your city, showing when each sign was rising.",
        "Read the first impression section as the version of you that strangers meet. Ask friends whether it fits how you came across when you first met. Then read the approach to new things. The rising sign is the sign of beginnings, so it often describes how you handle a new job, a move or a first date better than any other part of the chart. The growth note points to a quality your rising sign is learning over a lifetime.",
        "Look at the degree as well as the sign. An Ascendant in the first few degrees of a sign or the last few degrees carries a little of the sign next door, at least in how sure you can be of it. Check the element and mode shown under the sign too. A fire rising sign tends to show itself fast. An earth rising sign tends to warm up slowly. Air rising signs open with talk, and water rising signs open with a feel for the mood in the room.",
        "A good test is to read the four readings out loud to someone who met you in the last year. Ask which lines sound like the person they first met. Then read them to someone who has known you for twenty years. The new friend often nods at the first impression and style notes. The old friend often points at the growth note, since they have watched you work on it for a long time.",
      ],
      list: {
        title: "What your rising sign result shows",
        items: [
          "Your rising sign and exact Ascendant degree",
          "The planet that rules your rising sign",
          "Your first impression on others",
          "Your personal style",
          "How you approach new things",
          "A growth note for your rising sign",
          "Your Midheaven sign",
          "A timeline of every sign rising on your birth day",
        ],
      },
    },
    {
      id: "rising-sign-by-sign",
      title: "Rising sign by sign: all twelve Ascendants",
      paras: [
        "Each rising sign gives a different first impression and a different way of stepping into life. The notes below are short sketches written in our own words. Read your own first, then think of a friend whose rising sign you know and see whether the sketch matches the way they walk into a room. Rising signs are often easier to spot in others than in yourself.",
        "Keep in mind that planets near the Ascendant can color the rising sign strongly. A Leo rising with Saturn close to the Ascendant may look more serious than the sketch suggests, and a Virgo rising with Jupiter there may seem more relaxed and generous. Your free birth chart shows any planet sitting near your Ascendant, so check it before you settle on a reading.",
        "As a rule of thumb, a planet within about five degrees of the Ascendant blends its nature into the rising sign. Mars there adds speed and heat to any sign. Venus there adds charm and a soft look. The Moon there makes your moods easy for others to read on your face. Mercury there makes you talk first and think out loud. If one of these sits on your Ascendant, read the sketch for your sign and then add that planet's flavor on top.",
      ],
      list: {
        title: "The twelve rising signs",
        items: [
          "Aries rising: quick and direct. You tend to walk in first, speak plainly and look younger than your years.",
          "Taurus rising: calm and steady, with a warm, grounded presence. People relax around you, and you take your time with anything new.",
          "Gemini rising: bright and chatty, with lively eyes. You make friends fast and ask good questions.",
          "Cancer rising: gentle and watchful at first, then deeply warm. You notice how people feel before they say a word.",
          "Leo rising: confident and memorable, with an open smile. You bring warmth and a sense of occasion to any room.",
          "Virgo rising: neat and observant. You meet new things by studying them and finding a way to be useful.",
          "Libra rising: polite and graceful, with an eye for beauty. You put people at ease and look for common ground.",
          "Scorpio rising: calm on the surface with a strong gaze. You reveal yourself slowly and read people well.",
          "Sagittarius rising: friendly and curious. You greet new things with humor and a real sense of adventure.",
          "Capricorn rising: composed and capable, often seen as mature. You start things with a plan and grow warmer with time.",
          "Aquarius rising: friendly yet a little cool, with an original style. You meet new people as equals and like to surprise them.",
          "Pisces rising: soft and kind, with a dreamy air. You seem easy to talk to and pick up on the mood around you.",
        ],
      },
    },
    {
      id: "rising-sign-ruler-and-midheaven",
      title: "Your rising sign ruler and the Midheaven",
      paras: [
        "Every rising sign has a ruling planet, and that planet is called your chart ruler. Aries rising is ruled by Mars, Taurus and Libra by Venus, Gemini and Virgo by Mercury, Cancer by the Moon, Leo by the Sun, Sagittarius by Jupiter and Capricorn by Saturn. Scorpio is ruled by Mars with Pluto as its modern co-ruler, Aquarius by Saturn with Uranus, and Pisces by Jupiter with Neptune.",
        "The chart ruler acts like the driver of your rising sign. Its sign and house show where your energy tends to go and what kind of life pulls you forward. A Gemini rising with Mercury in Capricorn may look light and chatty yet aim for serious, practical work. Our Chart Ruler Calculator goes deeper, with that planet's sign, house, retrograde state and aspects, each with its own reading.",
        "Take two Cancer risings as an example. Both look gentle and watchful at first. One has the Moon, her chart ruler, in the 10th house in Aries. She may come across as soft in a first meeting, then surprise people with how hard she pushes at work. The other has the Moon in the 4th house in Taurus. He may be just as soft at first and keep his best energy for home, cooking and family. Same rising sign, two very different drivers.",
        "The Midheaven is the other main angle in your result. Where the rising sign is about how you begin, the Midheaven is about where you are headed: your public role, your reputation and the work you hope to be known for. The two signs usually differ. The Midheaven often falls around three signs before your rising sign in zodiac order, and the gap grows or shrinks with your latitude and the time of day.",
        "For example, an Aries rising at a mid northern latitude often has a Capricorn Midheaven, while a Libra rising often has a Cancer Midheaven. Far from the equator the pattern stretches. In a city as far north as London, the gap between the two angles can grow to about 120 degrees for Gemini and Cancer risings and shrink to about 60 degrees for Sagittarius and Capricorn risings. If your Midheaven looks unusual, check your latitude before you doubt the result.",
      ],
    },
    {
      id: "rising-sign-in-love-and-at-work",
      title: "Your rising sign in love and at work",
      paras: [
        "In love, your rising sign shapes first attraction, both how you come across to a possible partner and the kind of first impression you find appealing. The sign opposite your rising sign is called the Descendant, and it begins the seventh house, the house of partners. Astrologers often notice people drawn to partners who carry the qualities of their Descendant. A Libra rising, for example, has an Aries Descendant and often admires bold, direct people.",
        "The pairs always work the same way. Aries rising has a Libra Descendant, Taurus has Scorpio, Gemini has Sagittarius, Cancer has Capricorn, Leo has Aquarius and Virgo has Pisces, and the same pairs run the other way. A Virgo rising who keeps a tidy calendar may fall for a Pisces style partner who forgets the date and brings flowers anyway. Each side supplies what the other lacks, which is why these pairings can feel so natural and so puzzling at once.",
        "At work, the rising sign describes your working style and how colleagues first see you. A Capricorn rising may be trusted with responsibility early because they look capable, while a Gemini rising may be the person everyone asks for the latest news. Job interviews, sales calls and first days are rising sign moments. Knowing your rising sign helps you lean into your natural strengths in those settings.",
        "Try this before your next interview. If you are a Scorpio rising, people may read your calm face as cool, so plan one warm story to share early. If you are a Sagittarius rising, your humor lands well, though a few prepared facts will show you have done the homework. If you are a Taurus rising, give yourself time to arrive early and settle, since rushing throws you off more than most.",
        "In daily life, the rising sign is also tied to the body and to habits of self presentation. Some people find their rising sign describes their posture, their clothes or the pace of their walk. Use it as a style guide if you like. A Taurus rising may feel best in soft, good quality fabrics, and an Aries rising in clothes that let them move freely and get out the door fast.",
      ],
    },
    {
      id: "rising-sign-timeline-for-an-unsure-birth-time",
      title: "The rising sign timeline for an unsure birth time",
      paras: [
        "If you only know your birth time roughly, the timeline in your result is the most useful part. It shows the whole birth day in your city, from midnight to midnight, with the times each sign was rising. Find the window of hours that could be right, such as between 2 and 4 in the afternoon, and see which signs fall inside it. If one sign covers the whole window, your rising sign is safe even without an exact time.",
        "Here is a worked case. Your mother remembers you arrived after lunch and before the school run, so somewhere from 1 to 3 in the afternoon. On the timeline, Scorpio rises from 12:40 to 3:20 that day. Your whole window sits inside Scorpio, so you can treat Scorpio rising as solid, even if the degree stays rough. Now say the same window ran from 2 to 4. Sagittarius takes over at 3:20, so you would read both signs and look for more clues.",
        "If two or more signs fall inside your window, read all of their descriptions and ask people who know you for their honest first impression. You can also look at big life events. Astrologers who work out a lost birth time compare past events with planets crossing the Ascendant and Midheaven to estimate the minute. That takes practice, so use it to narrow the range and hold the result lightly.",
        "Be careful with family memories. A parent may remember a time that was close to a meal, a shift change or a TV show, and those anchors are often good to within half an hour. Times like 12:00 or 6:00 on the dot are often rounded. If your certificate says 8:00 exactly, treat it as roughly 7:45 to 8:15 and check where that range sits on the timeline before you trust the degree.",
      ],
      list: {
        title: "Clues that help narrow your rising sign",
        items: [
          "A recorded time on a birth certificate",
          "Family memories of the time of day",
          "The rising sign description that strangers confirm",
          "Your timeline window and where the sign changes fall",
          "Major life events that match planets crossing your angles",
        ],
      },
    },
    {
      id: "why-some-rising-signs-rise-faster",
      title: "Why some rising signs rise faster than others",
      paras: [
        "On average a sign takes about two hours to rise, yet the real time varies a lot. The zodiac is tilted against the equator, so at some times of day it lies almost flat along the eastern horizon and a whole sign slips up quickly. At other times it stands up steeply and a sign takes much longer to clear. In the Northern Hemisphere, Pisces, Aries, Aquarius and Taurus rise fast, while Virgo and Libra rise slowly. In the Southern Hemisphere the pattern is reversed.",
        "The effect grows stronger the farther you live from the equator. In a city like London or Edmonton, a fast sign can rise in under an hour, while a slow sign can take well over two and a half hours. Near the equator, rising times are much more even. Near and beyond the polar circles, the rising degree can jump across large stretches of the zodiac, which is why our houses switch to whole sign houses there.",
        "This has a side effect people notice. In the far north, Virgo, Libra and their neighbors rise slowly, so many more births land under them than under Aries or Pisces. If you live in a northern city and know a lot of Libra and Virgo risings, that is the sky at work. The same idea runs the other way in the far south, where Aries and Pisces risings are the common ones.",
        "This matters for anyone with an uncertain time. A slow rising sign gives you a wide window, so a rough time is often fine. A fast rising sign can come and go in less than an hour, so even a small error may put you in the next sign. The timeline in your result shows the actual length of every sign's window on your birth day, in your city, so you can see where you stand.",
        "Speed also changes the four minute rule. When a sign rises fast, the Ascendant can move a full degree in two minutes or less. When a sign rises slowly, one degree can take six minutes or more. So an Aries rising born in a northern city has much less room for error than a Libra rising born the same day in the same place.",
      ],
    },
    {
      id: "rising-sign-mix-ups",
      title: "Rising sign mix ups",
      paras: [
        "Rising signs carry a few myths. One is that your rising sign always matches your Sun sign. That happens mainly for births close to sunrise, when the Sun itself is on the eastern horizon. Another is that you can find your rising sign from your birthday alone. Every sign rises once a day, so the hour decides it. People also confuse the rising sign with the Moon sign, since both sit next to the Sun in the Big Three.",
        "You can check your result with a quick rule based on the Sun. Born near sunrise, your rising sign is often your Sun sign. Born two hours or so after sunrise, it is often the sign after your Sun sign. Born near noon, it often sits about three signs after your Sun sign. Born near sunset, it is often the sign opposite your Sun. Born near midnight, it often sits about three signs before. These are rough guides, and the calculator gives the exact answer.",
        "So a Gemini Sun born at sunset will usually have Sagittarius rising, and a Gemini Sun born around noon in a northern city will usually have Virgo rising or a sign close to it. If your result breaks this pattern by a lot, check the time zone, the city and the AM or PM on your birth time. Mixing up AM and PM is one of the most common reasons a rising sign comes out wrong.",
        "A last mix up is thinking the rising sign is a mask or a fake self. It is a real part of you, the part that meets the world first. Over time many people grow comfortable with their rising sign, and it becomes a natural, easy way of acting. It describes the doorway, and the rest of your chart describes the rooms behind it, each one adding to the person people come to know.",
      ],
      list: {
        title: "Rising sign facts at a glance",
        items: [
          "Every sign rises once a day.",
          "The rising sign changes about every two hours on average.",
          "Your Ascendant moves about one degree every four minutes.",
          "Sunrise births often have the Sun sign rising.",
          "The sign opposite your rising sign is your Descendant.",
          "The Midheaven is a separate angle near the top of the chart.",
        ],
      },
    },
    {
      id: "what-to-explore-after-your-rising-sign",
      title: "What to explore after your rising sign",
      paras: [
        "Your rising sign opens the door to the rest of your chart. The next step is your chart ruler, the planet that rules your rising sign, which our Chart Ruler Calculator reads in full. Then see how your rising sign sits with your Sun and Moon in the Big Three Calculator, which also makes a share card you can download and send to friends.",
        "Your free birth chart draws all twelve houses from your Ascendant, so you can see where every planet falls in your life. The Today page reads current transits to your chart, and the zodiac sign page for your rising sign gives a fuller portrait of that sign. For love, the Compatibility page compares your planets with a partner's and reads the strongest links.",
        "One more idea. Each year the Sun spends about a month in your rising sign, and many people feel a lift in energy and confidence then. Mark those weeks on your calendar. It is a good time to start a project, change your look or meet new people, since the Sun is lighting up the part of your chart about fresh starts.",
      ],
      list: {
        title: "Next steps on Astronomads",
        items: [
          "Chart Ruler Calculator",
          "Big Three Calculator",
          "Free birth chart with Placidus houses",
          "Today, your daily horoscope",
          "Compatibility",
          "Zodiac sign pages",
        ],
      },
    },
  ],
  faq: [
    {
      q: "What is a rising sign?",
      a: "Your rising sign, also called the Ascendant, is the zodiac sign that was rising over the eastern horizon at the exact time and place of your birth. It describes your outer manner, your first impression and how you approach new things. It also sets the starting point for the twelve houses in your birth chart.",
    },
    {
      q: "Why do I need an exact birth time for my rising sign?",
      a: "The rising sign changes about every two hours on average, and the Ascendant degree moves about one degree every four minutes. A time that is off by half an hour can shift your Ascendant by several degrees and sometimes into a new sign. The more exact your time, the more you can trust the result.",
    },
    {
      q: "What if I only have a rough birth time?",
      a: "Use your best guess, then look at the timeline in your result. It shows every sign that rose on your birth day in your city and when. If your possible window falls inside one sign, your rising sign is clear. If it crosses a change, read both descriptions and ask friends which one matches their first impression of you.",
    },
    {
      q: "Is my rising sign more important than my Sun sign?",
      a: "Each one has its own job. The Sun describes your core purpose and the person you are growing into, and the rising sign describes your style and how you meet life. Many astrologers treat the rising sign and its ruling planet as just as important as the Sun, since they shape the whole layout of your chart.",
    },
    {
      q: "What is the difference between the Ascendant and the Midheaven?",
      a: "The Ascendant is the degree rising on the eastern horizon, and it relates to self, body and first impressions. The Midheaven is the degree at the highest point of the zodiac's path across your sky, and it relates to career, reputation and public goals. Both are angles of the chart, and your result shows both of them.",
    },
    {
      q: "Why does my rising sign feel more like me than my Sun sign?",
      a: "Your rising sign is the way you act in most everyday situations, especially with new people, so it is often what you notice first in yourself. If several planets sit near your Ascendant, the rising sign can feel even stronger. Over time, many people feel their Sun more clearly as they grow into their goals.",
    },
    {
      q: "Can two people born on the same day have different rising signs?",
      a: "Yes, and it is very common. Every sign rises once a day, so people born a few hours apart on the same day, even in the same city, usually have different rising signs. People born at the same minute in different cities can also have different rising signs, because the eastern horizon depends on where you stand.",
    },
    {
      q: "What is my chart ruler?",
      a: "Your chart ruler is the planet that rules your rising sign. For example, Mars rules Aries rising and Venus rules Taurus rising. For Scorpio, Aquarius and Pisces rising, the traditional rulers are Mars, Saturn and Jupiter, with Pluto, Uranus and Neptune as modern co-rulers. Our Chart Ruler Calculator reads the sign, house and aspects of that planet.",
    },
    {
      q: "Does daylight saving time change my rising sign?",
      a: "It can, if it is handled wrong. A one hour error moves your Ascendant by about fifteen degrees on average, which is often enough for a new sign. That is why we convert your birth time with your city's full time zone history, which knows when clocks moved forward or back in past years. Enter the time as the clock showed it.",
    },
    {
      q: "What is my Descendant?",
      a: "Your Descendant is the point exactly opposite your Ascendant, on the western horizon at your birth. It starts the 7th house, the house of partners and close one to one bonds. If your Ascendant is 10 degrees Leo, your Descendant is 10 degrees Aquarius. Many people find their Descendant sign describes the kind of partner they keep choosing.",
    },
    {
      q: "Does my rising sign change if I move to a new city?",
      a: "Your birth chart stays the same for life, so your rising sign is fixed by where and when you were born. Some astrologers also draw a relocated chart for the city you live in now, which gives a new Ascendant for that place. They read it as an extra layer on top of the birth chart, and the birth chart rising sign stays yours.",
    },
    {
      q: "Why did another website give me a different rising sign?",
      a: "The most common causes are a wrong time zone, a missed daylight saving change, the wrong city or a mix up between AM and PM. The house system makes no difference to the Ascendant itself. Some sites also use the sidereal zodiac, which sits about 24 degrees behind the tropical zodiac we use, so their signs often fall one sign earlier.",
    },
    {
      q: "Do people born near the poles have a rising sign?",
      a: "Yes. Everyone born anywhere on Earth has an Ascendant. Near and beyond the polar circles, though, the Ascendant can race through large parts of the zodiac in minutes, and Placidus houses stop working. For those births our calculator still finds the exact Ascendant and uses whole sign houses, which start the first house at the beginning of your rising sign.",
    },
  ],
};
