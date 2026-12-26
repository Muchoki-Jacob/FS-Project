"use client";
// Journey-wide header: the site header, with a soft light pool behind the logo once the visitor has left the
// landing (the scenes after it grow darker), and at the right "Reserve your evening" beside the site's sound
// switch. It comes once the gate is open, takes the visitor on to the events from wherever they are, and goes once
// they are there, where each event has its own ticket button.
import { copy } from "@/content/copy";
import { brandLogo } from "@/content/brand";
import { useJourney } from "@/hooks/useJourney";
import { useSiteSound } from "@/hooks/useSiteSound";
import { useWayToEvents } from "@/hooks/useWayToEvents";
import { headForEvents } from "@/lib/journeyStore";
import { Header } from "@/components/ui/Header";
import { ReserveButton } from "@/components/ui/ReserveButton";
import { SoundButton } from "@/components/ui/SoundButton";

export function JourneyHeader() {
  const { step } = useJourney();
  const { on, playing, toggle } = useSiteSound();
  useWayToEvents();
  const { reserveLabel, soundLabel, soundOnHint, soundOffHint } = copy.header;
  return (
    <Header logoSrc={brandLogo.src} logoWidth={brandLogo.width} logoHeight={brandLogo.height} logoAlt={copy.brandName} backed={step !== "gate"}>
      <ReserveButton label={reserveLabel} visible={step !== "gate" && step !== "events"} onPress={headForEvents} />
      <SoundButton on={on} playing={playing} onToggle={toggle} label={soundLabel} hint={on ? soundOffHint : soundOnHint} />
    </Header>
  );
}
