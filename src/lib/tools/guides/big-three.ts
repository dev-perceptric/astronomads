import type { ToolGuide } from '../types';

export const GUIDE: ToolGuide = {
  slug: "big-three",
  title: "Big Three Calculator: Find Your Sun, Moon and Rising Signs",
  description: "Enter your birth date, time and city to find your Sun, Moon and Rising signs in seconds, with a free reading for each and a share card you can download.",
  h1: "Your Big Three",
  lead: "Your Sun, Moon and Rising signs are the three pillars of your birth chart. Enter your birth details to find all of them, with a reading for each one.",
  sections: [
    {
      id: "what-the-big-three-means",
      title: "What the Big Three means in astrology",
      paras: [
        "Your Big Three are the placements most astrologers look at first: the Sun sign, the Moon sign and the rising sign. Together they give a fast and surprisingly rich sketch of a person. The Sun describes your core purpose and the kind of life that makes you feel most like yourself. The Moon describes your emotional needs, your moods and what you reach for when you feel tired or upset. The rising sign, also called the Ascendant, describes how you meet the world and how the world tends to meet you.",
        "Most people know only their Sun sign, because it is the one tied to your birthday and printed in every horoscope column. That single sign leaves a lot out. Two people born on the same day can feel very different, and the Moon and rising sign often explain why. A Leo with a Cancer Moon and Virgo rising carries the same bright heart as any Leo, yet shows it through care for others and a tidy, helpful manner. The Big Three gives you that fuller picture in one glance.",
        "Here is a simple way to hold the three in your head. Picture a house. The rising sign is the front door and the porch: what a stranger sees walking past. The Sun is the living room, where you spend your days and welcome friends. The Moon is the bedroom at the back, where you go to rest and where only the people closest to you are invited. All three belong to the same house, and each one shows a different side of it.",
        "The Big Three also change at very different speeds. The Sun spends about a month in each sign. The Moon spends about two and a half days. The rising sign changes about every two hours. That is why millions of people share your Sun sign, a much smaller group shares your Sun and Moon pair, and only people born in roughly the same place within the same couple of hours share all three with you.",
      ],
    },
    {
      id: "how-we-calculate-your-big-three",
      title: "How we calculate your Big Three",
      paras: [
        "Our Big Three Calculator starts with your birth date, time and city. We find the city's time zone and convert your local birth time to Universal Time with the full history of that zone, so past daylight saving rules and old offsets come out right. That step matters more than most people expect, because one wrong hour can move your rising sign by a whole sign.",
        "Here is an example of why. Say you were born at 7:30 in the evening in a city that was on summer time that year. A quick tool that forgets summer time would treat your birth as one hour later in Universal Time. In one hour the Ascendant moves about 15 degrees on average, which is half a sign. If your true rising sign sat at 20 degrees Scorpio, the wrong hour could push it into Sagittarius. Our time zone history avoids that slip.",
        "Next we work out where the Sun and Moon truly were at that moment using the astronomy-engine library, which computes real positions of date. Your Sun sign comes from the Sun's place along the zodiac, and your Moon sign comes from the Moon's place. The Sun moves about one degree a day, so its sign rarely depends on the hour. The Moon moves about 13 degrees a day and changes sign about every two and a half days, so its sign can hinge on the exact time.",
        "Your rising sign is the zodiac sign coming up over the eastern horizon at your birth place at your birth time. To find it we use the city's latitude and longitude along with the exact moment of birth. The rising sign moves fast, about one sign every two hours on average, so it is the part of the Big Three that needs the most accurate time.",
        "Your result then shows a tile for each sign with its exact degree, a reading for each sign, a line on what your Moon needs, a line on the first impression your rising sign gives, a reading on how your Sun and Moon elements blend, and the name of your chart ruler. At the bottom you get a share card image you can download.",
      ],
    },
    {
      id: "how-to-read-your-big-three",
      title: "How to read your Big Three result",
      paras: [
        "Start with the Sun. Read it as the story of what you are here to grow into, the qualities that light you up when life is going well. Then read the Moon as the story of what you need to feel okay. Many people find the Moon reading feels the most personal of all, because it speaks to private moods that a Sun sign horoscope tends to miss. Last, read the rising sign as your style and your first step into any new room or new chapter.",
        "Look at the degree on each tile too. Each sign runs from 0 to 29 degrees. A Sun at 2 degrees Virgo sits right at the start of Virgo, close to Leo. A Moon at 28 degrees Pisces sits right at the end of Pisces, close to Aries. Points near the edges of a sign often carry a little of the sign next door in how they feel. Points in the middle of a sign, around 10 to 20 degrees, tend to read as pure examples of it.",
        "After that, look at how the signs relate. When they share an element, such as a Sun, Moon and rising all in water signs, the personality feels strong and consistent, almost like one note played loudly. When they sit in different elements, you may feel like a blend of several people, and others may see different sides of you depending on the setting. Both patterns are normal. The goal is to see how the pieces work together in your daily life, so you can lean on each one at the right moment.",
        "Here is a worked example. Say your result reads Aries Sun at 15 degrees, Taurus Moon at 9 degrees and Libra rising at 22 degrees. The Aries Sun wants to start things and act fast. The Taurus Moon wants calm, good food and a steady routine at home. The Libra rising greets people with charm and an easy smile. A friend might see a gracious host. A coworker might see a bold self starter. A partner might see someone who needs a quiet Sunday to recharge. All three are true.",
        "The last reading names your chart ruler, the planet that rules your rising sign. For Libra rising that is Venus. For Scorpio rising it is Mars, with Pluto added in modern astrology. The chart ruler acts like the driver of your whole chart, so its sign and house add a lot to the Big Three. The Chart Ruler Calculator reads it in depth.",
      ],
    },
    {
      id: "the-twelve-signs-in-your-big-three",
      title: "The twelve signs in your Big Three",
      paras: [
        "Each sign takes on a slightly different job depending on where it sits in your Big Three. As a Sun sign it shapes your purpose. As a Moon sign it shapes your feelings and your comfort. As a rising sign it shapes your manner, your first moves and, to some degree, your look. The short guide below gives each sign in all of these roles, in our own words, so you can read your own mix and the mix of the people you love.",
        "Read the item for each of your signs, then notice the words that repeat. If your Sun item and your Moon item both talk about care, that theme is likely central for you. If they pull in opposite ways, such as freedom in one and security in the other, you have found one of the main balancing acts of your life. Neither result is better. Each one simply points to where your energy flows easily and where it takes a little effort.",
        "Try it with a real mix. Say you have a Gemini Sun, a Capricorn Moon and Cancer rising. From the list, Gemini as a Sun is a curious mind that wants to learn and share. Capricorn as a Moon keeps feelings steady through structure and duty. Cancer rising gives a gentle, watchful first impression that warms up over time. Put together, this person may seem shy at first, then turn out to be chatty and full of ideas, while keeping their own worries private and handled.",
        "The same sign can feel quite different across the three roles. Aries as a Sun may lead a team. Aries as a Moon may snap when hungry and forget it ten minutes later. Aries rising may walk fast, talk first and wear something red without thinking about it. Same sign, three different places in a life. That is why a person with only one Aries placement may relate to some Aries traits and shrug at others.",
      ],
      list: {
        title: "Each sign as Sun, Moon and rising",
        items: [
          "Aries: as a Sun, a drive to start and lead. As a Moon, quick feelings that flare and clear fast. Rising, a direct, sporty manner and a habit of walking in first.",
          "Taurus: as a Sun, a steady builder who values comfort and loyalty. As a Moon, a need for calm and familiar routines. Rising, a relaxed, grounded presence that puts people at ease.",
          "Gemini: as a Sun, a curious mind that wants to learn and share. As a Moon, feelings worked out by talking them through. Rising, a quick smile and plenty of questions.",
          "Cancer: as a Sun, a protector who builds a home wherever it goes. As a Moon, deep feelings and a strong need to belong. Rising, a gentle, watchful first impression that warms up over time.",
          "Leo: as a Sun, a warm heart that wants to create and be seen. As a Moon, a need for loyal affection and real praise. Rising, a bright, confident entrance and a memorable look.",
          "Virgo: as a Sun, a helper who improves whatever it touches. As a Moon, comfort found in order and small daily rituals. Rising, a neat, thoughtful manner and a sharp eye for detail.",
          "Libra: as a Sun, a seeker of fairness and good partnership. As a Moon, a need for peace and kind words at home. Rising, a graceful, polite style and an easy charm.",
          "Scorpio: as a Sun, intense focus and a wish for deep bonds. As a Moon, private feelings held with great loyalty. Rising, a steady gaze and a strong, magnetic presence.",
          "Sagittarius: as a Sun, an explorer chasing meaning and freedom. As a Moon, moods lifted by travel, humor, open space and big plans. Rising, a friendly, open manner and an easy laugh.",
          "Capricorn: as a Sun, a patient climber with long goals. As a Moon, feelings kept steady through structure and duty. Rising, a serious, capable look that grows warmer once trust is built.",
          "Aquarius: as a Sun, an original thinker who cares about the group. As a Moon, a need for space and honest friendship. Rising, a cool, friendly style with a touch of the unexpected.",
          "Pisces: as a Sun, a dreamer with deep empathy and imagination. As a Moon, feelings that soak up the mood of every room. Rising, a soft, open face and a gentle, flowing manner.",
        ],
      },
    },
    {
      id: "how-the-elements-blend-in-your-big-three",
      title: "How the elements blend in your Big Three",
      paras: [
        "Every sign belongs to one of four elements. Fire signs are Aries, Leo and Sagittarius. Earth signs are Taurus, Virgo and Capricorn. Air signs are Gemini, Libra and Aquarius. Water signs are Cancer, Scorpio and Pisces. Fire brings energy and courage, earth brings patience and practical skill, air brings ideas and conversation, and water brings feeling and intuition. Your result includes a reading on how the element of your Sun blends with the element of your Moon, since that pairing often describes how your goals and your feelings get along.",
        "There are ten possible Sun and Moon element pairs: four where both match, and six where they differ. Fire with fire, earth with earth, air with air and water with water make up the first group. Fire with earth, fire with air, fire with water, earth with air, earth with water and air with water make up the second. Each of the ten gets its own reading on the page, so the blend line you see speaks to your exact mix.",
        "A Sun and Moon in the same element tend to agree. What you want and what you need point the same way, which can make choices feel simple. Fire with air and earth with water are natural partners too, since one feeds the other, the way air feeds a flame and water helps a seed grow. Fire with water or air with earth asks for more give and take. These mixes can feel like an inner tug of war at first, yet many people with them become wise at holding two views at once.",
        "Here is how a mixed pair can show up. Take a Sagittarius Sun with a Cancer Moon, which is fire with water. The Sun wants to book a flight on a whim and see a new city. The Moon wants to stay near family and sleep in a familiar bed. A person with this mix may plan big trips and then feel homesick on day two. The fix is to bring a piece of home along, like a favorite pillow or a nightly call, so both sides get fed.",
        "The rising sign adds another layer. A water Sun and Moon with a fire rising may come across as bold and quick, while the inner life stays soft and deep. People who meet you for the first time see the rising sign's element first. Friends who know you well see the Sun, and the people closest to you see the Moon. If others often misread you, the element gap between your rising sign and your Moon is a good place to look for the reason.",
      ],
    },
    {
      id: "your-big-three-in-love",
      title: "Your Big Three in love and friendship",
      paras: [
        "In relationships each part of the Big Three plays its own role. The rising sign shapes attraction at first sight and the way you flirt or hold back. The Sun shows what you want to share with a partner, the goals and adventures that keep you excited together. The Moon shows what you need in order to feel safe and loved. Many long relationships rest on the Moon, because daily life together is mostly made of moods, routines and small kindnesses.",
        "A simple exercise helps. Compare your Moon sign with a partner's Moon sign and talk about what comforts each of you. A Taurus Moon may want a calm dinner at home after a hard day, while a Gemini Moon may want to call a friend and talk it out. Both are valid ways to recover. Knowing the difference turns a possible argument into a plan, and it works just as well with close friends, roommates and family members who share your home.",
        "The rising sign often explains early dating. Say you have Capricorn rising. On a first date you may seem reserved, polite and a little hard to read, even if your Sun is a warm Leo. Some people take that as a lack of interest. Knowing this, you can send a clear signal, like a direct compliment or a plan for a second date, so the warmth behind the reserve gets through.",
        "Friendships follow the same pattern. Friends who share your Sun element often share your hobbies and goals. Friends who share your Moon element often feel like family, since you rest the same way. If you have ever met someone and felt at home within an hour, check their Moon sign. There is a good chance it shares an element with yours, or sits in a friendly one.",
        "When you want to go deeper with a partner, try our Big Three Compatibility tool. It sets your three signs next to theirs and reads all nine pairings, from your Sun with their Moon to your rising with theirs.",
      ],
    },
    {
      id: "using-your-big-three-at-work-and-in-daily-life",
      title: "Using your Big Three at work and in daily life",
      paras: [
        "At work, the Sun often shows the kind of role that feels meaningful, the rising sign shows your working style and how colleagues see you, and the Moon shows the conditions you need to do your best. A Capricorn Sun may aim for responsibility and long projects. If that Capricorn has a Sagittarius Moon, it will still need some freedom and variety each week, or the job may start to feel heavy. Reading all of your Big Three gives a more honest picture than the Sun alone.",
        "Think about a job interview. The person across the table meets your rising sign first. Virgo rising may come across as prepared and careful, which suits many roles. Leo rising may come across as confident and memorable. If you know your rising sign, you can lean into its natural strengths and add a touch of your Sun's story when they ask what drives you.",
        "In daily life, your Moon sign is the best guide to self-care. Use it when you plan rest, choose how to spend a weekend, or notice a low mood creeping in. An Aquarius Moon may recharge with an afternoon alone at a museum. A Leo Moon may recharge with a dinner where friends laugh at their stories. A Virgo Moon may recharge by cleaning one drawer until it is perfect. Each of those is real rest for the right Moon.",
        "Your rising sign is a helpful guide to fresh starts, such as a new job, a move or the first day at a new school, because it describes how you naturally step into the unknown. Your Sun is the guide for long goals, the things you want to look back on with pride years from now.",
      ],
      list: {
        title: "Simple ways to use your Big Three",
        items: [
          "Plan rest around what your Moon sign enjoys.",
          "Dress and present yourself in a way that suits your rising sign.",
          "Choose long goals that match your Sun sign's purpose.",
          "Notice which sign leads when you feel stressed.",
          "Share your Big Three card with friends and compare notes.",
          "Use your rising sign's style for first meetings and interviews.",
        ],
      },
    },
    {
      id: "common-big-three-mix-ups",
      title: "Common Big Three mix ups",
      paras: [
        "The Big Three is popular online, which means a few myths travel with it. The most common one is that the rising sign is the same as the Sun sign. It only matches when you were born around sunrise, since the Sun itself sits on the eastern horizon at that hour. Another is that a Moon sign can always be found from the birthday alone. The Moon moves so fast that two people born on the same date a few hours apart can have different Moon signs.",
        "Here is how fast that can happen. Say the Moon sits at 27 degrees Aries at noon. It moves about half a degree an hour, so it reaches 30 degrees, the start of Taurus, about six hours later. A baby born at 10 in the morning has an Aries Moon. A baby born at 8 that evening in the same city has a Taurus Moon. Same birthday, different Moon sign.",
        "People also mix up the rising sign with the Midheaven, the highest point of the chart, or with the first house in general. The rising sign is the exact sign on the eastern horizon, and it begins the first house. Others assume a cusp birthday means being half of two signs. In practice the Sun was in one sign at the moment you were born, and an exact time and place settle which one it was. The Sun sign dates also shift by about a day from year to year.",
        "A last mix up is reading the Big Three as the whole chart. It is a strong start, yet there are seven more planets, twelve houses and many aspects. A person with a Pisces Sun, Moon and rising can still be very organized if Saturn is strong in their chart. Treat the Big Three as the first chapter, then read on when you want more.",
      ],
    },
    {
      id: "big-three-accuracy-and-birth-time",
      title: "Big Three accuracy and your birth time",
      paras: [
        "Your Sun sign is almost always certain from the date alone, except on the day the Sun changes signs. Your Moon sign is certain from the date on more than half of all days. Your rising sign always needs a time. The Ascendant moves about one degree every four minutes on average, so even a fifteen minute error can shift it by several degrees, and near the edge of a sign that is enough to change the sign itself.",
        "If you leave the time blank, the calculator shows your Sun and Moon only, and it warns you when the Moon changed signs during your birth day. The note gives the local time of the change, such as the Moon moving from Gemini into Cancer at 3:40 in the afternoon. Born before then, your Moon is in the first sign. Born after, it is in the second. If you know even roughly whether you were born in the morning or the evening, that may be enough to settle it.",
        "Your birth certificate, a hospital record, a baby book or a parent's memory can all help narrow down the hour. A recorded time is the best source, since memories often round to the nearest hour or half hour. A time like 6:00 or 6:30 on a family memory may be a rounded guess, so it helps to check your rising sign at a few times around it.",
        "Some signs rise faster than others. In the Northern Hemisphere, Pisces, Aries, Aquarius and Taurus rise quickly, while Virgo and Libra take much longer to clear the horizon. In the Southern Hemisphere the pattern is reversed. That means a rough birth time is more forgiving for some rising signs than for others. A person in a northern city with Libra rising may have well over two hours of leeway, while a person with Aries rising may have far less.",
        "If you are unsure, our Rising Sign Calculator shows a timeline of the whole birth day, so you can see which signs were rising across the hours you think are possible. If your whole window sits inside one sign, your rising sign is safe. If it crosses a change, read both readings and see which first impression fits how people tend to describe you.",
      ],
    },
    {
      id: "what-to-explore-after-your-big-three",
      title: "What to explore after your Big Three",
      paras: [
        "The Big Three is a doorway into the rest of your chart. Your free birth chart on Astronomads draws every planet, house and aspect, and lets you tap any point to read what it means for you. From there you can look at your Venus and Mars signs for love and drive, your chart ruler for the planet that steers your whole chart, and your dominant element for the overall tone of your personality.",
        "For day to day guidance, the Today page reads the current sky against your own chart. The zodiac sign pages go deep on each of the twelve signs, from their myths to their strengths, and make a great next read for each sign in your Big Three. To compare with someone special, the Compatibility page reads two charts together and shows where you click.",
        "A good order to explore is this. Start with the Moon Sign Calculator, since the Moon is the part most people know least about. Then open the Rising Sign Calculator to check the exact degree and the timeline of your birth day. After that, the Chart Ruler Calculator shows where the ruler of your rising sign sits. By then you will have a clear map of the core of your chart.",
      ],
      list: {
        title: "Next steps on Astronomads",
        items: [
          "Free birth chart with every planet and house",
          "Moon Sign Calculator for a deeper look at your feelings",
          "Rising Sign Calculator with a full birth day timeline",
          "Chart Ruler Calculator for the planet that rules your rising sign",
          "Venus and Mars Sign Calculator for love and drive",
          "Dominant Element and Mode for your overall balance",
          "Big Three Compatibility to compare with someone else",
          "Today, your daily horoscope",
          "Zodiac sign pages for each of your signs",
        ],
      },
    },
  ],
  faq: [
    {
      q: "What is my Big Three in astrology?",
      a: "Your Big Three are your Sun sign, Moon sign and rising sign. The Sun describes your core self and purpose, the Moon describes your emotions and needs, and the rising sign describes your outer style and first impression. Together they give a much fuller sketch of you than the Sun sign alone, and they are the usual starting point for reading a birth chart.",
    },
    {
      q: "Do I need my birth time to find my Big Three?",
      a: "You need it for the rising sign, since that sign changes about every two hours. Without a time you still get your Sun and Moon signs. The Sun is clear from the date except on a cusp day, and the Moon is clear unless it changed signs during your birth day. When it did, the calculator gives the local time of the change so you can read both options.",
    },
    {
      q: "Which of the Big Three is the most important?",
      a: "Each one matters in its own area. The Sun is often the strongest theme across a whole life, the Moon tends to rule private and family life, and the rising sign shapes first impressions and how you start things. Many astrologers also give extra weight to the planet that rules your rising sign, known as the chart ruler, which you can find with our Chart Ruler Calculator.",
    },
    {
      q: "Why does my Big Three feel different from my Sun sign horoscope?",
      a: "Sun sign horoscopes speak to everyone born in a month long stretch, so they leave out the Moon and rising sign. If your Moon or rising sits in a very different sign from your Sun, you may relate more to those signs in daily life. That is normal, and it is the main reason the Big Three has become so popular with people who want a more personal reading.",
    },
    {
      q: "Can my Sun, Moon and rising all be the same sign?",
      a: "Yes. A triple sign happens when you were born near sunrise on a day when the Moon was in the same sign as the Sun, which happens around a New Moon. It is uncommon, and people with this pattern often feel like a very clear, strong example of that sign, with its gifts and its blind spots both easy to see.",
    },
    {
      q: "Is the rising sign the same as the Ascendant?",
      a: "Yes, the two names mean the same point. The Ascendant is the exact degree of the zodiac rising over the eastern horizon at your birth, and the rising sign is the sign that degree falls in. The Rising Sign Calculator shows the exact degree along with your Midheaven.",
    },
    {
      q: "What do the degrees on each tile mean?",
      a: "Each sign spans 30 degrees, counted from 0 to 29. The degree shows how far into the sign your Sun, Moon or rising sits. A point at 1 degree has just entered its sign, and a point at 29 degrees is about to leave it. Points near either edge may feel a little like the sign next door.",
    },
    {
      q: "What is the share card in the Big Three Calculator?",
      a: "After you calculate your Big Three, the page builds a share card image with your first name, your Sun, Moon and rising signs and their degrees on a starry background. The image is 1080 by 1350 pixels, a size that fits most social feeds. You can download it and post it, send it to friends or keep it as a small keepsake.",
    },
    {
      q: "What is a chart ruler and why does the result name it?",
      a: "The chart ruler is the planet that rules your rising sign. Aries rising has Mars, Taurus rising has Venus, Cancer rising has the Moon and Leo rising has the Sun, for example. It acts like the driver of your chart, so the result names it and links to the Chart Ruler Calculator for a full reading.",
    },
    {
      q: "Why did my Moon sign change when I added my birth time?",
      a: "Without a time, the chart is set for the middle of the day. The Moon moves about half a degree an hour, so on a day when it changed signs, the noon position may land in the wrong sign. Your real birth time puts the Moon where it truly was, which can move it across the line.",
    },
    {
      q: "What if I only know my birth time roughly?",
      a: "Enter your best guess and then check the Rising Sign Calculator, which shows every sign that rose during your birth day in your city. If your whole possible window sits inside one sign, your rising sign is safe. If the window crosses a change, read both signs and see which description fits how other people tend to see you.",
    },
  ],
};
