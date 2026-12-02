import type { Article } from '../types';

export const ARTICLE: Article = {
  slug: 'house-systems',
  title: 'House Systems Explained: Placidus, Whole Sign, Koch and More',
  description: 'How astrologers divide the sky into twelve houses, the history and geometry of ten house systems, why they disagree, and how to compare them in your own chart.',
  kicker: 'Learn · Chart structure',
  h1: 'House systems',
  lead: 'The twelve houses are the most debated part of astrology. Every system agrees on the signs and the planets, and every system draws the houses differently. Here is why, system by system, with the geometry, the history and a tool to compare them on your own chart.',
  minutes: 30,
  sections: [
    {
      id: 'what-houses-do',
      title: 'What a house system does',
      paras: [
        "The zodiac tells you what kind of energy a planet carries. The houses tell you where in life it shows up: the self, money, siblings, home, children, work, partners and so on, around to the twelfth house of what is hidden. Signs come from the Sun's yearly path and are the same for everyone born on a given day. Houses come from the Earth's daily turn and depend on the exact time and place of birth. That is what makes them personal, and also what makes them hard to draw.",
        "Two babies born on the same day in the same hospital share the signs of all their planets, give or take the Moon. If one is born at dawn and the other at dusk, their houses look nothing alike. The dawn baby has the Sun rising in the 12th or 1st house. The dusk baby has the Sun setting in the 6th or 7th. That is why astrologers ask for a birth time. The houses are the part of the chart that belongs to one moment and one place.",
        "The words are old. The Greek astrologers called a house a topos, a place, and the rising degree the horoskopos, the hour marker. Our word horoscope comes from that name for the Ascendant, and at first it meant only the rising point. The idea was that the sky above a birthplace has a shape at each moment, and the houses describe that shape. The planets move through the signs over days and years, but they move through the houses every single day.",
        "The difficulty is geometric. The sky is a sphere, and the planets are spread along the ecliptic, the Sun's path, which is tilted about 23.4 degrees to the Earth's equator. The horizon of a given birthplace is tilted again, by an amount that depends on latitude. To make twelve houses, an astrologer has to cut the sphere into twelve sectors and then find where each cut crosses the ecliptic. There are many reasonable ways to cut a sphere, and each gives different crossing points. A house system is one rule for making those cuts.",
        "Think of an orange. You can slice it into twelve wedges from the stem to the bottom, like segments. You can slice it into twelve wedges around a different pair of points on the side. You can cut rings across it instead. Each way gives twelve pieces, and each piece holds a different part of the peel. Now draw a slanted line around the orange to stand for the ecliptic. Each slicing rule cuts that line at different places. That is the whole problem of house division in one piece of fruit.",
        "Every system starts from the same frame. Three quantities fix it: the right ascension of the Midheaven (the sidereal time of birth, expressed as an angle and often shortened to RAMC), the obliquity of the ecliptic, and the latitude of the birthplace. From these come the Ascendant, where the ecliptic meets the eastern horizon, and the Midheaven, where it meets the upper meridian. Almost every system puts the Ascendant on the first cusp. The systems split over everything in between.",
      ],
      figure: 'circles',
      aside: {
        title: 'Cusp',
        text: 'The cusp of a house is its starting line, given as a degree of the zodiac. A planet belongs to a house when it sits between that house’s cusp and the next one, counting in zodiac order.',
      },
    },
    {
      id: 'three-families',
      title: 'Three families of house systems',
      paras: [
        "House systems fall into three broad families, according to what they divide. The first family divides the ecliptic itself. Whole sign houses take the signs as the houses. Equal houses count 30 degree steps from the Ascendant. Porphyry houses divide each quarter of the ecliptic, between the angles, into thirds. These systems are easy to compute by hand and never fail at any latitude.",
        "The second family divides a great circle in space and projects the divisions onto the ecliptic. Campanus divides the prime vertical, the circle through the east point, the zenith and the west point. Regiomontanus divides the celestial equator. Morinus and the Meridian system also divide the equator, projecting it in other ways. These are often called space-based systems.",
        "The third family divides time. The sky turns once a day, and every degree of the zodiac spends part of that day above the horizon and part below. Time-based systems split those arcs of time into thirds. Alcabitius uses the arc of the rising degree. Placidus uses the arc of each degree on its own. Koch uses the arc of the Midheaven degree as seen from the birthplace. Because time-based systems follow the actual motion of the planets, their supporters see them as the most natural.",
        "The families also differ in how much work they took before computers. An astrologer in a Roman town could find whole sign or equal houses with nothing more than the rising degree. Porphyry needed the Midheaven too, plus a little arithmetic. The space and time systems needed spherical trigonometry, or a book of tables made by someone who had done it. For centuries, the system an astrologer used often came down to which tables they could buy. Today a phone can compute all ten in a blink, so the choice is open again.",
        "Other systems exist beyond the ten in this article. The Topocentric system, published in Argentina in the 1960s, gives cusps very close to Placidus by a different method. There are also systems built around the Sun's position, and others built on the ecliptic poles. Most astrologers today work with one of the ten described here, and the comparison tool below computes all of them.",
      ],
      list: {
        title: 'The families at a glance',
        items: [
          'Divide the ecliptic: Whole sign, Equal, Porphyry',
          'Divide space: Campanus (prime vertical), Regiomontanus (equator), Morinus, Meridian',
          'Divide time: Alcabitius (the Ascendant’s arc), Placidus (each degree’s arc), Koch (the Midheaven’s arc)',
        ],
      },
    },
    {
      id: 'whole-sign',
      title: 'Whole sign houses: the oldest system',
      paras: [
        "In whole sign houses, the entire sign that contains the Ascendant is the 1st house, the next sign is the 2nd, and so on. If you have 18 degrees of Virgo rising, all of Virgo is your 1st house, all of Libra your 2nd, and every planet in Libra sits in your 2nd house. The cusps are always at 0 degrees of a sign.",
        "One result surprises people used to Placidus. With 18 degrees of Virgo rising, a planet at 5 degrees of Virgo has already risen. It sits above the horizon, a little way up the eastern sky. In a quadrant system it falls in the 12th house. In whole sign houses it is in the 1st, because it shares the rising sign. Whole sign astrologers read such a planet as part of the self, and they note its place above the horizon as a separate fact. Both facts are true at once, and the system decides which one names the house.",
        "This is the oldest house system on record. The earliest Greek horoscopes and the main Hellenistic authors, such as Dorotheus of Sidon and Vettius Valens in the first and second centuries, count houses this way, and the same rule has been the standard in Indian astrology for two thousand years. In the West it faded during the Middle Ages and returned in the 1990s, when translation projects brought Hellenistic texts back into print. Robert Hand's short study Whole Sign Houses: The Oldest House System (2000) did much to spread it among modern astrologers.",
        "Whole sign houses keep the signs and the houses in step, which makes rulerships easy to read: the ruler of the 7th sign is always the ruler of the 7th house. The price is that the Midheaven floats. It usually lands in the 9th, 10th or 11th house, and Hellenistic astrologers read it as a separate sensitive point. At high latitudes it can stray even further.",
        "The easy rulerships are a big reason the system came back. Say 25 degrees of Virgo rises. Then Pisces is the 7th house, and its ruler is Jupiter in traditional astrology. Wherever Jupiter sits, that is where the story of partners is told. In a quadrant system the 7th cusp falls on the Descendant at 25 degrees of Pisces, so most of the 7th house would lie in Aries, and a reader has to decide whether Jupiter or Mars speaks for partners. Whole sign houses remove that choice. Each house has one sign and one ruler, from the first page of the reading to the last.",
      ],
    },
    {
      id: 'equal',
      title: 'Equal houses',
      paras: [
        "Equal houses start at the exact degree of the Ascendant and add 30 degrees for each house. With 18 degrees of Virgo rising, the 2nd house begins at 18 degrees of Libra, the 3rd at 18 degrees of Scorpio, and so on around. Every house is exactly one sign wide.",
        "Ptolemy, writing in the second century, describes thirty degree places beginning five degrees above the rising degree in his discussion of the length of life, and historians often read this as an early form of equal houses. The system was popularized again in twentieth century Britain, notably by Margaret Hone, whose Modern Text-Book of Astrology (1951) taught it to a generation of students.",
        "Like whole sign houses, equal houses work at every latitude and leave the Midheaven free to fall in the 9th, 10th or 11th house. They suit astrologers who see the Ascendant as the single anchor of the chart and the Midheaven as a point with its own meaning.",
        "Here is a worked example that sets equal houses beside the other two simple systems. Take 18 degrees of Virgo rising with the Midheaven at 15 degrees of Gemini. In equal houses, the 10th cusp falls at 18 degrees of Gemini, three degrees past the Midheaven. So a planet at 16 degrees of Gemini, a single degree past the top of the chart, falls in the equal 9th house. In whole sign houses the same planet is in the 10th, since Gemini is the tenth sign from Virgo. In Porphyry houses it is also in the 10th, since the 10th cusp sits on the Midheaven itself. One planet, three systems, and two different houses.",
        "Equal houses also make every house the same size, which some readers like for a practical reason. Each house holds exactly 30 degrees of the zodiac, so no house can swallow a whole sign and no two cusps can fall in the same sign. Interceptions never happen. For a student learning the meanings of the houses for the first time, that tidiness makes charts easier to read.",
      ],
    },
    {
      id: 'porphyry',
      title: 'Porphyry houses',
      paras: [
        "Porphyry houses are the simplest of the quadrant systems. The four angles fix the cusps of the 1st, 4th, 7th and 10th houses. The arc of the ecliptic between each pair of angles is then split into three equal parts. If the Midheaven is at 10 degrees and the Ascendant at 100 degrees, the arc of 90 degrees gives the 11th cusp at 40 and the 12th at 70.",
        "Most charts have quadrants of unequal size, and that is where Porphyry shows its logic. Say the Midheaven is at 10 degrees of Aries and the Ascendant at 25 degrees of Cancer. The arc from the Midheaven to the Ascendant is 105 degrees, so each third is 35 degrees. The 11th cusp falls at 15 degrees of Taurus and the 12th at 20 degrees of Gemini. Below the horizon, the arc from the Ascendant to the Imum Coeli at 10 degrees of Libra is only 75 degrees, so each third is 25. The 2nd cusp falls at 20 degrees of Leo and the 3rd at 15 degrees of Virgo. The houses above the horizon on the eastern side are wide, and the ones below are narrow, just as the quadrants are.",
        "The method takes its name from the philosopher Porphyry of Tyre, who described it in his third century introduction to Ptolemy's Tetrabiblos, although an earlier description appears in Vettius Valens. It was the most common quadrant method of late antiquity. Its appeal is clarity: it respects all four angles and treats each quadrant fairly, and it never breaks down at high latitudes, even when the quadrants become very unequal.",
        "Some ancient writers used these divisions for a different job. They kept whole sign houses for the topics of life and used the quadrant divisions to judge how strong or busy a planet was. A planet in the first third after an angle was thought to be lively and active. A planet in the last third, falling away toward the next angle, was thought to be weaker. Some modern Hellenistic astrologers have revived that double use, reading houses by sign and strength by quadrant.",
      ],
    },
    {
      id: 'alcabitius',
      title: 'Alcabitius houses',
      paras: [
        "Alcabitius is the first of the time-based systems. It looks at the degree of the Ascendant and measures its arc of time above the horizon, from rising to culminating, and its arc below. Each arc is divided into thirds, measured along the celestial equator, and the divisions are carried onto the ecliptic. The result follows the real turning of the sky more closely than Porphyry while staying simple to compute.",
        "A picture helps. Watch the rising degree as the sky turns. It climbs from the eastern horizon to the meridian over some number of hours, say five and a half on a winter night in a northern city. Alcabitius splits that span into three equal stretches of time. The 11th cusp is the degree that comes to the meridian one third of the way through, and the 12th cusp is the one that comes there two thirds of the way through. The divisions are carried down to the ecliptic along hour circles, the great circles that run through the celestial poles. The method needs only one arc, so a medieval astrologer could work it out with a table and patience.",
        "The system is named after al-Qabisi, known in Latin as Alcabitius, a tenth century astronomer whose Introduction to Astrology became one of the most copied textbooks of medieval Europe. The method itself is older, and appears in earlier Greek and Arabic sources. It was the standard house system of the Latin Middle Ages until printed tables made Regiomontanus the favorite in the sixteenth century.",
        "Many surviving medieval charts, drawn in the square style of the time, use Alcabitius cusps. Historians who study those charts need to know the system, or the houses in old manuscripts will look wrong. Today it has a small following among astrologers who study medieval Arabic and Latin texts and want to use the houses those authors used.",
      ],
    },
    {
      id: 'campanus',
      title: 'Campanus houses',
      paras: [
        "Campanus houses divide the prime vertical, the great circle that runs from the east point of the horizon, up through the zenith overhead, to the west point. That circle is cut into twelve parts of 30 degrees each, and great circles through the north and south points of the horizon carry each division onto the ecliptic.",
        "Stand in a field and face south to picture it. Raise your arm from the east point on the horizon, sweep it up over your head and down to the west point. Your hand has drawn the prime vertical. Mark it every 30 degrees: 30 degrees up from the east, 60 degrees up, then the zenith, and so on. Now imagine big hoops, each fixed at the north and south points of the horizon, swung up through each mark. Where each hoop crosses the ecliptic, there is a cusp. The houses become slices of the sky as seen by a person standing on the ground.",
        "The system is linked with Campanus of Novara, a thirteenth century mathematician and chaplain to popes, though historians have found it described earlier in Arabic works. Because it divides the space around the observer, from horizon to horizon through the zenith, some astrologers prize it as the most faithful picture of the local sky. At high latitudes its houses become very unequal, and some can stretch across most of a sign or more.",
        "In the 20th century Campanus found new friends among astrologers who wanted the houses to match what the eye sees. A few writers argued that a planet's place in the visible sky, measured from horizon and zenith, ought to decide its house. Campanus does that more directly than any other system. It never became widespread, but it keeps a steady place in most chart software.",
      ],
    },
    {
      id: 'regiomontanus',
      title: 'Regiomontanus houses',
      paras: [
        "Regiomontanus houses divide the celestial equator, starting from the Midheaven's right ascension, into twelve steps of 30 degrees. Great circles through the north and south points of the horizon carry each step onto the ecliptic. The method is a close cousin of Campanus: both use the same projecting circles and differ only in which great circle they divide.",
        "The equator makes a natural choice because the sky turns along it. Every 30 degrees of the equator crosses the meridian in exactly two hours. So the twelve steps of Regiomontanus are twelve equal steps of the daily turn, seen at the meridian. That gives it a link with time as well as with space. Its supporters called it the rational method for that reason, since it rests on even divisions of the circle along which the whole sky spins.",
        "It is named after Johannes Müller of Königsberg, called Regiomontanus (1436 to 1476), whose Tabulae directionum, finished in 1467 and printed in 1490, gave astrologers ready tables for it. Historians trace the method itself to earlier astronomers in al-Andalus. Thanks to those printed tables it became the leading system of Renaissance and early modern Europe. William Lilly used it in Christian Astrology (1647), and horary astrologers who follow Lilly still use it today.",
        "Horary astrology answers a question from a chart cast for the moment it is asked: where is the lost ring, will the house sale go through. The houses carry most of the weight in that work. The person asking is the 1st house, a lost object is often the 2nd, a property is the 4th. Lilly's rules for judging such charts were written with Regiomontanus cusps in front of him. Many horary students keep his system for that reason, since changing the houses would change the answers his rules give.",
      ],
    },
    {
      id: 'placidus',
      title: 'Placidus houses',
      paras: [
        "Placidus houses divide time, degree by degree. Every degree of the zodiac has its own arc above the horizon, from the moment it rises to the moment it culminates, and its own arc below. The cusp of the 11th house is the degree that has completed one third of its arc from the Midheaven toward rising; the cusp of the 12th, two thirds. The same rule below the horizon gives the 2nd and 3rd cusps. Because each degree's arc depends on its own position, the cusps have to be found by successive approximation, which made Placidus hard to compute before printed tables and computers.",
        "Here is the idea in everyday terms. Picture each degree of the zodiac as a runner on a track that goes from the eastern horizon up to the meridian. Some runners have a long lane and some have a short one, because degrees near the north and south ends of the ecliptic spend different times above the horizon. Placidus asks, for each runner, how far along its own lane it has gone. The 12th cusp is the runner that has covered exactly one third of its lane, counting back from the horizon. Since each lane is different, the only way to find that runner is to guess, check and adjust. Successive approximation is a careful version of that guessing game.",
        "The system takes its name from Placidus de Titis (1603 to 1668), an Italian Benedictine monk and mathematician who set it out in his Primum Mobile (1657) as part of a broader method of timing events, which he believed followed Ptolemy. It became the most widely used system in the English-speaking world in the nineteenth century, largely because the cheap and popular tables of houses printed with Raphael's ephemeris were Placidus tables. Most astrology software still opens with Placidus by default.",
        "The timing method mattered to Placidus more than the houses. He was interested in primary directions, a way of timing events by turning the sky forward after birth, with each degree of turning standing for about a year of life. In that method, the time a planet takes to move from one point in the sky to another is the heart of the matter. Dividing each degree's own arc of time fit his timing method neatly. The houses came along with it, and in the end they outlived the timing method in popular use.",
        "Placidus has one famous weakness. Near and beyond the polar circles, some degrees of the zodiac never rise or never set on certain days. Those degrees have no arc to divide, and the system has no answer. Charts for births in northern Scandinavia, Alaska or the far south need another system at such times. Astronomads uses Placidus as its main system and switches to whole sign houses when Placidus has no answer.",
        "The trouble starts a little before the polar circle itself. As the latitude climbs past about 60 degrees, Placidus houses get very lopsided. A single house can span more than 50 degrees of the zodiac while its neighbor covers fewer than 13. Two or three cusps can bunch into one sign. The math still works there, but the result can look strange, and astrologers working with births in the far north often check a second system beside it.",
      ],
    },
    {
      id: 'koch',
      title: 'Koch houses',
      paras: [
        "Koch houses also divide time, using a single arc for all the intermediate cusps: the arc of the Midheaven degree, as seen from the birthplace. Its time from rising to culmination is divided into thirds, and each third is turned into a rising degree. Supporters call it the birthplace system, because it ties every cusp to the horizon of the place of birth.",
        "Put simply, Koch asks one question: how long ago did the Midheaven degree rise? Say it rose six hours before birth. Then the method steps back through that span in thirds. The degree that was rising two hours after the Midheaven degree rose becomes one cusp, and the degree rising four hours after becomes the next. Every cusp is a degree that was once on the eastern horizon of the birthplace. That is the sense of the name, and it is why Koch cusps can move a good deal when the birthplace moves north or south.",
        "It was developed by the German astrologer Walter Koch (1895 to 1970) and published in tables of houses in 1971, shortly after his death. It spread quickly in Germany and among psychological astrologers in the English-speaking world in the 1970s and 1980s. Like Placidus, it fails near the poles at some times of day, since the Midheaven degree itself may never rise.",
        "Koch and Placidus usually give close results in middle latitudes, often within a few degrees of each other. The gap grows as you move north or south. At 55 or 60 degrees of latitude, a planet can easily sit in one house in Koch and the next in Placidus. Many astrologers who switched to Koch in the 1970s said its cusps fit their clients' life events better. Others found the reverse. Neither camp ran a test that settled the matter.",
      ],
    },
    {
      id: 'morinus-and-meridian',
      title: 'Morinus and Meridian houses',
      paras: [
        "Two further systems divide the equator into twelve equal parts starting from the Midheaven's right ascension and ignore the horizon altogether. The Meridian system, also called axial rotation, carries each part to the ecliptic along the hour circles that run through the celestial poles. The Morinus system carries each part along circles through the poles of the ecliptic instead. In both, the first cusp lands near the Ascendant but rarely on it, and in Morinus the tenth cusp also differs slightly from the Midheaven.",
        "These two systems give the same cusps at every latitude for the same sidereal time. A birth at noon in Singapore and a birth at noon in Reykjavik, with the same Midheaven, would share every Meridian cusp. That makes them very different from the other systems, which all bend with the local horizon. It also means the Ascendant has to be read as a separate point, since it moves with latitude while the cusps stay put.",
        "Morinus houses are named after Jean-Baptiste Morin (1583 to 1656), the French mathematician and royal astrologer whose Astrologia Gallica appeared after his death in 1661. Both systems give houses of nearly equal size at every latitude, which appeals to astrologers working with births in the far north. Their critics reply that a house system which leaves out the local horizon has lost the main reason houses differ from signs.",
        "Morin himself was a sharp critic of other methods and wrote at great length about how to judge a chart. His own book, though, used Regiomontanus houses for most of its examples. The system named after him came from his writing on the geometry of the sphere, and later astrologers turned it into a working house system.",
      ],
    },
    {
      id: 'why-they-disagree',
      title: 'Why the systems disagree, and where',
      paras: [
        "At the equator, most quadrant systems give very similar cusps, because the horizon stands upright and the different ways of cutting the sphere nearly coincide. Move toward the poles and the horizon tilts more and more against the ecliptic. Some signs rise very quickly and others very slowly, and the quadrants between the angles become unequal. Each system shares out that inequality in its own way, so the intermediate cusps drift apart.",
        "Astrologers have names for the fast and slow risers. In the Northern Hemisphere, the signs from Capricorn through Gemini rise quickly and are called signs of short ascension. The signs from Cancer through Sagittarius rise slowly and are called signs of long ascension. In the Southern Hemisphere the two groups swap. At 50 degrees north, a sign like Pisces can cross the eastern horizon in under an hour, while Virgo or Libra takes close to three. Any system that respects the horizon has to share out that uneven flow.",
        "The table below shows how much. It gives the size of each Placidus house, in degrees of the zodiac, for the same moment with 0 degrees of Aries on the Midheaven, at the equator, at 40 degrees north (Madrid, New York or Beijing) and at 60 degrees north (Oslo, Helsinki or Anchorage). At the equator the houses stay within a couple of degrees of 30. At 60 degrees north some houses shrink below 13 degrees while others swell past 50.",
        "Unequal houses produce interceptions. When a house is wider than a sign, a whole sign can sit inside it without touching either cusp; that sign is said to be intercepted, and the opposite sign is intercepted in the opposite house. Meanwhile, narrow houses can share a sign, so the same sign appears on two cusps in a row. Interceptions are common in quadrant systems at high latitudes and never happen in equal or whole sign houses.",
        "An example shows how an interception looks on paper. Say the 1st cusp is at 20 degrees of Aquarius and the 2nd cusp at 5 degrees of Aries, a house 45 degrees wide. All of Pisces sits inside the 1st house, touching neither cusp. Pisces is intercepted in the 1st, and Virgo, across the wheel, is intercepted in the 7th. A reader then has to decide how the ruler of an intercepted sign joins in. Some astrologers say intercepted signs act with a delay, as if the person grows into them over time. Others treat them like any other sign in the house. The idea is modern, and the older sources say little about it.",
      ],
      figure: 'house-sizes',
    },
    {
      id: 'compare-your-chart',
      title: 'Compare the systems on your own chart',
      paras: [
        "The fastest way to understand the systems is to watch them work on a real chart. The tool below computes all ten systems for your birth time and place and shows each cusp and the house of every planet. Planets that change house between systems are highlighted. Most of the time the differences are small and fall on the planets near a cusp; at high latitudes they can be dramatic.",
        "Every calculation is checked in our tests against Swiss Ephemeris, the standard library in professional astrology software, to within 0.05 degrees at four places from the equator to 60 degrees north.",
        "A good way to use the tool is to start with your Sun and Moon. See whether they keep the same house number across all ten systems. Then look at the planets that do change. Note how far each sits from the nearest cusp in your usual system. A planet that moves house in only one or two systems sits near the edge in most of them, and it likely carries something of both houses. A planet that moves in half the systems sits right on a cusp, and its meaning is shared between the two houses in almost equal parts.",
        "If you were born far from the equator, try changing only the latitude in your mind. Births near 30 degrees will show most systems in close agreement. Births near 55 or 60 degrees will show cusps spread across many degrees, and the planets will shuffle more. That spread is the honest result of the geometry, and it is the best reason to know more than one system.",
      ],
      figure: 'house-compare',
    },
    {
      id: 'choosing',
      title: 'Choosing a house system',
      paras: [
        "No experiment has settled which house system is right, and astrologers who use each of them report charts that work. A practical approach is to choose a system for a reason you can state, use it consistently, and look closely whenever a key planet sits within a few degrees of a cusp, since that planet may belong to either house.",
        "Some reasons are historical: whole sign houses for those who work with Hellenistic methods, Regiomontanus for horary astrology in the style of Lilly, Placidus for those trained in the modern English tradition. Some are practical: equal or whole sign houses for births at high latitudes, where quadrant systems break down. Some are philosophical: a time-based system if you think houses should follow the daily motion of the planets, a space-based one if you think they should map the sky around the observer.",
        "A middle path, followed by many astrologers, is to read the chart with whole sign houses for topics and rulerships, and to treat the four angles and the quadrant cusps as additional sensitive points. A planet close to the Midheaven is prominent in every system, whatever house it is assigned to.",
        "Many traditional astrologers also follow a cusp rule. A planet within about five degrees before the next cusp is read as already in the next house. So a planet at 14 degrees of Leo, with the 11th cusp at 17 degrees of Leo, would be read as an 11th house planet even though it sits in the 10th by strict counting. The rule shows up in medieval and early modern texts, and Lilly used a version of it. It is one more way of saying that the lines between houses are soft at the edges.",
        "One test any reader can run is a life review. Take a few big events from your own past, such as a move, a new job or a marriage, and check which houses the transiting planets crossed at the time. Do this with two systems side by side. Many astrologers say one system lines up better for their own chart. That is a personal test, and it proves nothing for anyone else, but it gives you a reason of your own for the choice you make.",
        "Whatever you pick, write it down in your notes and keep it. If you change systems halfway through a client's reading, a planet can jump houses and the story you told an hour ago stops making sense. The same goes for forecasts. A transit through your 10th house in Placidus might be a transit through your 9th in whole sign houses, so a forecast made in one system has to be checked in the same system.",
      ],
      list: {
        title: 'Good habits with any system',
        items: [
          'Check the birth time source: the Ascendant moves about one degree every four minutes',
          'Watch planets within three degrees of a cusp; they speak for both houses',
          'Count hemispheres and quadrants from the angles, which every system shares',
          'For births beyond about 60° latitude, compare a quadrant system with whole sign houses',
          'Keep one system for a client’s chart and its forecasts, so the results stay comparable',
        ],
      },
    },
  ],
  faq: [
    {
      q: 'Which house system is the most accurate?',
      a: 'No study has shown one system to be more accurate than the others. Each is a different, coherent way of dividing the sky. Placidus is the most common in modern Western astrology, whole sign houses are the oldest and the standard in Indian astrology, and Koch and Regiomontanus have strong followings. Choose one for a reason and use it consistently.',
    },
    {
      q: 'Which house system does Astronomads use?',
      a: 'Our birth charts use Placidus houses. Near and beyond the polar circles, where Placidus has no answer at some times of day, we switch to whole sign houses and say so on the chart. The comparison tool in this article shows all ten systems for your own chart.',
    },
    {
      q: 'Why did my planet change house when I changed systems?',
      a: 'The systems agree on the Ascendant and differ on the other cusps. A planet a few degrees from a cusp can fall on either side depending on the system. Such a planet carries the meaning of both houses, with extra weight on the one it sits in under your chosen system.',
    },
    {
      q: 'What is an intercepted sign?',
      a: 'In a quadrant system, a house can be wider than 30 degrees and hold a whole sign without either cusp falling in it. That sign is intercepted. The opposite sign is intercepted in the opposite house. Interceptions are common for births far from the equator and never occur in equal or whole sign houses.',
    },
    {
      q: 'Why does Placidus fail near the poles?',
      a: 'Placidus divides each degree’s arc of time above and below the horizon. Beyond about 66 degrees of latitude, some degrees of the zodiac never rise or never set on certain days, so they have no arc to divide and the method has no answer. Koch has the same limit. The ecliptic-based systems work everywhere.',
    },
    {
      q: 'Is the Midheaven always the cusp of the 10th house?',
      a: 'In the quadrant systems, such as Placidus, Koch, Regiomontanus, Campanus, Porphyry and Alcabitius, it is. In equal and whole sign houses, the Midheaven floats and usually falls in the 9th, 10th or 11th house. Many astrologers using those systems read the Midheaven as a separate sensitive point.',
    },
    {
      q: 'Do house systems change my signs or aspects?',
      a: 'No house system changes the sign of any planet or the aspects between planets. Those come from the planets’ positions in the zodiac. House systems only change the house cusps, and so which house each planet occupies.',
    },
    {
      q: 'Which house system is best for horary astrology?',
      a: 'Many horary astrologers use Regiomontanus, the system William Lilly used in Christian Astrology (1647), because their techniques were developed with it. Others use whole sign houses following the older Hellenistic and medieval sources. Consistency with the methods you study matters more than the system itself.',
    },
    {
      q: 'What is the easiest house system to work out by hand?',
      a: 'Whole sign houses. You only need the sign of the Ascendant: that sign is the 1st house and the rest follow in order. Equal houses are almost as easy, since you add 30 degrees to the Ascendant eleven times. Porphyry needs the Midheaven too, and then a little division to split each quadrant into thirds.',
    },
  ],
  sources: [
    'Claudius Ptolemy, Tetrabiblos, 2nd century CE, translated by F. E. Robbins (Loeb Classical Library, 1940).',
    'Vettius Valens, Anthology, 2nd century CE.',
    'Porphyry of Tyre, Introduction to the Tetrabiblos, 3rd century CE.',
    'Johannes Regiomontanus, Tabulae directionum (completed 1467, printed 1490).',
    'Placidus de Titis, Primum Mobile (1657).',
    'William Lilly, Christian Astrology (1647).',
    'Jean-Baptiste Morin, Astrologia Gallica (1661).',
    'Margaret E. Hone, The Modern Text-Book of Astrology (1951).',
    'Walter Koch and Elisabeth Schaeck, Häusertabellen des Geburtsortes (1971).',
    'J. D. North, Horoscopes and History (Warburg Institute, 1986), the standard history of house division.',
    'James Herschel Holden, A History of Horoscopic Astrology (1996).',
    'Robert Hand, Whole Sign Houses: The Oldest House System (2000).',
    'Astrodienst, Swiss Ephemeris documentation, house systems chapter, used here to check every calculation.',
  ],
};
