import type { AspectKind, Element } from '@/lib/astro/constants';

/**
 * Readings for the Child Portrait, written to parents and caregivers. Original Astronomads copy.
 * Sign tables: index 0 is Aries. `{n}` is replaced with the child's first name.
 */
export type ChildPoint = 'moon' | 'sun' | 'asc' | 'mercury' | 'venus' | 'mars' | 'saturn';

/** The order of the chapters. The Moon leads, since a young child lives by their needs. */
export const CHILD_ORDER: ChildPoint[] = ['moon', 'sun', 'asc', 'mercury', 'venus', 'mars', 'saturn'];

export const CHILD_CHAPTER: Record<ChildPoint, { title: string; role: string }> = {
  moon: {
    title: 'Feeling safe',
    role: 'The Moon in a child’s chart shows their needs, their moods and the comfort that works.',
  },
  sun: {
    title: 'Who they are growing into',
    role: 'The Sun is the self your child grows into, a light that shines a little brighter every year.',
  },
  asc: {
    title: 'Meeting the world',
    role: 'The Ascendant, or rising sign, is the first face your child shows to new people and new places.',
  },
  mercury: {
    title: 'Learning and talking',
    role: 'Mercury shows how your child takes in ideas, asks questions and talks.',
  },
  venus: {
    title: 'Friends and favorite things',
    role: 'Venus shows what your child loves and how they make friends.',
  },
  mars: {
    title: 'Energy, temper and play',
    role: 'Mars is your child’s engine: how they move, play, compete and get cross.',
  },
  saturn: {
    title: 'Fears and slow lessons',
    role: 'Saturn shows where your child feels unsure, and the slow lessons that turn into lasting strength.',
  },
};

