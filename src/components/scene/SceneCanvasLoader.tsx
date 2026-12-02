"use client";
// Loads the 3D canvas in the browser only: WebGL needs window, and ssr: false must live in a Client Component.
import dynamic from "next/dynamic";

const SceneCanvas = dynamic(() => import("./SceneCanvas"), { ssr: false });

export function SceneCanvasLoader() {
  return <SceneCanvas />;
}
