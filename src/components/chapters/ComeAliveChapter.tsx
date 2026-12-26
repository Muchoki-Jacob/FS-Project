"use client";
// "Watch it come alive", after the hero: the crowd close to the big screen, and two rows to choose what plays on it, the
// places Film Sunset has been (one glass bar of names) and the parts of the night (simple cards). Scrolling on
// from the hero goes into its screen, and this section appears there (animations/intoScreen.ts); scrolling on again goes
// into this screen in the same way, to the events stage.
import { useRef, useState } from "react";
import { bulbTwinkles } from "@/animations/heroSparkle";
import { scrollThrough } from "@/animations/scrollEngine";
import { choiceVideos, crowdBulbGlow, crowdBulbs, crowdImage, crowdScreen, crowdScreenEdge, crowdScreenFrame, firstChoice, partPictures } from "@/content/comeAlive";
import { comeAliveToStage, heroToScreen } from "@/content/comeAliveMotion";
import { copy } from "@/content/copy";
import { useIntoScreen } from "@/hooks/useIntoScreen";
import { useJourney } from "@/hooks/useJourney";
import { usePageVisible } from "@/hooks/usePageVisible";
import { placeAtComeAlive } from "@/lib/journeyStore";
import { COME_ALIVE_ID, COME_ALIVE_RUNWAY_ID, EVENTS_RUNWAY_ID, HERO_ID } from "@/lib/sectionIds";
import { CrowdBackdrop } from "@/components/scene/CrowdBackdrop";
import { ScreenNote } from "@/components/scene/ScreenNote";
import { ScreenSlides } from "@/components/scene/ScreenSlides";
import { ScreenVideo } from "@/components/scene/ScreenVideo";
import { ChoiceCard } from "@/components/ui/ChoiceCard";
import { GlideBar } from "@/components/ui/GlideBar";
import { KeepScrolling } from "@/components/ui/KeepScrolling";
import { TitleWords } from "@/components/ui/TitleWords";

const text = copy.comeAlive;
const bulbs = bulbTwinkles([{ spots: crowdBulbs, glow: crowdBulbGlow }]);
/** The cards arrive after the title and the places. */
const CARDS_FROM = 2;
const nameOf = (id: string) => [...text.places, ...text.parts].find((choice) => choice.id === id)?.name ?? id;

export function ComeAliveChapter() {
  const { step, scrollReady: reachable } = useJourney();
  const here = step === "comeAlive";
  const runwayRef = useRef<HTMLDivElement>(null);
  const sectionRef = useRef<HTMLElement>(null);
  const [chosen, setChosen] = useState<string>(firstChoice);
  const [touched, setTouched] = useState(false);
  const pageVisible = usePageVisible();
  const video = choiceVideos[chosen];
  const photos = partPictures[chosen];
  useIntoScreen({ runwayRef, sectionRef, fromId: HERO_ID, plan: heroToScreen, active: reachable, onPlace: placeAtComeAlive });
  const choose = (id: string) => {
    setChosen(id);
    setTouched(true);
  };
  return (
    <>
      {/* The stretch of page that is scrolled through; both sections stay fixed over it. */}
      {reachable && <div ref={runwayRef} id={COME_ALIVE_RUNWAY_ID} aria-hidden="true" style={{ height: `${(1 + heroToScreen.scroll) * 100}lvh` }} />}
      <section
        ref={sectionRef}
        id={COME_ALIVE_ID}
        aria-labelledby="come-alive-title"
        aria-hidden={!here}
        inert={!here}
        className="invisible fixed inset-0 z-16 data-moving:will-change-[opacity] overflow-hidden bg-night-deep opacity-0"
      >
        <div data-camera className="absolute inset-0 origin-top-left">
          <CrowdBackdrop
            src={crowdImage.src}
            alt={text.imageAlt}
            width={crowdImage.width}
            height={crowdImage.height}
            screen={crowdScreen}
            screenEdge={crowdScreenEdge}
            frame={crowdScreenFrame}
            bulbs={bulbs}
            near={touched}
          >
            {video && (
              <ScreenVideo key={chosen} clip={video} name={nameOf(chosen)} words={text.video} active={here && pageVisible} />
            )}
            {photos && <ScreenSlides key={chosen} photos={photos} name={nameOf(chosen)} nextLabel={text.nextPicture} active={here && pageVisible} />}
            {!video && !photos && <ScreenNote key={chosen} note={text.videoSoon} />}
          </CrowdBackdrop>
        </div>
        <div aria-hidden="true" data-arrives className="pointer-events-none absolute inset-x-0 bottom-0 h-2/5 bg-(image:--crowd-shade)" />
        <h2
          id="come-alive-title"
          data-arrives
          data-leaves="left"
          className="absolute inset-x-0 top-(--come-alive-title-top) px-5 text-center text-(length:--come-alive-title-size) leading-none"
        >
          <TitleWords {...text.title} />
        </h2>
        <div data-arrives data-leaves="left" data-order={1} className="absolute inset-x-0 top-(--places-top)">
          <GlideBar label={text.placesLabel} choices={text.places} chosen={chosen} onChoose={choose} />
        </div>
        <ul
          aria-label={text.partsLabel}
          data-leaves="right"
          className="absolute inset-x-0 bottom-(--choices-bottom) mx-auto grid max-w-7xl grid-cols-6 gap-3.5 px-6 portrait:grid-cols-3 portrait:gap-x-2 portrait:gap-y-3.5 portrait:px-5"
        >
          {text.parts.map((part, index) => (
            <li key={part.id} data-arrives data-order={CARDS_FROM + index}>
              <ChoiceCard name={part.name} chosen={part.id === chosen} onChoose={() => choose(part.id)} />
            </li>
          ))}
        </ul>
        <div data-arrives data-leaves="left" data-order={1} className="absolute inset-x-0 bottom-0 flex justify-center">
          <KeepScrolling label={text.keepScrolling} onPress={() => scrollThrough(EVENTS_RUNWAY_ID, comeAliveToStage.pressed)} />
        </div>
      </section>
    </>
  );
}
