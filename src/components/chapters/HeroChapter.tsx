"use client";
// Hero chapter, through the tunnel: a night session, held still under the sunset night glow, only its festoon bulbs
// twinkling and its big screen bright, with Film Sunset telling the visitor what its nights are: a bold headline and
// one short story paragraph, an invitation to plan a private screening ("Talk to us"), then the evening as photo cards in a row. The photo
// is mounted (and loaded) from the start, hidden, so it is ready the moment the walk hands over; it dissolves in over
// the push into the tunnel (or fades in on Skip), and the words and moments rise in one after another. Scrolling on slides them
// off to the sides and zooms into the big screen (`data-leaves`, `data-camera`: animations/intoScreen.ts).
import { heroTwinkles } from "@/animations/heroSparkle";
import { scrollThrough } from "@/animations/scrollEngine";
import { heroToScreen } from "@/content/comeAliveMotion";
import { copy } from "@/content/copy";
import { heroFocus, heroImage, heroMoments, heroScreen, heroTimings } from "@/content/hero";
import { links } from "@/content/links";
import { useJourney } from "@/hooks/useJourney";
import { useMomentArc } from "@/hooks/useMomentArc";
import { isPastWalk } from "@/lib/journeyStore";
import { COME_ALIVE_RUNWAY_ID, HERO_ID } from "@/lib/sectionIds";
import { HeroBackdrop } from "@/components/scene/HeroBackdrop";
import { InviteCard } from "@/components/ui/InviteCard";
import { KeepScrolling } from "@/components/ui/KeepScrolling";
import { MomentCard } from "@/components/ui/MomentCard";
import { StoryParagraph } from "@/components/ui/StoryParagraph";
import { TitleWords } from "@/components/ui/TitleWords";

const text = copy.hero;
const bulbs = heroTwinkles();
const { wordsAfter, between } = heroTimings;
/** When each part rises in: the headline, its story, the invitation and the first card together, then each next card. */
const riseAt = (order: number) => wordsAfter + order * between;
/** A card's width: most of a phone's width, so the next one peeks in at the side; fixed on a larger screen. */
const CARD_WIDTH = "w-[58vw] max-w-64 sm:w-64";
/** Until the hero shows, its words and cards wait to rise in. */
const WAITING = "[&_.animate-moment-rise]:[animation-play-state:paused]";