export const CHILD_IN_SIGN: Record<ChildPoint, string[]> = {
  moon: [
    'Your child feels safe when they can move and act on a feeling right away. Big feelings arrive fast and leave fast, like a summer storm. A burst of anger usually means they feel stuck or slowed down. Comfort works best with action: a run around the garden or a pillow to punch. Long talks in the middle of a storm rarely help. Wait for it to pass, then name the feeling together in a few plain words. They forgive quickly, and they need to see that you forgive quickly too.',
    'Your child feels safe when life is steady and the body is comfortable. A soft blanket and the same bedtime song do more than any pep talk. Sudden changes can rattle them, even happy ones, so give a warning before plans shift. When upset, they calm down through the senses: a warm bath, a slow hug, a snack eaten together. Pushing them to hurry tends to make them dig in. Give them time and they come round on their own, steady and sweet again. Your calm presence is the thing they lean on most.',
    'Your child feels safe when they can talk about what is happening. Questions are how they settle a worry, so a flood of “why” at bedtime is often a feeling in disguise. Their mood can change quickly, and that is normal for them. Comfort through words: tell a story about a time you felt the same, or let them explain the problem out loud while you listen. A busy mind can keep them awake, so a calm routine of reading together helps. Being heard is their version of a hug.',
    'Your child feels safe close to home and close to you. They pick up the mood of a room the moment they walk in, and they may take a grown up’s worry as their own. Home rituals matter a great deal, like the family meal or the shared bed on a sick day. When hurt, they may hide in a shell for a while. Stay near, offer food or a cuddle, and let them come out in their own time. Tell them often that home is always there for them, whatever happens outside.',
    'Your child feels safe when they feel seen and loved out loud. A proud smile and a place on the fridge for their drawing fill them up. When they feel ignored, they may act up just to get your eyes back. Comfort them with warm, full attention, even for five minutes. Tears can be dramatic, and they are real. Take them seriously, then help them laugh again, since play restores them fast. Let them know your love stays the same on their worst days as on their best ones.',
    'Your child feels safe when they know what comes next. A clear plan for the day and a tidy space help them relax. Worry often shows up as a tummy ache or fussing over small details. Comfort works best through practical care: fix the broken toy together, or make a list for tomorrow. They can be hard on themselves, so tell them mistakes are how everyone learns. Small jobs that let them help you make them feel useful and calm. A steady routine is their safety blanket.',
    'Your child feels safe when the people around them get along. Arguments at home can upset them more than you might guess, even when they look calm. They like soft voices and fair rules. When upset, they want company more than space: sit with them and talk it through gently. They may hide what they feel to keep the peace, so ask kindly what they really want. Show them that loving people can disagree and still stay close.',
    'Your child feels things deeply and keeps much of it inside. Trust is everything to them, and they notice when a promise slips. They may seem calm while a big feeling grows underneath. Comfort comes from privacy and loyalty, like a calm talk in the car or a secret kept between the two of you. Avoid teasing about their feelings, since it stings for a long time. Once they trust you, they open up with surprising honesty. Tell them every feeling is welcome, even the angry ones.',
    'Your child feels safe when they have room to roam and something to look forward to. Being cooped up makes them restless and grumpy. They bounce back from sadness fast, often with a joke. Comfort them with fresh air, a walk or a plan for a fun day out. A heavy, serious talk can feel like a cage, so keep it light and honest. They need the truth told kindly, because they spot a fib quickly. A bit of adventure each week keeps their spirits high.',
    'Your child may seem older than their age, calm and a little serious. They feel safe with reliable grown ups and a sense of being capable. They might hide sadness to look strong, so watch for small signs like going silent. Comfort works best when it feels respectful: ask what they think would help, and give them a real job to do. Praise effort, since they set high bars for themselves. Remind them often that they can be small and still be loved.',
    'Your child feels safe when they are free to be a little different. They may handle feelings by thinking about them, and they sometimes step back from a fuss to watch it from a distance. Too much gushing can make them squirm. Comfort works best through friendship: talk side by side while building something, or ask what they make of it all. They care about fairness and may get upset about unfair things in the wider world. Respect their odd ideas, and they will trust you with their heart.',
    'Your child is tender and soaks up the feelings of everyone nearby. Loud places and tense voices can wear them out. They feel safe with gentle routines and plenty of time to daydream. When upset, they may drift away into a private world. Comfort them with softness: music, a story, a cuddle under a blanket or a drawing that shows what hurts. Help them tell their own feelings apart from other people’s. Their kindness is a gift, and it grows best when you protect it.',
  ],
  mercury: [
    'Your child learns by jumping in. They want to try first and read the instructions later, if ever. Their speech is quick and direct, and they may blurt out answers before the question ends. Short tasks and a bit of friendly competition keep them engaged, while long lessons lose them. Give them a race against the clock or a challenge to beat, then praise the try as much as the result. Teach patience in small doses, such as counting to five before answering, so their fast mind has a moment to check itself.',
    'Your child learns slowly and deeply. Once they know something, they know it for good. They like to handle things, so blocks, clay and real objects help ideas stick. Rushing them causes a stubborn freeze, while a calm pace lets them shine. They may speak less than other children, and what they say is often thoughtful. Give them extra time to answer and repeat lessons the same way each time. Learning in a comfortable spot, with a snack nearby, helps them settle into the work and enjoy it.',
    'Your child is a chatterbox and a born questioner. They learn fast and like to jump between topics, which can look like a short attention span. Variety keeps them happy, so switch tasks often and bring in games and word play. They may pick up jokes and new words with ease. Reading together and talking about the day build their gifts. To help them finish things, break work into small parts with a tick box for each one. Their curious mind is a joy, so feed it every day.',
    'Your child learns best when they feel safe with the teacher. A kind grown up can open their mind, and a harsh one can close it. They have a strong memory, especially for stories and family history. Learning through songs and pictures works well. They may be shy about speaking up in class, so practice at home first. Ask how a lesson made them feel as well as what they learned. A warm, homey study corner helps them focus and remember, and your company nearby helps even more.',
    'Your child learns best when they can perform. Acting out a story, giving a little talk or teaching you what they learned makes the lesson stick. They love praise and may lose heart if they feel overlooked. Their speech is warm and often loud. Big, colorful projects suit them more than worksheets. Let them show their work to the family, and clap for it. When they struggle, remind them that even stars rehearse. Their confidence grows with every chance to shine, and so does their love of learning.',
    'Your child learns with care and pays attention to detail. They like to understand exactly how something works and may ask very precise questions. Neat workbooks and clear steps suit them well. They can get upset by small mistakes, so show them that a crossed out line is part of the process. Hands on tasks like baking or simple repairs teach them a lot. Praise their careful thinking, and gently help them see the big picture too. They often become the most helpful child in the class.',
    'Your child learns best with a partner. Talking ideas through or sharing a book brings out their bright mind. They weigh both sides of every question, which can make choices slow. Offer two options instead of an open field to help them decide. Their speech is polite and charming, and they often say what keeps others happy. Encourage them to share their own opinion, even when it differs from the group. Art and music make learning more fun for them, and a study buddy helps them stay on track.',
    'Your child learns by digging deep. Surface answers leave them hungry, since they want the secret behind the trick. They may ask surprising questions about life, death or how bodies work. Answer honestly, in words that fit their age. They tend to focus hard on one subject at a time and can become little experts. Their speech can be few words with sharp meaning. Give them detective games and projects they can sink into over days. Respect their need to think before they share.',
    'Your child learns through big ideas and open spaces. Field trips, maps, animals and far away places light up their mind. They ask why about the whole world and love a good story. Sitting still for long is hard, so learning on the move works well. Their speech is honest and sometimes blunt, so teach kind ways to say true things. They may rush details to get to the exciting part; help them slow down on the last step. Feed their curiosity and they will love learning for life.',
    'Your child learns step by step and likes to see progress. Charts and goals suit them well. They may seem serious about school, even when young. Their speech is careful, and they often think before they talk. They respect grown ups who know their stuff and play fair. Practical lessons with a clear use, like counting money or building something real, hold their interest. Watch for signs that they push too hard, and make room for silly play. Praise steady effort over quick wins.',
    'Your child learns in their own original way. They might solve a problem by a path no one taught them. Science kits, gadgets, codes and puzzles excite them. They like to know the reason behind a rule and may question it out loud. Their speech can be clever and surprising. Give them freedom to explore, and accept answers that are right in an unusual way. Group projects with friends suit them well. Encourage their inventions, since their odd ideas are often their best ones.',
    'Your child learns through imagination. Pictures, music, stories and play help ideas stick far better than drills. They may drift off in class, lost in a daydream, and then surprise you with a lovely insight. Gentle structure helps, with short tasks and soft reminders in a calm room. They may find it hard to say exactly what they mean, so give them time and offer drawing as another way to explain. Praise their creativity, and help them practice the small steps that turn a dream into something real.',
  ],
  venus: [
    'Your child makes friends fast, often by walking straight up to someone and inviting them to play. They like lively, brave friends who can keep up. They love games with a winner and anything new. Quarrels flare and fade quickly. Teach them to take turns and to notice when a friend wants to slow down. Praise their courage in reaching out, which is a real gift. They show love through action, like racing across the room to give you a hug or sharing a treasure on the spot.',
    'Your child is a loyal friend who prefers one or two close pals over a big crowd. They love comfort and beauty: soft toys, good food, music, gardens and pets. Friendship grows slowly for them, and it lasts. Sharing can be hard, since they get attached to their things, so let a few special items stay theirs alone. They show love through touch and small gifts. A calm playdate at home with snacks suits them more than a busy party. Their steady heart makes them a friend for years.',
    'Your child makes friends everywhere: at the park and in the doctor’s waiting room. They love chatting, jokes, games with rules to argue over and new things to try. Friendships can be many and light, with best friends changing often. That is fine for them. Help them learn to keep in touch with old friends too. They love puzzles and long phone calls with grandparents. They show love through notes and silly songs made up just for you.',
    'Your child loves deeply and stays close to a few trusted friends. Family is their first circle, and cousins or siblings may be their best friends. They love home comforts like baking and old family stories. Feelings get hurt easily in friendship, so help them name what happened and talk it through. They are caring with younger children and animals. They show love by looking after you, bringing a blanket or a drink when you seem tired. Their tender care makes others feel at home.',
    'Your child loves to be adored by friends and loves just as warmly back. They often lead the game and enjoy being the center of the fun. They love dress up, stage shows, bright colors and parties. Generosity comes naturally, and they like giving big gifts. Teach them to share the spotlight and to cheer for friends too. If a friend leaves them out, it can hurt deeply, so offer lots of reassurance. They show love with big hugs and loud praise for the people they adore.',
    'Your child is a thoughtful, helpful friend. They often choose one or two kind, sensible friends and stay with them. They love useful things such as collections and a neat box for treasures. They show love by doing small jobs for people, like tidying up or making a card. They may feel shy in big groups, and that is fine. Help them notice that people love them for who they are, as well as for what they do. Their careful kindness is easy to overlook and worth praising.',
    'Your child is sweet and easy to like. They want everyone to get along and may act as peacemaker on the playground. They love beautiful things: pretty clothes, art, music and dancing. Friendship matters hugely to them, and they rarely enjoy playing alone for long. Help them learn to say what they want, since they may go along with others to avoid a fuss. They show love through fairness and kind words. A friend by their side makes every game better for them.',
    'Your child is a deep and loyal friend who chooses carefully. Once someone is in their circle, they defend them fiercely. They love mysteries, secret clubs, hidden places and stories with a twist. Jealousy can show up when a friend plays with someone else, so talk about how friendship has room for many people. They show love with strong attention and private gestures, like a special note left under your pillow. Honor their trust and they will give you theirs completely.',
    'Your child is a cheerful friend who gets along with all kinds of children. They love outdoor play, animals, sports and funny stories. Friendships come easily and stay fun, though they may forget plans when something exciting turns up. Teach them that keeping promises matters to friends. Their honesty is refreshing, so help them add kindness to it. They show love by sharing adventures and making you laugh until your sides hurt. A trip somewhere new with a good friend is their idea of a perfect day.',
    'Your child may be a little reserved with new children and warm up over time. They often get along well with older children and grown ups. They love building, collecting, earning rewards and things that last. Their friendships are few and loyal. Help them relax and be silly, since they can take play quite seriously. They show love through reliability, like showing up and remembering what matters to you. A friend who has earned their trust keeps it for a very long time.',
    'Your child makes friends with all sorts of people and likes clubs and team projects. They love the unusual: science, space, gadgets, odd pets and new ideas. They may be friendly to everyone while staying a bit private. Respect their need for space, even in close friendships. They care about fairness and stand up for others. They show love through loyalty to the group and by sharing their latest discovery with you. A club built around a shared interest can be their happiest place.',
    'Your child is gentle and very caring as a friend. They feel for anyone who is sad or left out, and they often befriend the shy child in the class. They love music, art, animals, water and make believe. Because they want to please, others may take advantage of their good nature, so help them learn healthy limits. They show love through little gifts and drawings full of hearts. Give them time to rest after busy social days, since friendship fills them up and tires them out.',
  ],
  mars: [
    'Your child has energy to spare and loves to move fast. Racing, climbing, ball games and martial arts suit them. Their temper can flare quickly and pass just as quickly. Give them safe ways to let off steam, and teach a simple calm down step, like stamping their feet or taking a big breath. Competitive sports help, as long as you praise effort over winning. They are brave and like to go first. Set clear limits for safety, and let them lead games where they can.',
    'Your child has steady, strong energy and can keep going for a long time once started. Getting started is the hard part. They like hands on play such as digging, building, baking and swimming. Their temper is slow to build and slow to fade, and a stubborn no may be their main defense. Avoid power struggles by giving choices and time. Sports with rhythm, such as swimming or cycling, suit them well. When calm, they are patient and strong partners in any task you share.',
    'Your child has quick, restless energy that jumps from game to game. They like play with lots of moving parts, like tag, jump rope and building forts with friends. Their temper often comes out in words, so teach respectful ways to argue. Too long in one place makes them fidgety. Short bursts of activity through the day suit them better than one long session. Sports with skill and speed, such as tennis or table tennis, keep their mind and body busy together.',
    'Your child’s energy rises and falls with their mood. When they feel secure, they are active and playful; when hurt, they may withdraw or sulk. Anger can come out sideways, as grumpiness or tears. Help them say “I am angry” in plain words. They love water play and building dens. Team sports with a warm coach suit them more than tough, shouting ones. Protect their energy with rest and home time after busy days, and they will bounce back ready to play.',
    'Your child has bright, generous energy and loves to play with a crowd watching. Dance, drama, gymnastics and team sports where they can shine suit them well. Their temper can be dramatic, especially if they feel embarrassed or treated unfairly. Give them a dignified way to calm down, away from an audience. Praise their courage and leadership. They play with whole hearted joy, and they throw themselves into any game that lets them be the hero. Applause for effort keeps that fire burning brightly.',
    'Your child has careful, focused energy. They like to get things right and may practice a skill until it is perfect. Crafts, puzzles, gardening and sports with clear technique, like swimming or gymnastics, suit them. Their temper often shows as fussing or nervous energy. Help them relax with routines and gentle exercise. They may worry about getting hurt, so go step by step and praise small wins. Give them helpful tasks around the house, since being useful burns off worry.',
    'Your child’s energy flows best with others. They prefer cooperative games to fierce competition and may lose interest if play gets rough. Dance and building with a friend suit them. They may avoid anger, then burst when it builds up. Teach them that feeling cross is normal and can be said kindly. Help them make decisions in play, since they may wait for others to choose. Fair rules and turn taking make them happiest, and a good partner brings out their best effort.',
    'Your child has deep, strong energy and a lot of willpower. When they want something, they focus completely. They may love swimming, martial arts, hide and seek and any game with a secret. Anger can simmer inside before it shows. Give them private ways to let it out, such as a punching pillow or a hard run. Shaming makes it worse, while calm firmness helps. Their staying power, guided well, can make them excellent at whatever they choose to pursue.',
    'Your child has big, happy energy and needs lots of space to move. Running, riding, hiking, ball sports and trips into nature suit them. They can be clumsy when rushing, so teach a bit of care along with the excitement. Their temper comes out as bold words, then fades fast. Too many rules can make them rebel, so explain the reason behind each one. They are fun loving and brave, and an outdoor adventure is the best medicine for a grumpy day.',
    'Your child has steady, determined energy. They like goals: climbing higher, running farther, earning the next belt. Sports with clear progress, like martial arts, climbing or skiing, suit them. Their temper can stay under control until it builds, then come out as a cold silence. Help them name frustration early. They may push themselves hard, so make room for play that has no score at all. Their patience and grit are strengths that will carry them far in life.',
    'Your child has bursts of energy for things that interest them and very little for things that bore them. They like unusual sports, skateboarding, building robots or games they invent with friends. Their temper often appears when they feel controlled or treated unfairly. Explain rules and invite their ideas. They may push back against being told what to do, so give choices where you can. Group activities with friends, like a club or team, keep them moving and happy.',
    'Your child’s energy is gentle and flows with their mood. They love swimming, dancing, imaginary games and drawing. Rough sports may upset them, and they tire quickly in loud places. Their temper can show as tears or hiding more than shouting. Help them find words for anger, since they may bottle it up. Soft movement, such as yoga or swimming, restores them. Plenty of sleep and calm time keep their energy steady through busy weeks, and a bath after school can reset a hard day.',
  ],
  sun: [
    'Your child is growing into a brave, lively person who likes to start things. They want to be first and test their strength. Their spirit is honest and direct. As they grow, they learn that patience makes courage stronger. Give them chances to lead and to take safe risks, like climbing a tree or speaking up in class. Help them finish what they start. With your support, their courage can become a gift for others, the friend who stands up for the shy kid.',
    'Your child is growing into a steady, warm person with a strong sense of what they like. They value comfort and things that last. They take their time and dislike being rushed. As they grow, their patience and loyalty become real strengths. Help them stay open to change by bringing in new things slowly. Give them a garden bed, a pet or a long project to tend. Their calm kindness will make them a person others rely on, a rock for family and friends.',
    'Your child is growing into a bright, curious person with a quick mind and a ready smile. They want to know everything and talk about all of it. They may have many interests at once, and that is how they learn who they are. Help them follow through on a few favorites while still exploring. Books, conversations, games and friends feed their spirit. Their gift for words and ideas can make them a wonderful storyteller, teacher or friend as the years go by.',
    'Your child is growing into a caring, loyal person with a big heart. Home and family sit at the center of their world. They notice feelings and want to protect the people they love. As they grow, they learn to care for themselves too. Help them build confidence outside the home in small steps, like a sleepover with a cousin before a week at camp. Praise their kindness and imagination. Their gift for making people feel looked after will draw friends to them all their life.',
    'Your child is growing into a warm, generous person with a big presence. They want to create and be appreciated. Their joy can light up a room. As they grow, they learn that real confidence comes from inside, with or without applause. Give them stages, both real and pretend, and praise effort as much as results. Help them cheer for others, since generosity makes their light even brighter. Their gift is courage of the heart, and it can lift everyone around them.',
    'Your child is growing into a thoughtful, capable person who loves to be useful. They notice details others miss and want to do things well. They may worry or criticize themselves. As they grow, they learn that being kind to themselves matters as much as getting things right. Give them real jobs and praise their care. Help them rest when tasks are done. Their gift for fixing and helping will make them a treasure to friends and family, the one everyone calls when something breaks.',
    'Your child is growing into a kind, fair minded person who loves harmony. They care about how others feel and want everyone treated well. They enjoy beauty in art and nature. Choices can be hard, since they see every side. As they grow, they learn to know their own mind and say it out loud. Give them practice choosing, and praise their fairness. Their gift for bringing people together will make them a natural friend and peacemaker wherever they go.',
    'Your child is growing into a deep, strong willed person with powerful feelings. They see beneath the surface and want to understand the truth of things. Loyalty matters hugely to them. As they grow, they learn to trust and to share what they feel. Respect their privacy and keep your promises. Give them space to explore big questions, and answer honestly when they ask. Their depth and their courage in hard moments can make them a wise and loyal person.',
    'Your child is growing into a cheerful, adventurous person with a big view of the world. They want freedom and fun. They love to explore and laugh. As they grow, they learn that small steps lead to big journeys. Give them chances to travel, even to a new park, and to learn about other places and people. Help them follow through on plans they make. Their gift of hope and humor will lift everyone around them, especially on gray days.',
    'Your child is growing into a responsible, determined person who likes to achieve. They may seem wise beyond their years. They respect rules that make sense and grown ups who keep their word. As they grow, they learn that play and rest matter too. Give them goals and responsibility in small doses, and celebrate their progress. Remind them they are loved for who they are. Their gift is steady strength, and over the years it can build great things.',
    'Your child is growing into an original, independent person with ideas of their own. They may see the world differently and care about fairness for everyone. Friends and groups matter to them. As they grow, they learn to blend their difference with warmth. Encourage their inventions and odd interests. Give them freedom inside clear limits. Their gift for new ideas and fair play may help them change their corner of the world for the better, starting with their classroom.',
    'Your child is growing into a gentle, imaginative person with a deep well of kindness. They feel what others feel and dream rich dreams. They may need help with practical things and with knowing where they end and others begin. As they grow, they learn to protect their soft heart. Give them art, music, stories and time to dream. Help them build simple routines. Their gift of compassion and creativity can comfort people and inspire them for a lifetime.',
  ],
  asc: [
    'Your child meets new places at a run. They walk into a room ready for action and may try the climbing frame before saying hello. Other children often see them as brave and lively. They can bump into things, both on the playground and in friendships, in their rush. Give them a moment to look around before jumping in, and teach a simple greeting. New situations excite them more than they scare them. A quick job, like carrying the bag, helps them settle in a strange place.',
    'Your child meets new places slowly and calmly. They like to watch first, settle in, and then join. Other people often see them as sweet and easy going. Pushing them to perform on arrival may lead to a firm refusal. Give them time and a familiar object, like a favorite toy. Once comfortable, they stay happily for hours. Their calm presence often soothes other children too. A slow start is simply their way, and it usually leads to a long, happy stay.',
    'Your child meets new places with chatter and curiosity. They ask questions and talk to anyone nearby. Others see them as bright and friendly. They may seem bold, though inside they are taking notes on everything. New places full of things to explore delight them. Help them slow down enough to listen. A little preview, like telling them what they will see, gives their busy mind something to hold, and a chat on the way home helps them sort it all out.',
    'Your child meets new places with care. They may cling to your leg at first and watch from a safe spot. Others see them as gentle and kind. Once they feel safe, they open up warmly. Arrive early, stay close for the first few minutes, and keep a clear goodbye routine. A familiar item from home helps a lot. Rushing the warm up usually makes it longer, while patience shortens it. Over time, a new place becomes one more home for them.',
    'Your child meets new places with flair. They often make an entrance and may introduce themselves to everyone. Others see them as warm and confident. Underneath, they want to be liked, and a cold welcome can sting. Praise them for being friendly, and help them notice what other children need too. Clothes and how they look may matter to them early on, so let them choose an outfit for a big day. A warm greeting from a teacher can make their whole week.',
    'Your child meets new places carefully. They check the rules and want to know what is expected. Others see them as polite and sensible. They may seem shy until they understand how things work. A short explanation beforehand helps a lot: who will be there and where the bathroom is. Give them a small task in the new place. Being useful helps them feel at ease, and once they know the ropes they become a helpful guide for other newcomers.',
    'Your child meets new places with charm. They say hello nicely and often find a friend quickly. Others see them as gentle and easy to like. They may hide their own needs to fit in, so check in afterwards about how they really felt. They notice beauty and may comment on a lovely room or a pretty dress. Teach them it is fine to say no to things they dislike, even when everyone else says yes. Their grace makes new places feel friendly fast.',
    'Your child meets new places with watchful eyes. They take a long look at people before trusting them. Others may see them as intense or private. They read the room well and spot a fake smile quickly. Respect their need to warm up, and avoid forcing hugs with new grown ups. Once trust is earned, they are fully present and loyal. Tell them it is wise to be careful and also good to give people a chance. Their sharp sense of people will serve them well.',
    'Your child meets new places with excitement. They want to explore every corner and may run off ahead. Others see them as cheerful and open. They talk easily to strangers, so teach simple safety rules with a light touch. Travel and new experiences suit them well. Help them pause long enough to listen to instructions. Their good humor often makes new places feel friendly for everyone, and they may come home with a new friend and a story to tell.',
    'Your child meets new places with some reserve. They may seem serious or shy at first and watch how things work. Others often see them as mature and reliable. They warm up once they know the rules and the people. Give them clear information and a role to play. Praise their good manners and calm. With time, a dry sense of humor appears, and friends discover how loyal and funny they are. Their slow warm up builds friendships that last.',
    'Your child meets new places in their own way. They may look friendly yet a little detached, watching the group before joining. Others see them as unusual and clever. They may skip the usual greetings and start with a surprising fact. Give them freedom to join in their own time. They often get along with all kinds of people. Respect their personal style, even in clothes or hair, since it helps them feel like themselves in a new crowd.',
    'Your child meets new places with soft, open eyes. They take in the mood and may feel overwhelmed by noise or crowds. Others see them as gentle and dreamy. They may drift to a corner to watch, or befriend the one other shy child. Give them a calm arrival and a peaceful place to retreat. Prepare them with a story about the new place before you go. Their sweetness often draws caring friends to them, and those friends help the new place feel safe.',
  ],
  saturn: [
    'Your child may fear being weak or left behind. They can push to prove themselves, then feel crushed if they fail. Their slow lesson is that real courage includes patience and asking for help. A grown up helps by praising brave tries, even when they go wrong, and by showing how you handle your own mistakes. Give them safe chances to lead and to wait their turn. Over the years, they learn a calm, steady kind of bravery that lasts a lifetime.',
    'Your child may fear losing what they have, like a favorite toy or the feeling of a safe home. Change can feel like a threat. Their slow lesson is that safety comes from inside, and that sharing makes life richer. A grown up helps by keeping routines reliable and explaining changes early. Teach simple saving, like a coin jar, which builds confidence. Over time, they grow into someone who can make their own security, step by step, and share it with others.',
    'Your child may fear sounding silly or getting an answer wrong. They might stay silent instead of risking a mistake, or worry over school work. Their slow lesson is that learning is a journey, and questions are always welcome. A grown up helps by listening patiently and praising effort in speaking and writing. Take their words seriously, and never mock them. Over the years, they can become a careful, thoughtful speaker whose words carry real weight.',
    'Your child may fear being unloved or far from home. They can hold back feelings to seem strong. Their slow lesson is that it is safe to need people and to show tenderness. A grown up helps by keeping promises and showing that feelings are welcome at home. Family rituals and clear goodbyes help a great deal. Over time, they become someone who builds a safe, loving home for others, and who knows how to ask for comfort too.',
    'Your child may fear being ignored or laughed at. They might hide their talents in case others judge them. Their slow lesson is that their light is worth sharing, even when their voice shakes. A grown up helps by praising their efforts, giving small, safe stages and never mocking their play. Cheer the brave act of trying more than the result. Over the years, a steady, earned confidence grows in them that no one can take away.',
    'Your child may fear making mistakes or getting sick. They can be tough critics of themselves and others. Their slow lesson is that good enough is often good enough, and that body and mind both need rest. A grown up helps by staying calm when things go wrong and by keeping health routines simple and cheerful. Praise their care, and laugh together at small slips. Over time, they become skilled and wise, with a gentler voice inside their own head.',
    'Your child may fear conflict or being disliked. They might give in too easily to keep the peace. Their slow lesson is that fair friendships include saying no and standing up for themselves. A grown up helps by showing calm, respectful disagreements at home and by asking for their opinion often. Role play tricky moments with friends at the kitchen table. Over the years, they learn to be fair to others and to themselves in equal measure.',
    'Your child may fear being betrayed or losing control. They can guard their feelings closely. Their slow lesson is that trust can be built step by step, and that sharing a hurt makes it lighter. A grown up helps by keeping promises and staying calm when big feelings appear. Talk openly about hard topics in simple words, so nothing feels too scary to name. Over time, they gain great inner strength and become a deeply trustworthy person.',
    'Your child may fear being trapped or losing their freedom. They can resist rules and worry about whether life is fair. Their slow lesson is that freedom grows stronger with responsibility. A grown up helps by explaining the reasons behind rules and by giving freedom in steps as trust grows. Talk about big questions together, even the ones with no easy answer. Over the years, they build a wise, grounded outlook that guides them well.',
    'Your child may fear failing or letting others down. They can take on too much responsibility for their age. Their slow lesson is that rest and play are part of success. A grown up helps by carrying the grown up worries and celebrating effort. Show them how you balance work and fun in your own life. Over time, their sense of duty becomes a solid strength, joined by plenty of joy.',
    'Your child may fear being left out or being too different. They might hide their odd ideas to fit in, or pull away from groups. Their slow lesson is that being themselves and belonging can go together. A grown up helps by valuing what makes them unusual and by finding clubs or friends who share their interests. Talk about fairness and kindness in groups. Over the years, they learn to bring their original ideas to a crowd that welcomes them.',
    'Your child may fear the dark, the unknown or feelings too big to name. They can feel overwhelmed and want to escape into dreams. Their slow lesson is that structure can protect a soft heart. A grown up helps with gentle routines and calm explanations of scary things. Encourage art and music as safe ways to show fear. Over time, they learn to turn their sensitivity into a steady, caring strength that helps others feel safe too.',
  ],
};

