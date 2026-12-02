import type { ToolGuide } from '../types';

export const GUIDE: ToolGuide = {
  slug: "elements",
  title: "Dominant Element Calculator: Your Element and Mode Balance",
  description: "Find your dominant element and mode from your birth chart. See fire, earth, air and water scores, your missing element and your signature sign for free.",
  h1: "Your dominant element",
  lead: "Your birth chart has its own mix of fire, earth, air and water. Enter your birth details to see your element and mode balance and the sign that sums it up.",
  sections: [
    {
      id: "what-a-dominant-element-means",
      title: "What a dominant element means",
      paras: [
        "Astrology sorts the twelve signs into four elements: fire, earth, air and water. Each element is a basic style of energy. Fire is warm and eager, earth is steady and practical, air is curious and social, and water is feeling and intuitive. Your dominant element is the one that shows up most strongly once you add up where your planets and key points sit in your birth chart.",
        "Most people know the element of their Sun sign, yet a chart holds many more points than the Sun. A Gemini Sun is an air sign, but if the Moon, rising sign and several planets sit in earth signs, the chart as a whole leans earth. That person may love ideas like any Gemini while living a calm, hands on life. The element count shows the overall tone of a chart in one simple picture.",
        "Our tool also counts the modes, which describe how a sign uses its energy. Cardinal signs start things, fixed signs keep things going and mutable signs adapt to change. Element and mode together give each sign its character, so the tool combines your leading element and leading mode into a single signature sign. That sign often feels familiar, even when it holds none of your planets.",
        "A good way to picture the count is a kitchen. Your Sun sign is the main dish on the menu. The element balance is the whole pantry: what you keep on hand, what you reach for without thinking, and what you always forget to buy. Two people can cook the same main dish and still run very different kitchens. The calculator opens the pantry door so you can see what is on the shelves.",
      ],
    },
    {
      id: "how-we-calculate-your-dominant-element",
      title: "How we calculate your dominant element",
      paras: [
        "The calculator builds your chart from your birth date, plus a time and city if you have them. We compute the true positions of the Sun, Moon and planets for that moment with the astronomy-engine library, and with a birth time we also find your rising sign. Then we score each point by the element and the mode of the sign it sits in, and add up the totals.",
        "The Sun, the Moon and the Ascendant are the most personal points in a chart, so each scores 2 points. Every other planet, from Mercury out to Pluto, scores 1 point. With a birth time the total comes to 14 points. Without one the Ascendant drops out and the total is 12. Your result shows the totals for each element and each mode as bars, along with the symbols of the planets that sit in each element. An element with no planets reads \"Nothing here\" beside its bar.",
        "We keep the scoring simple on purpose. Some astrologers add extra points for chart rulers or for planets near the angles, and those systems can shift the totals a little. A clear count with fixed weights is easy to check by hand, and it gives the same answer every time. If two elements score close to each other, read both readings, since your chart likely draws on both styles.",
        "Ties follow a fixed order. When two elements share the top score, the tool names the one that comes first in the order fire, earth, air, water. When two modes tie, it names the first in the order cardinal, fixed, mutable. The bars always show the real numbers, so a tie is easy to spot. If you see one, treat both as your leading styles and read the signature sign for each pairing.",
      ],
      list: {
        title: "How each point scores",
        items: [
          "Sun: 2 points",
          "Moon: 2 points",
          "Ascendant: 2 points, with a birth time",
          "Mercury, Venus and Mars: 1 point each",
          "Jupiter and Saturn: 1 point each",
          "Uranus, Neptune and Pluto: 1 point each",
          "Total: 14 points with a birth time, 12 without",
        ],
      },
    },
    {
      id: "dominant-element-worked-example",
      title: "A dominant element worked example, step by step",
      paras: [
        "Here is a full count for an example chart with a known birth time. The Sun is in Gemini and the Moon is in Taurus, with Virgo rising. Mercury and Jupiter sit in Gemini, Venus in Cancer and Mars in Leo. Saturn, Uranus and Neptune all sit in Capricorn, and Pluto sits in Scorpio. That is eleven points in all: the Sun, the Moon, the Ascendant and eight planets.",
        "Now add the scores. Earth gets 2 for the Taurus Moon, 2 for the Virgo Ascendant, and 1 each for Saturn, Uranus and Neptune in Capricorn, which makes 7. Air gets 2 for the Gemini Sun plus 1 each for Mercury and Jupiter, which makes 4. Water gets 1 for Venus in Cancer and 1 for Pluto in Scorpio, which makes 2. Fire gets 1 for Mars in Leo. The four totals add up to 14, as they should.",
        "The modes come from the same signs. Gemini and Virgo are mutable, so the Sun, Mercury, Jupiter and the Ascendant give mutable 6 points. Taurus, Leo and Scorpio are fixed, so the Moon, Mars and Pluto give fixed 4. Cancer and Capricorn are cardinal, so Venus, Saturn, Uranus and Neptune give cardinal 4. The result reads mostly earth, mostly mutable, and earth with mutable meets in Virgo. This Gemini Sun has a Virgo signature.",
        "The rest of the result follows. Fire holds only 1 point, so a \"Little fire\" reading appears. Active signs, fire and air, hold 5 points, while receptive signs, earth and water, hold 9. The gap is more than 1 point, so the polarity reads more receptive than active. In plain terms, this is a talker with a practical core, who likes ideas best when they turn into a plan, a list or a finished task.",
        "Now remove the birth time. The Virgo Ascendant drops out, and earth falls to 5 out of 12. Earth still leads, yet the modes change a lot. Mutable falls to 4, which ties it with cardinal 4 and fixed 4. A three way tie goes to cardinal, the first in the order, so the signature becomes Capricorn instead of Virgo. This is a clear case where one missing time changes the summary sign. When your modes sit this close, read all the signature signs that could apply.",
      ],
    },
    {
      id: "the-four-elements-in-your-chart",
      title: "The four elements as your dominant element",
      paras: [
        "Fire covers Aries, Leo and Sagittarius. A fire dominant chart runs on enthusiasm and courage. These people act fast, inspire others and love a challenge, and they may need to watch for burnout. Earth covers Taurus, Virgo and Capricorn. An earth dominant chart is patient and reliable, good with money, bodies, tools and time. Earth people build things that last, and they may need to practice letting go of control.",
        "Air covers Gemini, Libra and Aquarius. An air dominant chart lives through ideas, words and people. Air people make connections, see many sides of a question and stay curious for life, and they may need reminders to rest the mind. Water covers Cancer, Scorpio and Pisces. A water dominant chart feels deeply and reads moods with ease. Water people offer empathy and loyalty, and they may need firm boundaries to protect their energy.",
        "An element that leads by a wide margin tends to color everything, from your hobbies to your first reaction in a crisis. A more even spread usually means you can switch styles depending on the situation. Neither pattern is better. The point is to know your natural setting so you can lean on it and notice when you need help from another element.",
        "Picture four people stuck at an airport after a canceled flight. The fire person is already at the desk asking for the next seat out. The earth person checks the hotel list and finds a room before they sell out. The air person has made friends with the family in the next row and learned about a faster route. The water person notices the child who is scared and offers a snack. Your dominant element is the role you fall into first.",
        "Size matters too. On a 14 point count, a lead of 6 or more points over the next element is strong, and it will likely show in your daily habits. A lead of 1 or 2 points is mild, and you may see both styles in equal measure. If your top element holds only 4 or 5 points, your chart is well spread, and context decides which style comes out.",
      ],
      list: {
        title: "Each element in a few words",
        items: [
          "Fire: courage and drive",
          "Earth: patience and practical skill",
          "Air: ideas and connection",
          "Water: feeling and intuition",
        ],
      },
    },
    {
      id: "dominant-element-and-mode",
      title: "Dominant element and mode: cardinal, fixed and mutable",
      paras: [
        "The modes describe what a sign does with its element. Cardinal signs, Aries, Cancer, Libra and Capricorn, begin each season of the year, and they love to start and lead. Fixed signs, Taurus, Leo, Scorpio and Aquarius, fall in the middle of each season, and they hold steady and see things through. Mutable signs, Gemini, Virgo, Sagittarius and Pisces, close each season, and they adapt and get ready for what comes next.",
        "A cardinal dominant chart likes momentum. These people may start many projects and feel restless when life stands still. A fixed dominant chart has staying power and loyalty, though it may resist change longer than it should. A mutable dominant chart is flexible and quick to learn, though it may scatter its energy or find it hard to commit. Your result names your dominant mode with a reading.",
        "Element and mode often tell different stories. An earth dominant chart with a cardinal lead tends to set goals and climb, like Capricorn. The same earth lead paired with a mutable lead tends to refine and improve, like Virgo. Reading the two together explains a lot about how you work and why you tend to start, finish or adjust things the way you do.",
        "Think about a group project. The cardinal person writes the first plan and sets the meeting. The fixed person keeps showing up week after week and makes sure the work gets done. The mutable person changes the plan when the brief changes and helps everyone adjust. A team with all three moves well. If your chart is light in one mode, you will often find yourself drawn to people who carry it.",
        "Modes also show up in small daily choices. A cardinal chart may sign up for the class before checking the schedule. A fixed chart may order the same meal at the same cafe for years and feel happy about it. A mutable chart may read the whole menu, ask the server, then change the order twice. None of these is wrong. The mode bars help you see which habit is yours.",
      ],
    },
    {
      id: "missing-or-weak-element",
      title: "A missing or weak element next to your dominant element",
      paras: [
        "Your result points out any element with 0 or 1 points as a light element, with a \"Little\" reading for each one. It does the same for any mode with 0 or 1 points. A missing element is quite common. With ten bodies and the Ascendant spread across twelve signs, and the slow outer planets often bunched together, many charts leave out one element entirely. It means that style of energy comes less naturally, and you may notice it most in moments that call for it.",
        "People with a missing element often grow strong in it through effort, because it feels like something to learn. Someone with no earth may become very organized on purpose, and someone with no water may become a careful listener. Astrologers also notice that people often seek out friends and partners who carry the element they lack. A fire heavy person with no earth may feel calmer around an earthy partner who brings routines and patience.",
        "Use a weak element as a gentle invitation. If air is low, try writing your thoughts down or talking problems through. If water is low, give yourself time to notice how you feel before acting. If fire is low, schedule something exciting. If earth is low, build one simple routine and keep it for a month. Small habits can bring an element into your life without changing who you are.",
        "Here is a second example. A chart has the Sun, Mercury and Venus in Leo, the Moon and Mars in Sagittarius, and Libra rising. Jupiter and Saturn sit in Gemini, Uranus and Neptune in Aquarius, and Pluto in Sagittarius. Fire scores 2 plus 1 plus 1 for the Leo points, 2 for the Moon, 1 for Mars and 1 for Pluto, which makes 8. Air scores 2 for the Ascendant plus 1 each for Jupiter, Saturn, Uranus and Neptune, which makes 6. Earth and water both score 0, and each gets a \"Little\" reading.",
        "That chart is all reach and no anchor. It is full of energy and ideas, and it may have trouble with sleep, money or slow, careful tasks. The person behind it might keep a paper planner, cook at home on Sundays or take long baths, almost without knowing why. Those habits are earth and water being added by hand, and they often work very well.",
      ],
    },
    {
      id: "your-signature-sign",
      title: "Your signature sign from your dominant element and mode",
      paras: [
        "Each of the twelve signs is a unique pairing of one element and one mode. Fire and cardinal make Aries, earth and fixed make Taurus, and so on around the wheel. Your signature sign is the sign that matches your leading element plus your leading mode. It acts like a summary of your whole chart's tone, and many people find it explains a side of themselves that their Sun sign misses.",
        "Your signature sign may hold none of your planets at all, and that is fine. It shows the flavor your chart carries when you add every point together. A Pisces Sun with a chart full of earth and fixed signs has a Taurus signature, which may explain a love of comfort and physical skill that the dreamy Pisces image leaves out. Read the signature reading in your result along with the zodiac page for that sign.",
        "Sometimes the signature sign is also your Sun, Moon or rising sign. When that happens, the sign is doubled in your life, and its themes will feel very strong. A Leo Sun with a Leo signature is Leo through and through. When the signature is a sign with no planets, it often describes how others see your overall style, even if you never thought of yourself that way.",
        "The second example above, with fire 8 and air 6, shows how a tie works. The Leo Sun, Mercury and Venus give fixed 4 points, and Uranus and Neptune in Aquarius add 2, so fixed reaches 6. The Sagittarius Moon, Mars and Pluto give mutable 4, and Jupiter and Saturn in Gemini add 2, so mutable also reaches 6. Cardinal holds only the 2 points of the Libra Ascendant. Fixed comes first in the order, so it leads, and fire with fixed meets in Leo. That chart has a Leo signature to match its Leo Sun, and the result button links to the Leo page for a longer read. With mutable as the lead it would read Sagittarius, so this person may want to read both pages.",
      ],
      list: {
        title: "Element and mode pairs",
        items: [
          "Fire and cardinal: Aries",
          "Earth and fixed: Taurus",
          "Air and mutable: Gemini",
          "Water and cardinal: Cancer",
          "Fire and fixed: Leo",
          "Earth and mutable: Virgo",
          "Air and cardinal: Libra",
          "Water and fixed: Scorpio",
          "Fire and mutable: Sagittarius",
          "Earth and cardinal: Capricorn",
          "Air and fixed: Aquarius",
          "Water and mutable: Pisces",
        ],
      },
    },
    {
      id: "active-and-receptive-balance",
      title: "Active and receptive balance beyond your dominant element",
      paras: [
        "Your result also groups the elements into two sides. Fire and air signs are active: they reach outward, speak up and move toward the world. Earth and water signs are receptive: they take in, hold and respond. The balance between the two halves of your chart describes your basic direction of energy, whether you tend to push out or draw in.",
        "The tool calls the two sides even when their totals differ by 1 point or less. A gap of 2 or more points gives a reading for the side that leads. On a 14 point count, a split of 7 and 7 or 8 and 6 is close to center, and 10 and 4 is a strong lean. In the first worked example, active 5 against receptive 9 reads as more receptive.",
        "An active heavy chart often feels most alive in motion and conversation. These people may need to practice slowing down and listening. A receptive heavy chart often feels most alive in close bonds and careful craft. These people may need to practice speaking up and taking the first step. A balanced chart can do both, though it may switch between the two moods more often than others.",
        "Think of the balance as a breathing rhythm. Active energy is the breath out and receptive energy is the breath in, and you need both to feel well. If your score leans one way, the weaker side is where a small daily habit can make a big difference, such as a short walk for a receptive chart or a few calm minutes of journaling for an active one.",
      ],
    },
    {
      id: "dominant-element-in-love-and-at-work",
      title: "Your dominant element in love and at work",
      paras: [
        "In love, elements describe how you like to connect. Fire wants fun and shared adventure, earth wants loyalty you can see and touch, air wants great conversation and space, and water wants emotional depth and closeness. Partners with the same dominant element often feel instantly at home together. Partners with different elements can balance each other well, as long as each respects the other's style.",
        "Fire and air tend to get along easily, since both are active and love movement. Earth and water also pair well, since both are receptive and like stability and closeness. Fire with earth, or air with water, may need more patience at first. Our Compatibility page compares two full charts and shows how your planets link, which goes deeper than a simple element match.",
        "Here is how it can look at home. An air dominant partner wants to talk about a problem the moment it comes up. A water dominant partner wants to feel it first, maybe for a day, before any words come. Neither is wrong. If both know their counts, the air partner can wait for the evening and the water partner can promise a talk at a set time. A small plan like that saves many arguments.",
        "At work, your dominant element points to the kind of tasks that energize you. Fire charts enjoy leading and launching new things. Earth charts like to build and manage, and they like seeing a result they can touch. Air charts shine in writing, teaching, planning or connecting people. Water charts do well in caring roles and creative work, and anywhere reading people matters.",
        "Your light element at work is worth a look as well. A chart with little earth may hate filling in forms, so a checklist or a shared calendar helps. A chart with little air may find meetings draining, so notes sent ahead of time can help. A chart with little fire may wait too long to ask for a raise, and a chart with little water may miss how a coworker feels. Naming the gap is the first step to covering it.",
      ],
    },
    {
      id: "dominant-element-mix-ups",
      title: "Dominant element mix ups and birth time accuracy",
      paras: [
        "The most common mix up is assuming your Sun's element is your dominant element. The Sun counts for a lot, 2 points out of 12 or 14, yet the rest of the chart can easily outweigh it. Another is reading the outer planets too personally. Uranus, Neptune and Pluto stay in one sign for many years, so everyone born in the same stretch shares their elements. That is why they score just 1 point each.",
        "Birth time matters too. Without a time the Ascendant drops out, which removes 2 points, and on a day when the Moon changed signs its element may be uncertain. With a time and city the count is complete. If you have only a rough time, check whether your rising sign is likely to change across your possible window, using the timeline in our Rising Sign Calculator.",
        "A third mix up is reading a score of 1 as a strong presence. One point usually means a single slow planet, such as Neptune, sits in that element. Since many people your age share that placement, it tells you more about your generation than about you. The tool flags an element with 0 or 1 points as light for this reason. On the other side, a score of 2 from the Moon alone is a real, personal link to that element.",
        "People also compare scores across charts with and without a time. A total of 5 earth out of 12 and 5 earth out of 14 are close, yet they sit on different scales. Compare each bar to the full total shown in the result head. Last, avoid using the count as a label for life. Your chart is the starting point, and the habits you build can bring any element forward.",
      ],
      list: {
        title: "Quick points to remember",
        items: [
          "Your Sun element is one part of the count.",
          "A missing element is common.",
          "Outer planets are shared by whole generations.",
          "The signature sign may hold none of your planets.",
          "A birth time adds the Ascendant's 2 points.",
          "Close scores mean you draw on both elements.",
          "Ties go to the first element or mode in the list order.",
        ],
      },
    },
    {
      id: "what-to-explore-after-your-dominant-element",
      title: "What to explore after your dominant element",
      paras: [
        "Your element balance is a wide angle view of your chart. To zoom in, open your free birth chart and see which planets carry each element and which houses they fall in. The Big Three Calculator shows how your Sun, Moon and rising elements blend, which often explains the strongest themes in your element count. The Chart Ruler Calculator adds the planet that steers the whole mix.",
        "The zodiac sign pages are the best next read for your signature sign and for each sign in your leading element. For relationships, the Compatibility page compares your chart with someone else's. The Today page shows the daily sky, so you can notice how you feel when the Moon passes through your strong or missing element over the course of a month.",
        "A simple test makes the count personal. For one month, jot down your mood each day next to the Moon's sign from the Today page. Many people find that the days when the Moon is in their light element feel a little off, and the days when it is in their dominant element feel easy. After four weeks you will have your own proof, written in your own words.",
      ],
      list: {
        title: "Next steps on Astronomads",
        items: [
          "Free birth chart",
          "Big Three Calculator",
          "Chart Ruler Calculator",
          "Zodiac sign pages, starting with your signature sign",
          "Compatibility",
          "Today, your daily horoscope",
        ],
      },
    },
  ],
  faq: [
    {
      q: "What is my dominant element in astrology?",
      a: "Your dominant element is the element of fire, earth, air or water that scores highest when you count where your Sun, Moon, Ascendant and planets sit. It describes the overall tone of your chart, which may differ from your Sun sign's element. Our calculator scores each point and shows the full balance as bars.",
    },
    {
      q: "How is the dominant element calculated?",
      a: "We score the Sun, Moon and Ascendant at 2 points each, since they are the most personal points, and every planet from Mercury to Pluto at 1 point. That gives 14 points with a birth time and 12 without one. Each point goes to the element and the mode of the sign it sits in, and the highest total leads.",
    },
    {
      q: "What does it mean to have a missing element?",
      a: "A missing element means none of your counted points sit in its signs. It is common and it is no flaw. It points to a style that comes less naturally, which many people build on purpose through habits or find in friends and partners. The reading in your result suggests simple ways to bring that element into daily life.",
    },
    {
      q: "What is a signature sign?",
      a: "Your signature sign is the one sign that matches your leading element and your leading mode. For example, a chart led by water and fixed signs has a Scorpio signature. It sums up the tone of your whole chart and can feel familiar even when it holds none of your planets. The zodiac page for that sign is a good next read.",
    },
    {
      q: "What are modes in astrology?",
      a: "Modes, also called modalities or qualities, describe how a sign acts. Cardinal signs start things and lead. Fixed signs hold steady and keep going. Mutable signs adapt and prepare for change. Each element has one sign in each mode, which is how the twelve signs come about. Your result shows your mode totals next to your element totals.",
    },
    {
      q: "What do active and receptive mean?",
      a: "Fire and air signs are called active, since they reach outward with action and words. Earth and water signs are called receptive, since they take in, hold and respond. The balance between the two shows your basic direction of energy. When the two sides differ by 1 point or less, the tool calls them even.",
    },
    {
      q: "Do I need a birth time for this tool?",
      a: "A time makes the count complete. Without one, the Ascendant drops out and the total becomes 12 points, and the Moon may be uncertain on days it changed signs. The element balance is still useful without a time, since most planets stay in one sign for the whole day and give the same score.",
    },
    {
      q: "Can my dominant element differ from my Sun sign element?",
      a: "Yes, and it often does. The Sun is only 2 points of 12 or 14. If your Moon, Ascendant and several planets share another element, that element can easily lead. Many people find this explains why their Sun sign description feels only partly right, and why friends describe them in a different way.",
    },
    {
      q: "Why do Uranus, Neptune and Pluto count for less?",
      a: "They move slowly and stay in one sign for years, so millions of people born in the same stretch of years share them. They still add a layer to your chart, so each scores 1 point like the other planets, while the personal Sun, Moon and Ascendant score 2 points each.",
    },
    {
      q: "What happens when two elements tie?",
      a: "The tool names the element that comes first in the order fire, earth, air, water, and the mode that comes first in the order cardinal, fixed, mutable. The bars still show the equal scores. When you see a tie, read the reading for both elements and look up both possible signature signs.",
    },
    {
      q: "What counts as a light element?",
      a: "Any element with 0 or 1 points gets a short \"Little\" reading in your result. One point usually comes from a single planet, often a slow one shared by your whole age group, so it carries little personal weight. The same rule applies to the three modes.",
    },
    {
      q: "Why did my signature sign change when I added my birth time?",
      a: "The Ascendant adds 2 points to one element and one mode. That can be enough to break a tie or move a new element or mode to the top. If your scores were close without a time, the signature can shift to a different sign once the rising sign is counted.",
    },
  ],
};
