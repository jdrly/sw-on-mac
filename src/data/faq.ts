// The FAQ under "Is it safe?". Answers are trusted HTML (rendered with set:html): paragraphs and links only.
// Facts come from the two apps' READMEs; update them together.

export interface Faq {
  q: string;
  /** HTML; each string is one paragraph */
  a: string[];
  /** Mono tag beside the question */
  tag?: { text: string; tone: 'neutral' | 'warning' };
  /** Mono line under the answer: a cross-reference and a short status */
  ref?: { text: string; href?: string; status?: string };
}

export const faq: Faq[] = [
  {
    q: 'Is this allowed?',
    a: [
      "Both apps run the official clients without modifying them. SWTOR on Mac launches Broadsword's official Mac app, and SWGL on Mac installs the official SWG Legends launcher. Game files, memory, and network traffic stay untouched. Only the layer that runs and renders the game on macOS changes.",
      'Both are still unofficial fan projects. Neither Broadsword nor the SWG Legends team endorses them, so you use them at your own risk.',
    ],
    ref: { text: 'See fact 01 · not a game mod', href: '#fact-01', status: 'Unofficial' },
  },
  {
    q: 'Will I get banned?',
    a: [
      "I can't promise you won't, and nobody honestly can. Neither app is a game mod, though. Both run the official clients and leave game files, memory, and network traffic untouched.",
      "They are still unofficial. Broadsword doesn't support third-party compatibility layers, and SWG Legends only supports its own distribution. There is no guarantee, so the choice is yours.",
    ],
    ref: { text: 'See fact 01', href: '#fact-01', status: 'No guarantee' },
  },
  {
    q: 'Does it work on Intel Macs?',
    a: ['No. Both apps require an Apple Silicon Mac, M1 or later, running macOS&nbsp;26 or later.'],
    tag: { text: 'No · Apple Silicon only', tone: 'neutral' },
  },
  {
    q: 'What about macOS 28?',
    a: [
      'SWGL on Mac runs the game through Intel Wine, which depends on Rosetta. Starting with macOS&nbsp;28, Apple restricts Rosetta to select older titles. A macOS&nbsp;28 update is planned in <a href="https://github.com/jdrly/swgl-on-mac/issues/20">issue #20</a>, so hold off on upgrading a Mac you play on until it ships.',
      "SWTOR on Mac also relies on Rosetta, just like Broadsword's official Mac app. It's too early to say how either will behave on macOS&nbsp;28.",
    ],
    tag: { text: "Hold · don't upgrade yet", tone: 'warning' },
    ref: { text: 'Tracked in swgl-on-mac #20', href: 'https://github.com/jdrly/swgl-on-mac/issues/20', status: 'Planned' },
  },
];
