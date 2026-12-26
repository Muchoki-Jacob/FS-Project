// "Watch it come alive", the section after the hero: its photo (the crowd close to the big screen), what is measured in
// it, and what each choice shows on that screen. Positions are shares (%) of the photo.

import type { ScreenClip } from "@/types/comeAlive";

/** The user's close-up photo, levelled and with one sponsor tag filled in (2026-12-21); nothing else is changed. */
export const crowdImage = { src: "/images/come-alive/crowd-screen.jpg", width: 2192, height: 1538 } as const;

/** The big screen's picture in the photo (x, y, width, height in %): where every choice shows. */
export const crowdScreen = { x: 30.2, y: 35.3, width: 41.7, height: 31.5 } as const;

/** The screen's frame and the logo on its skirt, cut out of the photo to be shown clear above the dim. */
export const crowdScreenFrame = "polygon(27.5% 33.5%, 28.3% 32.6%, 72.7% 32.6%, 73.4% 33.5%, 73.2% 78.8%, 27.4% 78.8%)";
/** The picture's own corners inside `crowdScreen`, so what plays there sits exactly in the frame. */
export const crowdScreenEdge = "polygon(0.9% 0.3%, 99.3% 0.3%, 99.8% 99.5%, 0.2% 99.5%)";

/** The bulbs on the string at the photo's left (x %, y %), and each one's glow (a share, %, of the photo's width). */
export const crowdBulbs: readonly (readonly [number, number])[] = [
  [18.2, 4.5], [17.2, 6.0], [16.4, 7.4], [15.3, 9.4], [15.4, 10.9], [14.4, 12.3], [13.5, 13.4], [12.6, 15.2],
  [12.0, 16.0], [11.0, 17.3], [10.7, 18.4], [9.9, 18.8], [8.6, 19.4], [7.8, 20.5], [7.4, 22.3], [6.9, 24.3],
  [6.7, 26.2], [5.7, 27.7], [5.1, 29.1], [4.9, 31.5], [4.2, 33.6], [3.6, 35.2], [2.9, 37.0], [2.6, 38.8],
  [2.0, 40.5], [1.5, 41.5], [1.0, 42.4], [0.5, 43.4],
];
export const crowdBulbGlow = 2;

const MOMENTS = "/images/hero/moments";

/**
 * What each part of the night shows (stand-ins until the user's videos arrive), by its id in `copy.comeAlive.parts`.
 * Cinema shows none of its own: the film already on the screen in the photo. A choice with a video
 * (`choiceVideos`) shows that instead; the other places have only their coming video so far.
 */
export const partPictures: Readonly<Record<string, { readonly src: string } | undefined>> = {
  performance: { src: "/images/come-alive/evening-crowd.jpg" },
  vendors: { src: `${MOMENTS}/picnic-by-the-tents.jpg` },
  food: { src: `${MOMENTS}/chatting-in-camp-chairs.jpg` },
  games: { src: `${MOMENTS}/laughing-on-blankets.jpg` },
  dance: { src: `${MOMENTS}/relaxing-on-bean-bags.jpg` },
};

/**
 * The videos given so far, by the choice's id. Spotlight is the user's tall phone video of the NTV interview, served as
 * delivered: its picture lies in a band across the middle, so only that band is shown, logo and captions whole.
 */
export const choiceVideos: Readonly<Record<string, ScreenClip | undefined>> = {
  spotlight: {
    src: "/videos/spotlight.mp4",
    // The directors and the host together, a still from the video at 23 s (the user's choice).
    cover: "/images/come-alive/spotlight-interview.jpg",
    width: 720,
    part: { x: 22, y: 434, width: 685, height: 363 },
  },
};

/** The choice already on the screen when the visitor arrives. */
export const firstChoice = "cinema";
