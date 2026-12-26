// The main next step on a scene when it leads somewhere (a link, not a button), such as "Talk to us": the cream pill
// of ActionButton over a scene, a warm glowing sunset pill over a night scene, or an ink pill on a light surface.
import { ACTION_BUTTON_CLASS, ACTION_GLOW_CLASS, ACTION_ON_LIGHT_CLASS } from "./buttonStyles";

const SURFACE_CLASS = { scene: ACTION_BUTTON_CLASS, glow: ACTION_GLOW_CLASS, light: ACTION_ON_LIGHT_CLASS } as const;

type ActionLinkProps = {
  label: string;
  href: string;
  /** "scene" (default): over a picture. "glow": a warm invitation over a night scene. "light": on a light surface. */
  surface?: keyof typeof SURFACE_CLASS;
};

export function ActionLink({ label, href, surface = "scene" }: ActionLinkProps) {
  return (
    <a href={href} className={SURFACE_CLASS[surface]}>
      {label}
      {surface === "glow" && (
        // A small arrow that leans forward under the pointer: this leads somewhere.
        <span aria-hidden="true" className="transition-transform duration-300 group-hover:translate-x-1">
          &rarr;
        </span>
      )}
    </a>
  );
}