/** Two tips for parents for each point, by the element of its sign. */
export const CHILD_TIPS: Record<ChildPoint, Record<Element, string[]>> = {
  moon: {
    fire: ['Offer a physical outlet for big feelings, like a run or a dance, before any talk.', 'Keep apologies short on both sides, then move on together.'],
    earth: ['Keep bedtime and mealtimes at the same hour, even on weekends where you can.', 'Use touch and comfort food as first aid on a hard day.'],
    air: ['Ask what happened and listen to the whole story before giving advice.', 'Use a short chat at bedtime to name the moods of the day.'],
    water: ['Make a cozy retreat at home, a den or a corner that belongs to them alone.', 'Check your own mood before a hard talk, since they soak it up.'],
  },
  sun: {
    fire: ['Give real chances to lead, from choosing dinner to planning a day out.', 'Celebrate courage and effort, whatever the result.'],
    earth: ['Give long projects they can tend and watch grow.', 'Bring in change slowly and explain it clearly.'],
    air: ['Feed their curiosity with books, museums and long talks.', 'Help them finish one project before starting the next.'],
    water: ['Praise their kindness and imagination often.', 'Build their confidence outside home in small, safe steps.'],
  },
  asc: {
    fire: ['Give them a moment to look around before joining in.', 'Hand them a small job in a new place to channel the rush.'],
    earth: ['Arrive early so they can settle before the crowd comes.', 'Bring a familiar object from home.'],
    air: ['Tell them what to expect before a new place, and who will be there.', 'Let them ask all their questions on the way.'],
    water: ['Stay close for the first few minutes and keep a clear goodbye routine.', 'Choose calm arrivals and have a peaceful spot in mind.'],
  },
  mercury: {
    fire: ['Turn practice into a game with a timer or points.', 'Let them teach you what they learned, since explaining slows a quick mind down.'],
    earth: ['Use real objects and hands on tasks to teach new ideas.', 'Allow extra time for answers and keep the steps the same.'],
    air: ['Mix short tasks with breaks and switch subjects often.', 'Read aloud and talk through ideas together every day.'],
    water: ['Use stories and pictures to explain new things.', 'Ask how a lesson felt, then what it taught.'],
  },
  venus: {
    fire: ['Plan active playdates in a park or play center.', 'Praise them each time they include a new child.'],
    earth: ['Host small, calm playdates at home with snacks.', 'Let a few treasured toys stay off limits for sharing.'],
    air: ['Give them chances to meet many children through clubs or classes.', 'Help them write a card or a note to an old friend.'],
    water: ['Protect a few close friendships with regular time together.', 'Talk through hurt feelings after a falling out, gently and soon.'],
  },
  mars: {
    fire: ['Plan daily time for running, climbing or sport.', 'Teach one simple calm down step and practice it when everyone is calm.'],
    earth: ['Give warnings before changes and offer choices to avoid standoffs.', 'Choose steady activities like swimming, walking or building.'],
    air: ['Break the day into short bursts of movement.', 'Teach words for anger and respectful ways to argue.'],
    water: ['Offer soft exercise, like swimming or yoga, to restore energy.', 'Give private ways to let anger out, and praise them for using words.'],
  },
  saturn: {
    fire: ['Share stories of your own mistakes and how you kept going.', 'Praise brave tries, whatever the outcome.'],
    earth: ['Keep routines reliable and announce changes early.', 'Give small responsibilities with clear rewards.'],
    air: ['Listen patiently and take their words and ideas seriously.', 'Talk through a worry out loud, then write a small plan together.'],
    water: ['Keep your promises and stay steady when feelings run high.', 'Use night lights, rituals and comfort items to ease fears.'],
  },
};

