import { useEffect } from "react";
import Lenis from "lenis";

let lenisInstance = null;
let rafId = null;

export function useLenis() {
  useEffect(() => {
    if (typeof window === "undefined") return;

    if (lenisInstance) {
      lenisInstance.destroy();
      lenisInstance = null;
    }

    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => 1 - Math.pow(1 - t, 3),
      orientation: "vertical",
      gestureOrientation: "vertical",
      smoothWheel: true,
      smoothTouch: true,
      wheelMultiplier: 1,
      touchMultiplier: 1.2,
      infinite: false,
      normalizeWheel: true,
      autoResize: true,
    });

    lenisInstance = lenis;

    const onFrame = (time) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(onFrame);
    };

    rafId = requestAnimationFrame(onFrame);

    return () => {
      if (rafId) {
        cancelAnimationFrame(rafId);
        rafId = null;
      }

      lenis.destroy();

      if (lenisInstance === lenis) {
        lenisInstance = null;
      }
    };
  }, []);
}
