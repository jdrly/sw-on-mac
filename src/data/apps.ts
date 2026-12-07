// What the site says about each app. Versions, dates, downloads and release notes come from
// GitHub (src/content.config.ts); everything here changes only when the apps do.

import swtorShot from '../assets/screenshots/swtor-installed.png';
import swtorShotDark from '../assets/screenshots/swtor-installed-dark.png';
import swglShot from '../assets/screenshots/swgl-settings-game.png';
import swglShotDark from '../assets/screenshots/swgl-settings-game-dark.png';

export type AppId = 'swtor' | 'swgl';

export interface App {
  id: AppId;
  /** "SWTOR on Mac" */
  name: string;
  /** "SWTOR", as in the wordmarks and labels */
  short: string;
  repo: string;
  /** The game, in full */
  game: string;
  /** Hero card: one sentence */
  tagline: string;
  /** App section: a little longer */
  description: string;
  /** Mono kicker above the app section title */
  kicker: string;
  screenshot: { light: ImageMetadata; dark: ImageMetadata; alt: string; caption: string };
  /** Tags on the hero card */
  chips: string[];
  requirements: { label: string; value: string }[];
  features: { title: string; text: string }[];
  steps: { title: string; text: string }[];
}

export const apps: Record<AppId, App> = {
  swtor: {
    id: 'swtor',
    name: 'SWTOR on Mac',
    short: 'SWTOR',
    repo: 'jdrly/swtor-on-mac',
    game: 'Star Wars: The Old Republic',
    tagline: 'Faster Metal graphics and a newer Wine engine for the official Star Wars: The Old Republic Mac app.',
    description:
      'The official SWTOR Mac app runs through OpenGL on an older Wine. SWTOR on Mac replaces both with d9mt for direct Metal rendering and CrossOver\u00A026.3 with Wine\u00A011, plus an experimental DirectX\u00A012 option on macOS\u00A026.4 and later.',
    kicker: 'Star Wars: The Old Republic · official Mac app, accelerated',
    screenshot: {
      light: swtorShot,
      dark: swtorShotDark,
      alt: 'The SWTOR on Mac window after an install, with the Play SWTOR button',
      caption: 'SWTOR on Mac · status: installed',
    },
    chips: ['Signed .dmg', 'macOS 26+', 'Apple Silicon', 'Self-updating'],
    requirements: [
      { label: 'Chip', value: 'Apple Silicon, M1 or later' },
      { label: 'macOS', value: '26 or later' },
      { label: 'Rosetta', value: 'Installed when you first open the official app' },
      { label: 'Game', value: 'Official SWTOR Mac app, opened once' },
      { label: 'Disk', value: 'About 2 GB free' },
    ],
    features: [
      { title: 'DirectX 9 → Metal', text: 'd9mt replaces the official OpenGL path and renders DirectX\u00A09 straight to Metal, with experimental DirectX\u00A012 in Settings.' },
      { title: 'macOS Game Mode', text: 'Prioritizes the game on CPU and GPU in full screen and lowers Bluetooth controller and audio latency.' },
      { title: 'Retina rendering', text: "Renders at your display's native resolution instead of upscaling a lower-resolution image." },
      { title: 'Updates itself', text: 'Installs app updates in one click. After a launcher update, opening SWTOR on Mac re-applies the hook automatically.' },
      { title: 'Collect Logs', text: 'Saves a zip for bug reports in one click, stripped of your account name and password.' },
      { title: 'Fully reversible', text: 'Uninstall restores the official app as Broadsword ships it and copies your game settings back.' },
    ],
    steps: [
      { title: 'Download the .dmg', text: 'Open it and drag SWTOR on Mac into Applications.' },
      { title: 'Quit the SWTOR launcher', text: 'Close both the launcher and the game if either is running.' },
      { title: 'Open SWTOR on Mac', text: 'Review the notice and click Install.' },
      { title: 'Click Play SWTOR', text: 'Launch from here, or open the official SWTOR app as usual.' },
    ],
  },
  swgl: {
    id: 'swgl',
    name: 'SWGL on Mac',
    short: 'SWGL',
    repo: 'jdrly/swgl-on-mac',
    game: 'Star Wars Galaxies · SWG Legends',
    tagline: 'Runs the official SWG Legends launcher natively and the game through Metal on Apple Silicon.',
    description:
      'SWG Legends has no official Mac client. SWGL on Mac downloads and runs the official launcher natively on Apple Silicon, then runs the game through Wine with d9mt rendering straight to Metal.',
    kicker: 'Star Wars Galaxies · SWG Legends on Apple Silicon',
    screenshot: {
      light: swglShot,
      dark: swglShotDark,
      alt: 'The SWGL on Mac Settings window, on the Game page',
      caption: 'SWGL on Mac · settings › game',
    },
    chips: ['Signed .dmg', 'macOS 26+', 'Apple Silicon', '~10 GB'],
    requirements: [
      { label: 'Chip', value: 'Apple Silicon, M1 or later' },
      { label: 'macOS', value: '26 or later' },
      { label: 'Rosetta', value: 'Installed automatically if missing' },
      { label: 'Disk', value: 'About 10 GB free for the game' },
    ],
    features: [
      { title: 'DirectX 9 → Metal', text: 'd9mt translates DirectX\u00A09 straight to Metal on Apple Silicon.' },
      { title: 'macOS Game Mode', text: 'Prioritizes the game on CPU and GPU in full screen and lowers Bluetooth controller and audio latency.' },
      { title: 'Retina rendering', text: "Renders at your display's native resolution instead of upscaling a lower-resolution image." },
      { title: 'Updates itself', text: 'Checks daily and updates only when you click Install, never interrupting a game.' },
      { title: 'Collect Logs', text: 'Saves a zip for bug reports in one click, stripped of your account name and password.' },
      { title: 'Official launcher', text: 'Uses the official SWG Legends launcher for login, installation, and game updates, just like on Windows.' },
    ],
    steps: [
      { title: 'Download the .dmg', text: 'Open it and drag SWGL on Mac into Applications.' },
      { title: 'Open SWGL on Mac', text: 'On first launch, it downloads the official SWG Legends launcher for you.' },
      { title: 'Log in and install', text: 'Sign in to the launcher and let it download the game, around 10 GB.' },
    ],
  },
};

/** SWGL's Rosetta advisory, per macOS version. Update when the macOS 28 version ships. */
export const swglMacosSupport = [
  { macos: 'macOS 26', status: 'play' },
  { macos: 'macOS 27', status: 'play' },
  { macos: 'macOS 28', status: 'hold' },
] as const;
