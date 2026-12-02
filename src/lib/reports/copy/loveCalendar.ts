/**
 * Love Calendar copy: how to read it, touchy days, Venus and Mars retrogrades for a couple, the closing.
 * Original Astronomads copy.
 */

export const LC_INTRO: string[] = [
  'This calendar follows the fast planets across the next twelve months and checks each day against both of your charts. The Moon, Mercury, Venus, Mars and Jupiter each touch your Suns, Moons, Venus and Mars at their own pace. When a kind contact reaches you both on the same day, the day gets a color.',
  'Each color is a kind of day: one for romance, one for good talks, one for adventure, and so on. Days with a dashed red frame carry more friction, so plan less on them. Everything else is an ordinary day, which is most of life and just fine for love.',
];

export const LC_HOW =
  'The best days of each month are listed under its calendar with the planets behind them and one idea to try. A thin line along the bottom of a day means Venus or Mars is moving backward in the sky, which changes the tone of love for a few weeks.';

export const LC_KINDS =
  'Six kinds of day run through the year. Each one favors a different way of being together, so a month with many talk days feels different from a month full of adventure days.';

export const LC_TOUCHY: string[] = [
  'Touchy days come when Mars or the Moon presses hard on one of your personal planets. Moods run short, old arguments resurface and small plans get tangled. A touchy day is a weather report, so you can bring an umbrella.',
  'On these days keep the schedule light and the talks short. Eat on time and sleep well, since tiredness turns a small spark into a fire. If a hard topic comes up, agree to finish it on a calmer day from the calendar.',
];

export const LC_SLOW =
  'The slow planets set the long chapters of your year together. Each one below reaches an exact angle to the chart of your relationship, the composite chart made from the midpoints of your two charts. A chapter can last weeks or months, and some repeat as the planet turns back and forth.';

export const LC_SLOW_EMPTY =
  'No slow planet makes an exact contact to your relationship chart in these twelve months. A year without big outside pressure is a fine time to enjoy what you have and build habits that last.';

/** Venus retrograde, read for a couple. */
export const VENUS_RETRO_COUPLE = {
  text: [
    'Venus turns retrograde about every nineteen months and stays that way for about six weeks. Venus rules love and pleasure, so these weeks turn the heart inward. Couples often look back at how they began and ask what they want now.',
    'For the two of you this is a season to review, with less pressure to push ahead. Old flames or old hurts may come to mind. Talk about them with care. A new commitment, a big purchase together or a wedding date fits better after Venus turns direct, once the picture is clear.',
  ],
  tips: ['Return to the place where you first met or had your first date.', 'Look through old photos together and tell the stories behind them.', 'Talk about one thing you each want more of in the relationship.', 'Wait until Venus goes direct before a big shared purchase.'],
};

/** Mars retrograde, read for a couple. */
export const MARS_RETRO_COUPLE = {
  text: [
    'Mars turns retrograde about every two years and stays that way for about ten weeks. Mars rules desire and anger, so this season can slow your drive and bring old frustrations back up. Plans you push hard may stall.',
    'For the two of you this is a time to work on how you fight and how you want each other. Desire may come in waves. Be patient with low energy, yours and theirs. Use the slower pace to finish shared projects you started, and save brand new ventures for after Mars turns direct.',
  ],
  tips: ['Name one recurring argument and agree on a new way to handle it.', 'Move your bodies together with walks, dancing or a gentle class.', 'Finish a home project you left half done.', 'Give each other space on short tempered days.'],
};

export const LC_NO_RETRO =
  'Neither Venus nor Mars turns retrograde in these twelve months. Love and desire move forward all year, which makes it a good stretch for new steps together.';

export const LC_SHADOW =
  'The shadow is the stretch before and after a retrograde when the planet crosses the same degrees. Its themes start in the first shadow and settle by the end of the second.';

export const LC_CLOSING: string[] = [
  'A calendar can point to good days, and the two of you make them good. Use the colored days as nudges to plan something, and use the touchy days as reminders to be kind.',
  'The best days keep coming after this year ends. When you reach the last month, order a new calendar from your next start date and the planets carry on from there.',
];