/** Where a point shows most, by house. Index 0 is the 1st house. */
export const CHILD_HOUSE: string[] = [
  'how they carry themselves and the first impression they make',
  'their belongings and their sense of what is theirs',
  'talk with siblings and neighbors, and short trips close to home',
  'home and family life',
  'play, make believe and creative fun',
  'daily routines, chores and how their body feels',
  'close friendships and one to one play',
  'private feelings and the things they keep to themselves',
  'big questions, stories of far away places and travel',
  'school, achievement and how they look to grown ups',
  'groups of friends and clubs',
  'their inner world and time alone',
];

/** One line on what each kind of aspect does. */
export const CHILD_TONE: Record<'blend' | 'ease' | 'tension', string> = {
  blend: 'A conjunction fuses the two into one strong theme.',
  ease: 'This is an easy link, a gift that grows when grown ups notice it.',
  tension: 'This is a lively link: the pull between the two builds drive over time.',
};

/**
 * What a link between two points means for the child. Keys follow CHILD_ORDER ("moon-sun").
 * `easy` is read for trines and sextiles, `hard` for squares and oppositions; conjunctions read
 * `hard` when Mars or Saturn is involved and `easy` otherwise.
 */
export const CHILD_LINK: Record<string, { easy: string; hard: string }> = {
  'moon-sun': {
    easy: 'What {n} needs and who {n} wants to be agree, which gives a settled, whole feeling. A happy child at home tends to shine at school too.',
    hard: 'What {n} needs to feel safe can clash with who {n} wants to become, so a brave day may end in tears. Give extra comfort after big steps forward.',
  },
  'moon-asc': {
    easy: '{n}’s feelings show on the face, and people respond warmly to that openness.',
    hard: '{n} may look fine on the outside while feeling unsettled inside. Ask gently after new situations, since the face tells only half the story.',
  },
  'moon-mercury': {
    easy: '{n} can put feelings into words early, which makes comfort easier for everyone. Talking is a natural way to calm down.',
    hard: 'Head and heart may argue, so {n} can talk in circles about a worry. Name the feeling first and solve the problem second.',
  },
  'moon-venus': {
    easy: '{n} has a sweet, loving nature and finds comfort in friends and pretty things. Kindness comes easily and comes back easily.',
    hard: '{n} may want comfort and friendship in different ways at once, asking for a playdate and then wanting to be alone. Let both wishes be fine.',
  },
  'moon-mars': {
    easy: '{n} has brave feelings and bounces back quickly from upsets. Energy and mood lift each other.',
    hard: 'Feelings turn into action fast, so tears and temper can arrive together. Teach a pause, and stay calm yourself, since your calm is the brake.',
  },
  'moon-saturn': {
    easy: '{n} has a steady, sensible streak and copes well with routine. Reliable care builds a deep sense of security.',
    hard: '{n} may feel that feelings must be kept in check, and can seem older than their years. Make warmth and comfort easy to ask for, again and again.',
  },
  'sun-asc': {
    easy: 'Who {n} is and how {n} comes across match closely. What you see is very much what you get.',
    hard: 'The first impression {n} gives can differ from the child underneath. Help others meet the real {n} by giving time and room to show it.',
  },
  'sun-mercury': {
    easy: '{n} thinks and speaks from the heart of who they are, with clear opinions from an early age. Let them share their views, and teach listening too.',
    hard: '{n}’s mind and sense of self are tightly bound, so a criticism of an idea can feel personal. Separate the idea from the child when you correct.',
  },
  'sun-venus': {
    easy: '{n} has natural charm and a love of beauty that shines through. Friendship and art feed their spirit.',
    hard: '{n} may want to please others and still be themselves, and the two can tug. Praise honest choices as well as kind ones.',
  },
  'sun-mars': {
    easy: '{n} has plenty of drive and courage, and likes to act on goals. Sport and active play build confidence.',
    hard: '{n} has a strong will and may clash with grown ups over who is in charge. Offer real choices, and save firm limits for what truly matters.',
  },
  'sun-saturn': {
    easy: '{n} is responsible and patient, and slowly builds real skill. Praise steady effort and they will keep going.',
    hard: '{n} may doubt themselves or feel they must earn love by being good. Tell them often that they are loved simply for being themselves.',
  },
  'asc-mercury': {
    easy: '{n} comes across as bright and chatty, and new people enjoy talking with them.',
    hard: '{n} may say the first thing that comes to mind in new settings, then feel awkward. Practice greetings and small talk at home.',
  },
  'asc-venus': {
    easy: '{n} has a sweet, friendly manner that draws people in. New places often feel welcoming because {n} welcomes them first.',
    hard: '{n} may try too hard to be liked in new places. Remind them that true friends like the real them.',
  },
  'asc-mars': {
    easy: '{n} meets the world with energy and courage, ready for action.',
    hard: '{n} may come on strong with new people or bump into rules. Teach a calm first step, like a hello before a hug or a game.',
  },
  'asc-saturn': {
    easy: '{n} comes across as sensible and mature, and grown ups trust them early.',
    hard: '{n} may feel shy or guarded with new people for a while. Give extra time to warm up, and let them set the pace.',
  },
  'mercury-venus': {
    easy: '{n} has a gift for kind words and may love music, rhymes or drawing. Praise their sweet way with language.',
    hard: '{n} may soften the truth to keep everyone happy. Show that honest words can be kind words too.',
  },
  'mercury-mars': {
    easy: '{n} has a quick, lively mind and enjoys debate and games of skill.',
    hard: '{n} may argue hard and speak sharply when upset. Teach respectful words for strong feelings, and show them yourself.',
  },
  'mercury-saturn': {
    easy: '{n} thinks carefully and learns in depth, with a strong memory for facts.',
    hard: '{n} may worry about getting things wrong or speaking up. Be patient with their words and celebrate every brave question.',
  },
  'venus-mars': {
    easy: '{n} mixes warmth and energy in play, and makes friends through fun and games.',
    hard: '{n} may swing between wanting closeness and wanting to win. Help them see that friends can compete and still care.',
  },
  'venus-saturn': {
    easy: '{n} is a loyal friend who values a few lasting bonds.',
    hard: '{n} may feel shy about friendship or fear being left out. Help them build one or two steady friendships at a gentle pace.',
  },
  'mars-saturn': {
    easy: '{n} has staying power and can work hard toward a goal.',
    hard: '{n} may swing between rushing ahead and holding back, and frustration can build. Break goals into small steps and praise patience.',
  },
};

