import type { ToolGuide } from '../types';

export const GUIDE: ToolGuide = {
  slug: "saturn-return",
  title: "Saturn Return Calculator: Find Your Saturn Return Dates",
  description: "Free Saturn return calculator. Find every exact date Saturn crosses its birth degree up to age 100, with readings by your Saturn sign, house and return stage.",
  h1: "Saturn Return Calculator",
  lead: "Around age 29, and again near 58 and 88, Saturn comes back to the place it held when you were born. Find your exact dates and learn what each return asks of you.",
  sections: [
    {
      id: "what-is-a-saturn-return",
      title: "What a Saturn return is",
      paras: [
        "A Saturn return is the time when Saturn, moving through the sky, comes back to the exact degree it held in your birth chart. Saturn takes about 29.5 years to circle the zodiac, so the first return arrives somewhere between ages 27 and 30. The second comes around ages 56 to 60, and a third around ages 85 to 89. Each one marks the end of a long chapter and the start of a new one.",
        "Think of the zodiac as a clock face with one very slow hand. When you were born, Saturn stood at one spot on that face, say 15 degrees of Capricorn. Every year it creeps forward about 12 degrees, with a little backward wobble each year along the way. After roughly 29 and a half years, the slow hand is pointing at 15 degrees of Capricorn again. That moment, and the months around it, is your Saturn return.",
        "In astrology Saturn stands for structure, time, effort and the rules you live by. It is the planet of growing up. When it returns to its birth place, it tends to test the life you have built so far. Choices that fit you get stronger. Choices you made to please others, or out of fear, start to feel heavy. Many people make big decisions in these years about work, love, home and who they want to be.",
        "The Saturn return has a reputation for being hard, and it often asks a lot. Yet many people look back on it as the time they finally became themselves. It rewards honesty and patience. A Saturn return is less about loss and more about building something that will last for the next thirty years. The work you put in now becomes the ground you stand on later.",
        "A simple picture helps. Imagine a house you built in your early twenties with whatever wood was lying around. Some beams were chosen with care. Others were borrowed from parents, friends or the first job that came along. The Saturn return is the inspector who walks through and taps each beam. The strong ones ring true and stay. The weak ones get replaced, and the house you live in for the next three decades is sturdier for it.",
      ],
    },
    {
      id: "saturn-return-astronomy",
      title: "The astronomy behind the Saturn return",
      paras: [
        "Saturn is the farthest planet you can easily see without a telescope, and the slowest of the classical planets. It orbits the Sun in about 29.5 years. From Earth, it spends about two and a half years in each zodiac sign, moving roughly one degree a month on average. That slow pace is why its return is a once in a generation event.",
        "Its pace is uneven, though. Saturn's orbit is a slightly stretched circle, so it moves a little faster when it is nearer the Sun and a little slower when it is farther away. That is why its stay in one sign can run from a bit over two years to nearly three. It is also why the first return lands at about 29 for some people and closer to 30 for others, even before retrograde loops are added in.",
        "Like every planet beyond Earth, Saturn turns retrograde once a year for about four and a half months. During that time it seems to move backward against the stars, then turns direct and moves forward again. This happens because Earth, on its faster inside track, overtakes Saturn each year, which changes our angle of view. Saturn itself never reverses in its orbit. The backward motion is a trick of perspective, much like a slower car seeming to drift back as you pass it on a highway.",
        "Retrograde motion shapes the timing of your return. If the exact degree falls outside Saturn's backward loop that year, Saturn crosses it once. If the degree sits inside the loop, Saturn crosses it three times: forward, backward, then forward again. Those three passes can spread across most of a year, which is why some Saturn returns feel longer than others.",
        "Here is a worked case. Say your natal Saturn sits at 15 degrees of a sign. In your return year, Saturn reaches 15 degrees moving forward in February. It keeps going, turns retrograde at 20 degrees in late April, and slides back over 15 degrees in August. It turns direct at 14 degrees in September, then crosses 15 degrees for the last time in November. Your calculator would show three passes, about nine months apart from first to last. If your natal Saturn sat at 25 degrees instead, outside that loop, you would get one clean pass the following year.",
      ],
    },
    {
      id: "how-we-calculate-saturn-return",
      title: "How our Saturn return calculator works",
      paras: [
        "You enter your birth date, and a birth time if you know it. The calculator finds the exact degree of your natal Saturn, using true positions of date from the astronomy-engine library. It then follows Saturn forward through the sky, day by day, from your birth to your hundredth birthday, and marks every moment it lands on that degree. Each crossing is refined down to the exact date.",
        "The results are grouped into your first, second and third returns, each with one or three exact passes. The calculator also shows the season when Saturn moves through your natal Saturn sign, which often starts a year or two before the first exact date. You also see where Saturn is right now compared with your return, so you know if one is coming, happening, or behind you.",
        "Readings come from three layers: your natal Saturn sign, your natal Saturn house when you add a birth time, and the stage of the return. Together they describe what kind of lessons Saturn brings you and where in your life you will meet them. The sign tells you the style of the test, the house tells you the setting, and the stage tells you what part of life you are in when it arrives.",
        "The top of your result shows Saturn's degree at your birth, Saturn's degree today and the gap between them, measured the short way around the zodiac. Since Saturn covers about 12 degrees a year on average, you can turn that gap into a rough time. A gap of 36 degrees means your return is about three years away, or about three years behind you. A gap of 90 degrees puts you near a square, roughly seven years from a return. Your age tile does the exact math for you.",
        "Each return then gets its own timeline. The first line shows when Saturn enters your natal Saturn sign and your age that day. Next come the passes, each with your age to one decimal place, such as 29.4 or 29.9. The last line shows when Saturn moves into the next sign and your return season closes. If you were born with Saturn late in a sign, say at 27 degrees, the season can open more than two years before the first pass.",
      ],
      list: {
        title: "What your Saturn return results show",
        items: [
          "Your natal Saturn sign and degree",
          "Every exact pass of your first, second and third returns",
          "The season Saturn spends in your natal Saturn sign",
          "Where Saturn is now compared with your return",
          "Readings by your Saturn sign and house",
          "A reading for each return stage",
        ],
      },
    },
    {
      id: "saturn-return-reading-your-result",
      title: "Reading your Saturn return result",
      paras: [
        "The Right now card sorts you into one of four states. Between returns means Saturn is far from its birth place, which covers most of your life. Approaching means Saturn has entered your natal Saturn sign and the first pass is still ahead. Exact means Saturn is within one degree of your natal degree right now. Winding down means the last pass is behind you and Saturn is still in the same sign, getting ready to leave.",
        "Each state asks for something different. Approaching is the time to look around and make a plan, since the theme is building. Exact is the time to act on the choices that have become clear. Winding down is the time to settle into what you built and let the dust clear. Between returns is the long middle, when you grow the things you planted at your last return, a little at a time.",
        "Here is how one result might read. You were born with Saturn at 8 degrees of Pisces in the 7th house. Your result shows Saturn entered Pisces when you were 27.1, made one clean pass at 28.3, and left Pisces at 29.6. The sign reading talks about faith, feelings and soft boundaries. The house reading talks about partnership. Put together, the return is likely to center on a close bond, and on learning to say what you need inside it.",
      ],
    },
    {
      id: "saturn-return-stages",
      title: "Saturn return stages: first, second and third",
      paras: [
        "The first Saturn return, around ages 27 to 30, is the big step into adult life. Up to then, many choices were shaped by parents, school or the people around you. The first return asks you to keep what fits and let go of the rest. Common themes include a career change, a serious commitment or a breakup, a move, or a new sense of what you want from the decades ahead.",
        "Picture someone who went into accounting because a parent said it was safe. At 28 the job pays well and feels flat. During the first return they start a night course in design, and by 31 they have a new career that uses both skills. Or picture a couple who moved in together at 23 without much thought. At their return they either marry with clear eyes or part with respect. The return tends to turn a drift into a decision.",
        "The second Saturn return, around ages 56 to 60, is a review of the work of a lifetime. It often arrives with questions about legacy, health, retirement and what you want to pass on. People who built a solid life during the first return tend to harvest it now. For others it is a second chance to build something true to who they have become.",
        "Common second return moves include stepping back from a demanding role to mentor younger people, finally writing the book or starting the small business, downsizing a home or moving closer to family. Health often becomes a daily practice here. A regular walk, a checkup on time and a steady sleep schedule are classic Saturn habits, and they pay off for decades.",
        "The third Saturn return, around ages 85 to 89, is a time of wisdom and reflection. It invites you to look back with acceptance and to share what you have learned. Many people describe a lighter feeling at this stage, as if the long work of the earlier returns has finally paid off. Few people reach a fourth return, which would come after age 110, so our calculator stops at age 100.",
      ],
    },
    {
      id: "saturn-return-timing",
      title: "Saturn return timing and the cycle in between",
      paras: [
        "A Saturn return is more of a season than a single day. Many astrologers say it begins when Saturn enters your natal Saturn sign, peaks at the exact passes, and ends when Saturn leaves that sign. Since Saturn spends about two and a half years in a sign, the whole season can last two to three years. The exact dates are the moments of greatest pressure and clarity.",
        "Between returns, Saturn touches your natal Saturn at other key angles. Around age 7 it forms the first square, about a quarter of the way around. Around ages 14 to 15 it reaches the opposition, and around ages 21 to 22 it forms the closing square. Each of these points is a smaller checkpoint that builds toward the next return.",
        "The same pattern repeats after the first return. Around ages 36 to 37 Saturn forms a new opening square, a time when the plan you set at 29 meets its first real test. Around ages 44 to 45 comes the second opposition, often a midlife look in the mirror. Around ages 51 to 52 the closing square trims what you no longer need before the second return arrives.",
        "Knowing these points helps you see your life as a series of chapters. Things that start during a return often grow through the square, face a test at the opposition, and get trimmed at the closing square, ready for the next return. If you look back at your own life, you may spot these turning points in the years around ages 7, 14 and 21. Each one adds a layer to the structure you take into your return.",
      ],
      list: {
        title: "Key points in the Saturn cycle",
        items: [
          "Birth: Saturn at its natal degree",
          "Around age 7: the first square",
          "Around ages 14 to 15: the opposition",
          "Around ages 21 to 22: the closing square",
          "Around ages 27 to 30: the first Saturn return",
          "Around ages 36 to 37: the next opening square",
          "Around ages 44 to 45: the second opposition",
          "Around ages 51 to 52: the next closing square",
          "Around ages 56 to 60: the second Saturn return",
          "Around ages 85 to 89: the third Saturn return",
        ],
      },
    },
    {
      id: "saturn-return-by-house",
      title: "Saturn return by house",
      paras: [
        "With a birth time, your natal Saturn sits in one of the twelve houses of your chart. Since the return happens on that same degree, the house shows the area of life where your Saturn return does its main work. It is the place where you meet your hardest lessons and build your most lasting results. It is also where you can gain the most respect, from others and from yourself.",
        "Use the list below as a guide to your own return. Our calculator gives you a fuller reading for your house. If you are unsure of your birth time, read the houses on either side as well, since Saturn may sit near a house line. The house that matches what is actually happening in your life is usually the right one. Without a birth time, the calculator leaves houses out and keeps every other reading.",
        "A few examples show how the house sets the scene. With Saturn in the 2nd house, the return might bring your first real budget, a push to pay off a credit card or a raise you finally ask for. With Saturn in the 4th, it might bring buying a first home, caring for a parent or setting firm rules with family. With Saturn in the 10th, it often brings a promotion, a new title or a clear choice about the career you want to be known for.",
      ],
      list: {
        title: "Saturn return in each house",
        items: [
          "1st house: a new sense of self and how you show up",
          "2nd house: money, savings and self worth",
          "3rd house: learning, speaking up and siblings",
          "4th house: home and family roots",
          "5th house: creative work, romance and children",
          "6th house: daily routines and health",
          "7th house: commitment and partnership",
          "8th house: shared money, trust and deep change",
          "9th house: beliefs, study and long trips",
          "10th house: career and public standing",
          "11th house: friends, groups and long term goals",
          "12th house: rest, healing and letting go",
        ],
      },
    },
    {
      id: "saturn-return-signs",
      title: "Your natal Saturn sign and the Saturn return",
      paras: [
        "The sign of your natal Saturn shapes the style of your return. Saturn in a fire sign tests your courage and your faith in yourself. Saturn in an earth sign tests your practical life: work, money, health and the body. Saturn in an air sign tests your thinking and your relationships. Saturn in a water sign tests your feelings, your boundaries and your sense of safety.",
        "Saturn has a few signs where astrologers say it works with special ease. It rules Capricorn and Aquarius, and it is said to be exalted in Libra, where its sense of fairness shines. People with Saturn in these signs often find the return asks them to step up into a role they were made for. Saturn is said to be weaker in Cancer, Leo and Aries. People with Saturn there may find the return asks them to build the inner structure that their sign does less naturally, and the reward is just as real.",
        "People born within the same two or three years share a Saturn sign, so a group of friends can go through their returns around the same time. That shared timing can be a gift. Talking with others in the same season helps you see that the pressure is part of a cycle, and that it ends. Older friends who share your Saturn sign from the previous round, about 29 years earlier, can be wise guides too.",
      ],
      list: {
        title: "Saturn return by element",
        items: [
          "Fire Saturn (Aries, Leo, Sagittarius): courage and self belief",
          "Earth Saturn (Taurus, Virgo, Capricorn): work, money and health",
          "Air Saturn (Gemini, Libra, Aquarius): ideas and fair relationships",
          "Water Saturn (Cancer, Scorpio, Pisces): feelings and emotional boundaries",
        ],
      },
    },
    {
      id: "saturn-return-in-life",
      title: "Saturn return in love, work and daily life",
      paras: [
        "In love, a Saturn return often asks for clarity. Relationships built on real respect tend to deepen, and many people choose to commit in these years. Relationships that rest on habit or fear may come to an end. Either way, the return favors honest talks and clear choices over drifting. Single people often get clearer about what they want in a partner and stop settling for less.",
        "At work, Saturn rewards effort, skill and patience. A first return is a common time to change careers, go back to school, or take on real responsibility for the first time. A second return often brings a step back, a shift into teaching or advising, or a plan for the years after full time work. In both cases, Saturn favors a slow and steady climb over a quick win.",
        "In daily life, Saturn likes structure. Simple routines, a budget, regular sleep and steady exercise all help the return feel lighter. Think of Saturn as a strict coach who wants you to win. The more you work with its lessons, the more the return feels like progress and the less it feels like pressure. Small steps taken often add up faster than big leaps taken rarely.",
        "Here is one plan that works for many people. When your season opens, write down the one part of life that feels most shaky. Before the first pass, take one small fixed step on it each week, such as moving fifty dollars into savings every Friday or sending one job application every Sunday. By the last pass you will have dozens of small steps behind you, and the return will feel like a set of stairs you climbed.",
      ],
      list: {
        title: "Ways to work with your Saturn return",
        items: [
          "Name one long term goal and take a small step each week",
          "Set clear boundaries on your time",
          "Review your budget and your debts",
          "Finish old projects before you start new ones",
          "Look after sleep and the health of your body",
          "Ask for advice from someone who has been through it",
        ],
      },
    },
    {
      id: "saturn-return-mix-ups",
      title: "Common Saturn return mix ups",
      paras: [
        "The most common mix up is thinking the Saturn return happens at exactly age 29 for everyone. The real date depends on where Saturn sat in your chart and on its retrograde loops, so the first exact pass can fall anywhere from about 27 to 30. Our calculator gives your own dates instead of an average, along with every extra pass caused by retrograde motion.",
        "Another mix up is blaming every hard moment in your late twenties on Saturn. Life brings changes at every age. The return tends to bring a theme into focus, and the exact passes are the moments when it peaks. People also confuse the Saturn return with Saturn retrograde, which happens every year for everyone. The return is personal and comes only a few times in a lifetime. Retrograde loops can add extra passes to a return, so the two often overlap.",
        "A third mix up is reading only your Sun sign for the return. The Sun sign plays no part in the timing. What matters is the sign and degree of Saturn itself, which can be quite different from your Sun. A Leo Sun can have Saturn in Pisces, and a Pisces Sun can have Saturn in Leo. Always use the Saturn sign shown in your result.",
        "Some people also expect the return to end the moment the last pass is over. In practice the theme often keeps settling for months, until Saturn leaves your natal Saturn sign, and the habits you built carry on for years. Others worry that a return with three passes will be three times as hard. More passes simply give you more time to work the theme through, a bit like having three meetings on one project instead of one rushed one.",
      ],
    },
    {
      id: "saturn-return-accuracy",
      title: "Saturn return accuracy and what to explore next",
      paras: [
        "Saturn moves so slowly that your birth date alone gives very accurate return dates. Over a full day Saturn moves only a tiny fraction of a degree, so a missing birth time shifts the return dates by very little. Your birth time matters for one thing: the house of your natal Saturn. Without it, the calculator still shows your sign, every return date and the stage readings.",
        "If your Saturn sits close to a house line, even a small change in birth time can move it to the next house. In that case, read both house descriptions and see which one fits your life better. A birth certificate or hospital record is the best place to find your exact time. Some families also kept a baby book or a note in a family record with the hour.",
        "There is one more case to watch. If Saturn was near the very start or end of a sign when you were born, say at 29 degrees, your natal Saturn sign is clear, but your return season may look odd. Saturn can enter the next sign, slip back during its retrograde and then enter again, so the season may open and close more than once. The exact passes are still the dates to mark.",
        "When you have your dates, open your free birth chart to see Saturn in the context of your whole chart. The transits calculator shows what the sky is doing to your chart on any date, and the daily horoscope gives you a short daily view. Visit the zodiac sign pages to read more about your Saturn sign, and the compatibility page to see how Saturn connects with a partner's chart.",
      ],
      list: {
        title: "Where to go after your Saturn return",
        items: [
          "Free birth chart: Saturn in the context of your whole chart",
          "Transits: every planet crossing your chart on any date",
          "Solar return: the year ahead from your birthday",
          "Progressions: the slow inner timeline of your life",
          "Zodiac sign pages: your Saturn sign in depth",
        ],
      },
    },
  ],
  faq: [
    {
      q: "What age does the Saturn return happen?",
      a: "The first Saturn return happens between ages 27 and 30, the second between about 56 and 60, and the third between about 85 and 89. Saturn takes about 29.5 years to go around the zodiac, so the returns come roughly every 29 to 30 years. Your exact dates depend on your natal Saturn and on Saturn's retrograde loops.",
    },
    {
      q: "How long does a Saturn return last?",
      a: "The full season usually lasts two to three years, while Saturn moves through your natal Saturn sign. The exact passes over your natal degree are the peak moments. There can be one pass or three, and three passes can spread across most of a year. Many people feel the theme build before the first pass.",
    },
    {
      q: "Why does my Saturn return have three dates?",
      a: "Saturn turns retrograde once a year for about four and a half months. If your natal Saturn degree falls inside that year's backward loop, Saturn crosses it moving forward, then again moving backward, and a third time after it turns direct. If the degree sits outside the loop, there is only one pass.",
    },
    {
      q: "Do I need my birth time for a Saturn return?",
      a: "Your birth date is enough for accurate return dates, since Saturn moves very little in one day. A birth time adds the house of your natal Saturn, which shows the area of life where the return does its main work. Without a time, you still get your sign, every date and the stage readings.",
    },
    {
      q: "Is the Saturn return always hard?",
      a: "It often asks a lot, and many people also look back on it as a turning point they are grateful for. Saturn rewards honesty, effort and patience. Choices that fit you tend to grow stronger during the return. The parts of life that feel heavy are usually the ones ready for a change.",
    },
    {
      q: "What happens during the second Saturn return?",
      a: "The second return, around ages 56 to 60, is a review of the life you have built since your first return. Common themes include legacy, health, retirement plans and passing on what you know. It can feel like a harvest for those who built with care, and a fresh chance to reshape the years ahead.",
    },
    {
      q: "Is a Saturn return the same as Saturn retrograde?",
      a: "They are different. Saturn retrograde happens every year for everyone and lasts about four and a half months. A Saturn return is personal: it happens when Saturn reaches the degree it held in your own birth chart, only a few times in a lifetime. Retrograde loops can add extra passes to a return.",
    },
    {
      q: "When is my next Saturn return?",
      a: "Enter your birth date in the calculator above. It lists every exact pass of your first, second and third returns up to age 100, and shows where Saturn is right now compared with your return. You will see if a return is coming up, happening now, or already behind you.",
    },
    {
      q: "What does the gap in degrees mean?",
      a: "It is the distance between Saturn today and your natal Saturn, measured the short way around the zodiac. Saturn covers about 12 degrees a year on average, so divide the gap by 12 for a rough number of years. A gap of 24 degrees is about two years from a return, either ahead of you or behind you. Within one degree, your return is exact.",
    },
    {
      q: "Is my retrograde natal Saturn a problem for my return?",
      a: "A retrograde natal Saturn changes nothing about the timing. The return still happens when Saturn reaches your natal degree. Some astrologers read a retrograde natal Saturn as a person who sets rules for themselves from the inside, often stricter than anyone else would. The return can be a good time to soften those rules and keep the ones that help.",
    },
    {
      q: "Why are all my friends having their Saturn return at once?",
      a: "Saturn spends about two and a half years in each sign, so people born within the same two or three years share a Saturn sign. When Saturn comes back to that sign, the whole group enters its return season together. Friends a year or two apart often have their exact passes within months of each other.",
    },
    {
      q: "Can I plan a wedding, move or career change around my Saturn return?",
      a: "Many people do. Saturn favors choices made with care and built to last, so a commitment you have thought through fits the return well. Rushing a big step to escape pressure fits it less well. If you have the choice, use the approaching months to plan and the exact passes to act, then give the new structure time to settle.",
    },
  ],
};
