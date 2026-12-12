// React hook that keeps the page pinned to the top while `locked` is true, and re-measures scrolling once freed.
import { useEffect } from "react";
import { refreshScrollEngine } from "@/animations/scrollEngine";

export function useScrollLock(locked: boolean): void {
  // Every visit starts at the top, so the browser must not restore an old scroll position.
  useEffect(() => {
    history.scrollRestoration = "manual";
  }, []);

  useEffect(() => {
    if (!locked) {
      refreshScrollEngine();
      return;
    }
    // Any scroll while locked (including a browser restoring an old position on reload, seen on
    // phones) snaps straight back to the top.
    const root = document.documentElement;
    const stayAtTop = () => {
      if (window.scrollY !== 0) window.scrollTo(0, 0);
    };
    root.style.overflow = "hidden";
    stayAtTop();
    window.addEventListener("scroll", stayAtTop);
    return () => {
      root.style.overflow = "";
      window.removeEventListener("scroll", stayAtTop);
    };
  }, [locked]);
}