/** The link reading for two points and an aspect tone. */
export function childLink(a: ChildPoint, b: ChildPoint, tone: 'blend' | 'ease' | 'tension'): string {
  const [x, y] = CHILD_ORDER.indexOf(a) <= CHILD_ORDER.indexOf(b) ? [a, b] : [b, a];
  const entry = CHILD_LINK[`${x}-${y}`];
  const hard = tone === 'tension' || (tone === 'blend' && (x === 'mars' || y === 'mars' || x === 'saturn' || y === 'saturn'));
  return hard ? entry.hard : entry.easy;
}

export const ASPECT_WORD: Record<AspectKind, string> = {
  conjunction: 'joined with',
  sextile: 'in step with',
  trine: 'in harmony with',
  square: 'pushing against',
  opposition: 'facing',
};

export const RHYTHM_STRONG: Record<Element, string> = {
  fire: 'Fire leads {n}’s chart. Their natural rhythm is fast and bright, with big bursts of energy and then a sudden crash. They wake up ready to go and run hot through the day. Plan active mornings and a calm wind down after dinner, since they rarely slow down on their own. They love a goal and a cheer. Give them plenty of movement and short, exciting tasks, and protect their sleep, which refuels the fire for the next day.',
  earth: 'Earth leads {n}’s chart. Their natural rhythm is steady and slow to change. They thrive on routine, like the same breakfast and the same bedtime story. Changes take time, so give warnings and a few extra minutes. They like to touch, build and make things. Time outdoors, in a garden or a park, grounds them. Respect their pace and they will reward you with a calm patience that lasts all day.',
  air: 'Air leads {n}’s chart. Their natural rhythm is quick and social. They come alive with conversation and friends. Their mind can race at bedtime, so a calm routine with reading helps them switch off. Variety keeps them happy, so change activities often and mix time with others with time to think. They may forget to eat or rest while they are busy talking. Gentle reminders to slow down and breathe keep their energy in balance.',
  water: 'Water leads {n}’s chart. Their natural rhythm follows their feelings, rising and falling like a tide. Some days they have energy for everything, and other days they need to curl up. Busy, noisy days drain them, so plan calm time after school and outings. They recharge through cuddles, baths, music and stories. Watch their mood more than the clock. When their feelings are cared for, their energy and creativity flow freely.',
};

