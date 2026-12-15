import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";

gsap.registerPlugin(ScrollTrigger);

/**
 * Initializes Lenis smooth scrolling synchronized with GSAP ScrollTrigger.
 * Returns a cleanup function and the Lenis instance (null if reduced motion is preferred).
 */
export function initLenisGsap({ onScroll } = {}) {
  const prefersReducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)",
  ).matches;

  if (prefersReducedMotion) {
    return { lenis: null, cleanup: () => {} };
  }

  const lenis = new Lenis({
    duration: 1.8,
    easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    smoothWheel: true,
    wheelMultiplier: 0.75,
    touchMultiplier: 1.4,
  });

  lenis.on("scroll", (e) => {
    ScrollTrigger.update();
    if (onScroll) onScroll(e);
  });

  const tick = (time) => {
    lenis.raf(time * 1000);
  };

  gsap.ticker.add(tick);
  gsap.ticker.lagSmoothing(0);

  const cleanup = () => {
    gsap.ticker.remove(tick);
    lenis.destroy();
  };

  return { lenis, cleanup };
}
