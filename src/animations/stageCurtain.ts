// The events stage's curtain, opened by the scroll: the cloth is drawn aside, the light on it goes out and the title rises to
// its place. With reduced motion the closed curtain only fades away, and the title stands in its place from the start.
import { curtainCloth, curtainPlan as plan, curtainShape } from "@/content/eventsStage";
import { drawCurtain } from "@/lib/curtainDrawing";
import type { Stretch } from "@/types/intoScreen";
import { smoothstep } from "./easing";
import { rangeProgress } from "./progressMath";

/** Found inside the stage by these attributes. */
const CLOTH = "canvas[data-stage-cloth]";
const CLOSED_LIGHT = "[data-stage-closed-light]";
const TITLE = "[data-stage-title]";
const CUE = "[data-stage-cue]";
/** Set on the title: 1 while the curtain is closed, 0 once the title is in its place (styles/stage-curtain.css). */
const CLOSED = "--closed";
/** The dark on the cloth away from the light. */
const SHADE = "--color-stage-black";

const eased = (progress: number, { start, length }: Stretch) => smoothstep(rangeProgress(progress, start, start + length));

/** Prepares the curtain; `show` draws it at the progress (0 to 1) of the whole scroll to the stage. */
export function createStageCurtain(stage: HTMLElement, calm: boolean, onOpen: (open: boolean) => void) {
  const canvas = stage.querySelector<HTMLCanvasElement>(CLOTH);
  const context = canvas?.getContext("2d") ?? null;
  const closedLight = stage.querySelector<HTMLElement>(CLOSED_LIGHT);
  const title = stage.querySelector<HTMLElement>(TITLE);
  const cue = stage.querySelector<HTMLElement>(CUE);
  const shade = getComputedStyle(stage).getPropertyValue(SHADE).trim();
  const cloth = new Image();
  let amount = 0;
  let drawn: number | null = null;

  const draw = () => {
    const opened = calm ? 0 : amount;
    if (!canvas?.height || !context || !cloth.naturalWidth || opened === drawn) return;
    drawn = opened;
    drawCurtain(context, cloth, canvas, opened, curtainShape, shade);
  };
  cloth.onload = draw;
  cloth.src = curtainCloth;

  /** Fits the canvas to the stage; again whenever the window changes. */
  const measure = () => {
    if (!canvas) return;
    canvas.width = canvas.clientWidth;
    canvas.height = canvas.clientHeight;
    drawn = null;
    draw();
  };

  const show = (progress: number) => {
    amount = rangeProgress(progress, plan.opens.start, plan.opens.start + plan.opens.length);
    draw();
    if (canvas) canvas.style.opacity = calm ? String(1 - smoothstep(amount)) : "";
    if (closedLight) closedLight.style.opacity = String(1 - eased(amount, plan.lightOut));
    if (cue) cue.style.opacity = String(1 - eased(amount, plan.cueOut));
    title?.style.setProperty(CLOSED, calm ? "0" : String(1 - eased(amount, plan.title)));
    onOpen(amount >= plan.openAt);
  };

  return { measure, show };
}
