// From one section into the next through its big screen, led by the scroll (the hero to "Watch it come alive", and that to
// the events stage): the words slide off to the left and the cards to the right while the camera pushes in on the big
// screen. As the screen comes to fill the window it fades away, and the next section appears there, at its full size
// and in its place. The camera only ever goes forward.
import { fillingSpot, layerTransform, spotBetween, type ScreenSpot } from "@/lib/screenZoom";
import type { IntoScreenPlan, Stretch } from "@/types/intoScreen";
import { smoothstep } from "./easing";
import { rangeProgress } from "./progressMath";

/** Found inside the two sections by these attributes: what slides off (left or right), the first one's photo and its screen, and what fades in. */
const LEAVES = "[data-leaves]";
const CAMERA = "[data-camera]";
const SCREEN = "[data-big-screen]";
const ARRIVES = "[data-arrives]";

const find = (root: HTMLElement, selector: string) => root.querySelector<HTMLElement>(selector);
const findAll = (root: HTMLElement, selector: string) => Array.from(root.querySelectorAll<HTMLElement>(selector));
/** An item's turn in its group, from its attribute `data-order`. */
const orderOf = (item: HTMLElement) => Number(item.dataset.order ?? 0);
const eased = (progress: number, { start, length }: Stretch) =>
  smoothstep(rangeProgress(progress, start, start + length));

/** The big screen at rest and when it fills the window. */
type Way = { rest: ScreenSpot; filling: ScreenSpot };

/** Prepares the move between the two sections; returns `show`, which draws it at a scroll progress from 0 to 1. */
export function createIntoScreen(from: HTMLElement, section: HTMLElement, plan: IntoScreenPlan, calm: boolean) {
  const camera = find(from, CAMERA);
  let way: Way | null = null;
  // Reduced motion may be switched on part-way: nothing may stay slid off, moved or half faded.
  if (calm) {
    for (const item of [camera, ...findAll(from, LEAVES), ...findAll(section, ARRIVES)]) {
      if (item) item.style.transform = item.style.opacity = "";
    }
  }

  /** Measures the screen at rest; again whenever the window changes. */
  const measure = () => {
    if (!camera) return;
    camera.style.transform = "";
    const box = find(camera, SCREEN)?.getBoundingClientRect();
    if (!box?.width) return;
    const size = { width: window.innerWidth, height: window.innerHeight };
    const rest = { x: box.left + box.width / 2, y: box.top + box.height / 2, width: box.width };
    way = { rest, filling: fillingSpot(size, box.width / box.height) };
  };

  const moveCamera = (progress: number) => {
    if (!way || !camera) return;
    camera.style.transform = layerTransform(way.rest, spotBetween(way.rest, way.filling, eased(progress, plan.zoom)));
    camera.style.opacity = String(1 - eased(progress, plan.fadeOut));
  };

  const show = (progress: number) => {
    const { leave, arrive } = plan;
    const changed = eased(progress, calm ? plan.calmChange : plan.fadeIn);
    // Clear but there from the start, so it is already drawn when the visitor scrolls (it is `inert` until they arrive).
    section.style.visibility = "visible";
    section.style.opacity = String(changed);
    // Covered in full, the first section need not be drawn (globals.css). Its own style is left alone: a section in the
    // middle of the page is reached by one of these moves and left by another.
    const covered = changed >= 1;
    from.toggleAttribute("data-covered", covered);
    // While moving, each picture is one ready-drawn layer and its bulbs hold still, so the zoom stays smooth.
    from.toggleAttribute("data-moving", progress > 0 && !covered);
    section.toggleAttribute("data-moving", progress < 1);
    if (calm) return;
    for (const item of findAll(from, LEAVES)) {
      const gone = eased(progress, { start: leave.start + orderOf(item) * leave.stagger, length: leave.length });
      const side = item.dataset.leaves === "right" ? 1 : -1;
      // Nothing at rest carries a transform, so the section stays exactly as it was until the visitor scrolls.
      item.style.transform = gone > 0 ? `translateX(${side * gone * leave.distance}vw)` : "";
    }
    for (const item of findAll(section, ARRIVES)) {
      item.style.opacity = String(eased(progress, { start: arrive.start + orderOf(item) * arrive.stagger, length: arrive.length }));
    }
    moveCamera(progress);
  };

  return { measure, show };
}
