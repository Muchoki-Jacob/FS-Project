"use client";
// Loads the 3D canvas in the browser only (WebGL needs window, and ssr: false must live in a Client Component),
// and leaves it out entirely when the browser has no WebGL, so the page falls back to plain pictures.
import dynamic from "next/dynamic";
import { useWebGLSupport } from "@/hooks/useWebGLSupport";

const SceneCanvas = dynamic(() => import("./SceneCanvas"), { ssr: false });

export function SceneCanvasLoader() {
  const webgl = useWebGLSupport();
  return webgl ? <SceneCanvas /> : null;
}
