"use client";

import RedPlanet from "./RedPlanet";

export default function BackgroundPlanet() {
  return (
    <>
      {/* Planet — permanently dead center of viewport, always visible */}
      <div className="fixed left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[200vw] h-[200vw] md:w-[72vw] md:h-[72vw] min-w-[340px] max-w-[780px] z-10 pointer-events-none select-none opacity-70">
        <RedPlanet />
      </div>

      {/* Edge vignette to blend into dark bg */}
      <div
        className="fixed left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[200vw] h-[200vw] md:w-[72vw] md:h-[72vw] min-w-[340px] max-w-[780px] z-10 pointer-events-none rounded-full"
        style={{ background: "radial-gradient(circle, transparent 55%, #000F08 85%)" }}
      />

      {/* Ambient red glow */}
      <div
        className="fixed left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[90vw] h-[90vw] min-w-[400px] max-w-[900px] rounded-full z-[9] pointer-events-none opacity-20"
        style={{ background: "radial-gradient(circle, rgba(251,54,64,0.18) 0%, transparent 65%)" }}
      />

      {/* Removed: inline style was capping header z-index to 20, overriding Tailwind z-50 on navbar */}
    </>
  );
}