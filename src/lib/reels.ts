import type { ApplianceValue } from '@/lib/services';

/**
 * Short vertical case-study videos shown in the home page "Case studies" row.
 *
 * To add one:
 *  1. Export the video as MP4 (H.264, 1080x1920 or 720x1280, ideally under 10 MB)
 *     and save it in /public/videos/case-studies/.
 *  2. Optional but recommended: save a JPG cover of the same name in the same folder.
 *     Without one, the card shows the video's first frame.
 *  3. Add an entry below. The section stays hidden while this list is empty.
 */
export interface Reel {
  /** File name without extension, e.g. "washer-drain-pump" → /videos/case-studies/washer-drain-pump.mp4 */
  slug: string;
  /** The symptom, as a short label on the cover card and in the player. */
  title: string;
  /** What we found and how we fixed it, in two or three sentences. Shown in the player and used as the video description for search. */
  caption: string;
  /** Pre-selects the appliance when a viewer books from this video. */
  appliance?: ApplianceValue;
  /** True when /videos/case-studies/<slug>.jpg exists. */
  hasCover?: boolean;
  /** ISO date the video was published, e.g. "2026-11-20". Enables video structured data. */
  published?: string;
  /** Length in seconds. Used in structured data only. */
  seconds?: number;
}

export const reels: Reel[] = [
  {
    slug: 'dryer-broken-belt',
    title: "Dryer won't start: broken belt",
    caption:
      'The display worked, but pressing Start did nothing. Hair and lint had packed around the idler pulley and drum rollers until the drive belt snapped. New belt, new idler pulley, and a full clean-out of the cabinet.',
    appliance: 'Dryer',
    hasCover: true,
    published: '2026-12-11',
    seconds: 40,
  },
  {
    slug: 'samsung-range-slow-preheat',
    title: 'Samsung oven slow to preheat',
    caption:
      'It never reached the set temperature, and it was not a bad heating element. The relays on the main power control board kept clicking, so the bake and broil elements only got power on and off. A new board fixed it.',
    appliance: 'Oven / Range',
    hasCover: true,
    published: '2026-12-11',
    seconds: 44,
  },
  {
    slug: 'whirlpool-washer-f9e1',
    title: "Whirlpool washer F9 E1, won't drain",
    caption:
      'The drain filter, hose and the rest of the drain path were all clear, so it was not a clog. The drain pump motor had failed. New pump for model WFW75HEFW0, test cycle run, and the code is gone.',
    appliance: 'Washer',
    hasCover: true,
    published: '2026-12-11',
    seconds: 40,
  },
  {
    slug: 'kenmore-dryer-control-board',
    title: "Kenmore Elite dryer won't start",
    caption:
      'In Beacon Falls, CT: strange noises, no cycle, then an error code. The belt, door switch, thermostats and heating element all tested fine. The main control board was the culprit.',
    appliance: 'Dryer',
    hasCover: true,
    published: '2026-12-11',
    seconds: 50,
  },
];

export const reelVideoPath = (reel: Reel) => `/videos/case-studies/${reel.slug}.mp4`;
export const reelCoverPath = (reel: Reel) =>
  reel.hasCover ? `/videos/case-studies/${reel.slug}.jpg` : undefined;
