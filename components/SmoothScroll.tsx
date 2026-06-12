"use client";

import { useEffect } from "react";
import Lenis from "lenis";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function SmoothScroll({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    const isMobile = window.innerWidth < 768;

    // ── STEP 1: Create Lenis ──────────────────────────────────────────────
    // Lenis is a smooth-scroll library. It intercepts native wheel/touch
    // events and instead moves the page using a lerp (linear interpolation)
    // animation — giving that buttery Apple-style inertia feel.
    const lenis = new Lenis({
      duration: isMobile ? 1.0 : 1.4,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: "vertical",
      gestureOrientation: "vertical",
      smoothWheel: true,
      wheelMultiplier: 1.0,
      touchMultiplier: 1.5,
    });

    // ── STEP 2: Tell ScrollTrigger to use Lenis's scroll position ─────────
    // By default, ScrollTrigger reads window.scrollY directly.
    // But Lenis doesn't update window.scrollY — it uses CSS transforms.
    // So we give ScrollTrigger a custom "scroller proxy" that reads from
    // Lenis instead of from window. Now both systems agree on scroll position.
    ScrollTrigger.scrollerProxy(document.body, {
      scrollTop(value) {
        // When GSAP asks "what is current scroll position?" → ask Lenis
        // When GSAP says "set scroll position to X" → tell Lenis to go there
        if (arguments.length && value !== undefined) {
          lenis.scrollTo(value as number, { immediate: true });
        }
        return lenis.scroll;
      },
      getBoundingClientRect() {
        // Tell ScrollTrigger the viewport dimensions
        return {
          top: 0,
          left: 0,
          width: window.innerWidth,
          height: window.innerHeight,
        };
      },
    });

    // ── STEP 3: Keep ScrollTrigger in sync on every Lenis frame ──────────
    // Every time Lenis moves the page (each animation frame), we tell
    // ScrollTrigger to re-check all its trigger points.
    // Without this, pinned sections would lag behind the actual scroll.
    lenis.on("scroll", () => {
      ScrollTrigger.update();
    });

    // ── STEP 4: Drive Lenis from GSAP's ticker (single RAF loop) ─────────
    // gsap.ticker fires on requestAnimationFrame — the browser's animation loop.
    // We pass that timestamp into lenis.raf() so Lenis animates in sync with GSAP.
    // "time * 1000" converts GSAP's seconds to milliseconds that Lenis expects.
    // KEY: We do NOT create a separate requestAnimationFrame loop.
    // One loop (GSAP's ticker) drives everything. No conflicts.
    const tickerCallback = (time: number) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(tickerCallback);
    gsap.ticker.lagSmoothing(0);

    // Expose lenis globally so other components (Navbar links, CTAs) can
    // call lenis.scrollTo() for programmatic smooth scrolling.
    (window as any).lenis = lenis;

    // ── CLEANUP when component unmounts ──────────────────────────────────
    return () => {
      lenis.destroy();
      gsap.ticker.remove(tickerCallback);
      ScrollTrigger.clearScrollMemory();
      delete (window as any).lenis;
    };
  }, []);

  return <>{children}</>;
}