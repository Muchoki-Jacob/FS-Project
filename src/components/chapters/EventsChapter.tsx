"use client";
// Upcoming events, through the screen of "Watch it come alive": a theatre stage behind a closed red curtain. Scrolling on
// opens the curtain; its one spotlight comes on and the page ends there. The events lie on the floor as round pictures; the
// visitor presses one, the light swings to it, and its poster stands up with its details and ticket link, or "Sold out".
// The others wait at the side, dim and soft. The ticket page opens over the stage, at the side away from the poster.
import { useCallback, useEffect, useRef, useState, type CSSProperties } from "react";
import { COME_ALIVE_REST, comeAliveToStage, glideToEvents } from "@/content/comeAliveMotion";
import { copy } from "@/content/copy";
import { events, nextOnSale } from "@/content/events";
import { scrollThrough } from "@/animations/scrollEngine";
import { useIntoScreen } from "@/hooks/useIntoScreen";
import { useJourney } from "@/hooks/useJourney";
import { useSpotlight } from "@/hooks/useSpotlight";
import { useStageCurtain } from "@/hooks/useStageCurtain";
import { endHeading, placeAtEvents } from "@/lib/journeyStore";
import { COME_ALIVE_ID, EVENTS_RUNWAY_ID } from "@/lib/sectionIds";
import { lightPlace, stagePlace } from "@/lib/stagePlaces";
import { Spotlight } from "@/components/scene/Spotlight";
import { StageCurtain } from "@/components/scene/StageCurtain";
import { StageLamp } from "@/components/scene/StageLamp";
import { StagePoster } from "@/components/scene/StagePoster";
import { EventDetails } from "@/components/ui/EventDetails";
import { EventMark } from "@/components/ui/EventMark";
import { KeepScrolling } from "@/components/ui/KeepScrolling";
import { TicketWindow } from "@/components/ui/TicketWindow";
import { TitleWords } from "@/components/ui/TitleWords";
import type { FilmNight } from "@/types/content";

const text = copy.events;
const places = events.map((_, index) => stagePlace(index, events.length));
/** The page overlaps the stretch before it, so little scrolling passes between the two moves. */
const runwayStyle = { height: `${(1 + comeAliveToStage.scroll) * 100}lvh`, marginTop: `${(COME_ALIVE_REST - 1) * 100}lvh` };

/** "Keep scrolling" pressed before the closed curtain: seconds for the rest of the way. */
const curtainSeconds = comeAliveToStage.pressed / 2;

export function EventsChapter() {
  const { step, heading, scrollReady: reachable } = useJourney();
  const here = step === "events";
  const runwayRef = useRef<HTMLDivElement>(null);
  const sectionRef = useRef<HTMLElement>(null);
  const { lit, turns, shineOn, rest } = useSpotlight();
  /** The curtain is open and the light on. Scrolled back, every event lies down again before it closes. */
  const [open, setOpen] = useState(false);
  const onOpen = useCallback(
    (nowOpen: boolean) => {
      setOpen(nowOpen);
      if (!nowOpen) rest();
    },
    [rest],
  );
  useIntoScreen({ runwayRef, sectionRef, fromId: COME_ALIVE_ID, plan: comeAliveToStage, active: reachable, onPlace: placeAtEvents });
  useStageCurtain({ runwayRef, stageRef: sectionRef, active: reachable, onOpen });
  // Brought here by "Reserve your evening": the light goes to the next event on sale by itself.
  useEffect(() => {
    if (!open || !heading) return;
    const soon = window.setTimeout(() => {
      if (nextOnSale) shineOn(nextOnSale.id);
      endHeading();
    }, glideToEvents.lightAfter * 1000);
    return () => window.clearTimeout(soon);
  }, [open, heading, shineOn]);
  /** The event whose ticket page was opened last (it stays loaded when closed), and whether its window is open. */
  const [tickets, setTickets] = useState<{ event: FilmNight; side: "left" | "right"; open: boolean } | null>(null);
  const { to, narrowTo, aim } = lightPlace(places[events.findIndex((event) => event.id === lit)]);
  return (
    <>
      {reachable && <div ref={runwayRef} id={EVENTS_RUNWAY_ID} aria-hidden="true" style={runwayStyle} />}
      <section
        ref={sectionRef}
        aria-labelledby="events-title"
        aria-hidden={!here}
        inert={!here}
        data-open={open || undefined}
        data-picked={lit ? true : undefined}
        style={{ "--to": `${to}%`, "--narrow-to": `${narrowTo}%`, "--aim": aim } as CSSProperties}
        className="events-stage invisible fixed inset-0 z-17 overflow-hidden bg-(image:--stage-ground) opacity-0 data-moving:will-change-[opacity]"
      >
        <div className="stage-world absolute inset-0">
          <div aria-hidden="true" className="stage-boards absolute inset-x-0 bottom-0" />
          <Spotlight on={open} held={lit !== null} turns={turns} />
          <ul aria-labelledby="events-title">
            {events.map((event, index) => {
              const { slot, wait, narrowSlot, narrowWait, detailsSide } = places[index];
              const state = event.id === lit ? "lit" : lit ? "aside" : "lying";
              const { poster } = event;
              const where = { "--slot": `${slot}%`, "--wait": `${wait}%`, "--narrow-slot": `${narrowSlot}%`, "--narrow-wait": `${narrowWait}%` };
              return (
                <li
                  key={event.id}
                  data-place={state}
                  className="stage-event pointer-events-none absolute inset-0 data-[place=lit]:z-2"
                  style={{ ...where, "--shape": poster.width / poster.height, "--focus": poster.focus, "--turn": index } as CSSProperties}
                >
                  <EventMark
                    name={event.title}
                    status={`${event.shortDay}, ${event.soldOut ? text.statusSoldOut : text.statusOpen}`}
                    state={state}
                    ready={open}
                    onChoose={() => shineOn(event.id)}
                  />
                  <StagePoster poster={poster} />
                  <EventDetails
                    name={event.title}
                    lines={[event.day, event.venue, event.time]}
                    prices={event.prices}
                    ticketUrl={event.soldOut ? null : event.ticketUrl}
                    onTickets={() => setTickets({ event, side: detailsSide, open: true })}
                    ticketLabel={text.ticketLabel}
                    soldOutLabel={text.soldOut}
                    side={detailsSide}
                  />
                </li>
              );
            })}
          </ul>
        </div>
        <StageCurtain />
        <StageLamp />
        <h2
          id="events-title"
          data-stage-title
          className="stage-title pointer-events-none absolute inset-x-0 top-(--stage-title-top) text-center text-(length:--stage-title-size) leading-none"
        >
          <TitleWords {...text.title} />
        </h2>
        {!open && (
          <div data-stage-cue className="absolute inset-x-0 bottom-0 flex justify-center">
            <KeepScrolling label={text.keepScrolling} onPress={() => scrollThrough(EVENTS_RUNWAY_ID, curtainSeconds)} />
          </div>
        )}
      </section>
      {tickets && (
        <TicketWindow
          key={tickets.event.id}
          open={tickets.open}
          onClose={() => setTickets({ ...tickets, open: false })}
          side={tickets.side}
          title={tickets.event.title}
          url={tickets.event.ticketUrl}
          {...text.ticketWindow}
        />
      )}
    </>
  );
}