export const RHYTHM_LIGHT: Record<Element, string> = {
  fire: 'Fire is light in {n}’s chart. They may need a little encouragement to start new things or to speak up. Gentle challenges help, like a new game or a small brave step, with a cheer when they try. Play that gets the heart pumping lifts their spirits.',
  earth: 'Earth is light in {n}’s chart. Routines and practical tasks may feel less natural to them. Simple, steady habits help them feel grounded, such as regular meals and a set bedtime. Time with their hands in soil or dough helps too.',
  air: 'Air is light in {n}’s chart. Putting feelings or ideas into words may take practice. Talk often and play word games together. Chatty friends can help draw them out.',
  water: 'Water is light in {n}’s chart. Feelings may be hard to name or easy to brush aside. Help them notice and talk about emotions, with stories and pets as gentle teachers.',
};

export const CHILD_OPENING: string[] = [
  'This portrait is written for the grown ups who love {n}. A birth chart is a map of the sky at the moment a child arrives. It describes needs and gifts. It never fixes a fate, and it is no replacement for knowing your child. Read it as a set of clues. Some will ring true right away. Others may make sense in a few years, as {n} grows.',
  'Each chapter looks at one part of the chart and ends with tips you can use this week. Every trait comes with a way to support it, because every child does best with a grown up who understands how they work.',
];

export const CHILD_NO_TIME =
  'We have no birth time for {n}, so this portrait leaves out the rising sign and the houses. Every planet reading still holds. If you find the time later, on a birth certificate or a hospital record, the portrait can add them.';

export const CHILD_CUSP =
  'On the day {n} was born, {p} moved from {a} into {b}. Without a birth time we can only say it was one of the two. Read both and see which fits {n} better.';

export const SATURN_NOTE =
  'Saturn stays in one sign for about two and a half years, so many children in {n}’s class share this placement. What makes it personal is the house it sits in and the planets it touches.';

export const CHILD_CLOSING: string[] = [
  'Children grow and change, and so does the way their chart shows up. A shy toddler may become a bold ten year old, and the chart still fits, because it describes needs more than behavior. Come back to this portrait at new stages, like starting school or the arrival of a new sibling. The chapter on the Moon is a good place to start whenever {n} seems unsettled.',
  'Above all, trust what you see. You know {n} better than any chart. Use what helps, set aside the rest, and keep loving the person in front of you.',
];

/** Puts the child's first name into a line. */
export const fillName = (t: string, n: string) => t.replaceAll('{n}', n);
