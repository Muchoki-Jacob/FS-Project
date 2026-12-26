Custom React hooks (scroll progress, reduced motion, WebGL support, page visibility, scroll lock,
Escape key, image preloading with a longest wait, gate state, the gate sequence, the garden sway and the palm sway,
device profile, the shared journey state, the walk and video after "Walk In", waiting for the
landing to load, downloading the clip in full before it plays,
and the sunset).
- `useMomentArc.ts`: runs the hero cards' row while the hero is shown.
- `useIntoScreen.ts`: ties the move from one section into the next, through its big screen, to the scroll.
- `useSpotlight.ts`: which event the events stage's light is on (pressed, tapped or chosen by keyboard).
- `useStageCurtain.ts`: ties the stage's curtain to the scroll.
- `useGlidingMark.ts`: keeps the glass bar's highlight behind the pressed name, and that name in view.
- `useScreenVideo.ts`: plays a video on the big screen while it is in view, with pause and sound.
- `useScrollRail.ts`: the scrollbar's place, and dragging it.
- `useModal.ts`: opens and closes a dialog over the page.
- `useWayToEvents.ts`: the glide to the events when "Reserve your evening" is pressed.
- `useDoorwaySeat.ts`: where the "Step In" ticket stands between the open doors.
- `useSiteSound.ts`: the site's sound, on or off.
