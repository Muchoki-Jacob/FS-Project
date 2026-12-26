// "Watch it come alive", the section after the hero: its photo (the crowd close to the big screen), what is measured in
// it, and what each choice shows on that screen. Positions are shares (%) of the photo.

import type { ScreenClip, ScreenPhoto } from "@/types/comeAlive";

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

const NIGHTS = "/images/come-alive/nights";
/** The photos of one part of the night, `<part>-1.jpg` onward in showing order, from what each shows. */
const nightPhotos = (part: string, shows: readonly string[]): readonly ScreenPhoto[] => shows.map((alt, index) => ({ src: `${NIGHTS}/${part}-${index + 1}.jpg`, alt }));

/**
 * The photos each part of the night moves through, 7 each (on request, 2026-12-26), by its id in `copy.comeAlive.parts`: the
 * user's own, cropped to the screen's shape. Live Performance shows the host and the dancing until there are photos of a
 * singer or a guitarist. The places have only their videos (`choiceVideos`).
 */
export const partPictures: Readonly<Record<string, readonly ScreenPhoto[] | undefined>> = {
  cinema: nightPhotos("cinema", [
    "guests on hay bales before the big Film Sunset screen",
    "the film starting as the crowd settles in",
    "the tents, the crowd and the screen at dusk",
    "friends watching the screen under string lights",
    "a film playing in the dark",
    "the whole lawn watching under the lights",
    "a couple watching beneath the festoon lights",
  ]),
  moments: nightPhotos("moments", [
    "two friends laughing on the blankets",
    "a couple wrapped in blankets, smiling",
    "friends relaxing on cushions",
    "a couple reading together on the grass",
    "friends taking a selfie",
    "a couple on the lawn",
    "friends posing at the Film Sunset wall",
  ]),
  games: nightPhotos("games", [
    "friends playing Jenga",
    "a game of darts",
    "four friends behind a giant connect four",
    "a guest dropping a piece into connect four",
    "a guest throwing a bean bag",
    "giant Jenga on the lawn",
    "a ring toss",
  ]),
  vendors: nightPhotos("vendors", [
    "patterned clothes on a rail",
    "fabrics, caps and scarves on a stall",
    "guests at a busy stall",
    "two guests in front of the tents",
    "guests gathered at a stall",
    "guests signing up at a table",
    "two people at a book stall at night",
  ]),
  performance: nightPhotos("performance", [
    "the host on the microphone",
    "the host with two guests on stage",
    "the host performing with two guests",
    "the host on the microphone among the crowd",
    "guests dancing under the lights",
    "friends dancing on the blankets",
    "the crowd dancing before the screen",
  ]),
  food: nightPhotos("food", [
    "chicken on the grill",
    "cupcakes and fresh coconuts",
    "juices, coffee and samosas",
    "fresh scones",
    "the bar team with their drinks",
    "the ice cream stand",
    "guests enjoying their food",
  ]),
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