export function HeroChapter() {
  const { step } = useJourney();
  // Still there, behind the next section, so scrolling back finds it as it was.
  const shown = isPastWalk(step);
  // Its words and cards are built while the visitor stands at the open gate, unseen, so nothing stalls as it dissolves in.
  const built = step !== "gate";
  const here = step === "hero";
  const rowRef = useMomentArc(built);
  return (
    <section
      id={HERO_ID}
      aria-labelledby="hero-opening"
      aria-hidden={!here}
      inert={!here}
      className={`fixed inset-0 z-15 overflow-hidden bg-ink transition-opacity ${shown ? "opacity-100" : `pointer-events-none opacity-0 ${WAITING}`}`}
      style={{ transitionDuration: `${heroTimings.appear}s` }}
    >
      <div data-camera className="absolute inset-0 origin-top-left">
        <HeroBackdrop
          src={heroImage.src}
          alt={text.imageAlt}
          width={heroImage.width}
          height={heroImage.height}
          focus={heroFocus}
          bulbs={bulbs}
          screen={heroScreen}
        />
      </div>
      {/* The sunset night glow: night darkness from above, a warm glow low on the horizon (the look of every page after this). */}
      <div aria-hidden="true" className="absolute inset-0 bg-(image:--night-glow-sky)" />
      <div aria-hidden="true" className="absolute inset-0 bg-(image:--night-glow-horizon) mix-blend-screen" />
      {built && (
        // A phone: the words, then the curved row of cards at the bottom. A wide screen: the headline on one line across
        // the open sky (on request, 2026-12-21), under it the story at the left and the row at the right, so the big
        // screen in the photo stays in view between them.
        <div className="absolute inset-0 flex flex-col overflow-y-auto overflow-x-hidden [scrollbar-width:none] pb-[max(1rem,env(safe-area-inset-bottom))] pt-24 sm:pt-32 lg:grid lg:grid-cols-[minmax(0,1fr)_minmax(0,46rem)] lg:grid-rows-[auto_1fr] lg:items-start lg:pb-6 lg:pt-28">
          <h1
            id="hero-opening"
            data-leaves="left"
            className="animate-moment-rise px-[max(1.5rem,5vw)] text-5xl leading-none opacity-0 max-lg:mt-auto sm:text-6xl lg:col-span-2 lg:text-(length:--hero-headline-size)"
            style={{ animationDelay: `${riseAt(0)}s` }}
          >
            <TitleWords {...text.headline} />
          </h1>
          <div className="px-[max(1.5rem,5vw)] text-cream text-shadow-lift">
            <div data-leaves="left" data-order={1} className="animate-moment-rise opacity-0" style={{ animationDelay: `${riseAt(1)}s` }}>
              {/* The lead-in as a small pink label with a short rule before it, so the story reads as an invitation. */}
              <p className="mt-4 flex lg:mt-6 items-center gap-3 font-label text-xs font-semibold uppercase tracking-[0.3em] text-blossom-pink">
                <span aria-hidden="true" className="h-px w-8 bg-(image:--sunset-text)" />
                {text.storyLead}
              </p>
              <div className="mt-2 max-w-xl lg:mt-4">
                <StoryParagraph parts={text.story} />
              </div>
            </div>
            <div data-leaves="left" data-order={2} className="mt-4 max-w-sm animate-moment-rise opacity-0 lg:mt-6" style={{ animationDelay: `${riseAt(2)}s` }}>
              <InviteCard question={text.privateQuestion} actionLabel={text.contactLabel} href={links.contact} />
            </div>
          </div>
          {/* One row that scrolls sideways: a straight line on a wide screen, a curved track on a smaller one, each card
              sinking and turning the further it is from the middle (on request). Padded so the first and last card can reach the middle; on a
              wide screen its ends fade, so cards slide in and out softly rather than at a hard edge. */}
          <ul
            ref={rowRef}
            data-leaves="right"
            data-order={1}
            aria-label={text.momentsLabel}
            className="mt-2 flex shrink-0 snap-x snap-mandatory gap-4 overflow-x-auto overflow-y-hidden px-[calc(50%-29vw)] pb-12 pt-5 sm:pb-20 sm:pt-6 [scrollbar-width:none] sm:px-[calc(50%-8rem)] lg:mt-0 lg:gap-6 lg:[mask-image:linear-gradient(90deg,transparent,black_14%,black_86%,transparent)]"
          >
            {heroMoments.map((moment, index) => (
              <li key={moment.src} className={`shrink-0 snap-center ${CARD_WIDTH}`}>
                <MomentCard src={moment.src} width={moment.width} height={moment.height} tilt={moment.tilt} {...text.moments[index]} delay={riseAt(index + 2)} />
              </li>
            ))}
          </ul>
        </div>
      )}
      {built && (
        <div data-leaves="left" className="pointer-events-none absolute inset-x-0 bottom-[max(0.25rem,env(safe-area-inset-bottom))] flex justify-center [@media(max-height:28rem)]:justify-end [@media(max-height:28rem)]:pr-10">
          <div className="pointer-events-auto animate-moment-rise opacity-0" style={{ animationDelay: `${riseAt(heroMoments.length + 2)}s` }}>
            <KeepScrolling label={text.keepScrolling} onPress={() => scrollThrough(COME_ALIVE_RUNWAY_ID, heroToScreen.pressed)} />
          </div>
        </div>
      )}
    </section>
  );
}
