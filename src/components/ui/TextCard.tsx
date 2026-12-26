// Text card: a soft translucent panel that keeps one short message readable over the moving scene.
import type { ReactNode } from "react";

type TextCardProps = {
  heading?: string;
  body?: string;
  visible: boolean;
  /** Optional action under the text, e.g. a button. */
  children?: ReactNode;
};

export function TextCard({ heading, body, visible, children }: TextCardProps) {
  return (
    <div
      inert={!visible}
      className={`relative z-10 max-w-xs rounded-2xl bg-ink/80 px-8 py-6 text-center shadow-lg backdrop-blur-md transition duration-700 ${
        visible ? "opacity-100" : "opacity-0 motion-safe:translate-y-4"
      }`}
    >
      {heading && <h2 className="font-display text-3xl leading-tight text-sky-gold md:text-4xl">{heading}</h2>}
      {body && <p className={`font-body text-lg text-cream ${heading ? "mt-2" : ""}`}>{body}</p>}
      {children && <div className="mt-6">{children}</div>}
    </div>
  );
}
