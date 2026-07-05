import { useCallback, useEffect, useRef, useState } from "react";
import { useSpring } from "framer-motion";

const springConfig = {
  stiffness: 180,
  damping: 24,
  mass: 0.7,
};

function prefersReducedMotion() {
  if (typeof window === "undefined") return true;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export function useMagneticButton({ strength = 0.16 } = {}) {
  const x = useSpring(0, springConfig);
  const y = useSpring(0, springConfig);
  const scale = useSpring(1, springConfig);

  const onMove = useCallback(
    (event) => {
      if (prefersReducedMotion()) return;

      const rect = event.currentTarget.getBoundingClientRect();
      const offsetX = ((event.clientX - rect.left) / rect.width - 0.5) * strength * 100;
      const offsetY = ((event.clientY - rect.top) / rect.height - 0.5) * strength * 100;

      x.set(offsetX);
      y.set(offsetY);
      scale.set(1.01);
    },
    [scale, strength, x, y],
  );

  const onLeave = useCallback(() => {
    x.set(0);
    y.set(0);
    scale.set(1);
  }, [scale, x, y]);

  return { x, y, scale, onMove, onLeave };
}

export function useParallaxCard({ maxTilt = 5, strength = 0.08 } = {}) {
  const x = useSpring(0, springConfig);
  const y = useSpring(0, springConfig);
  const rotateX = useSpring(0, springConfig);
  const rotateY = useSpring(0, springConfig);
  const scale = useSpring(1, springConfig);

  const onMove = useCallback(
    (event) => {
      if (prefersReducedMotion()) return;

      const rect = event.currentTarget.getBoundingClientRect();
      const offsetX = ((event.clientX - rect.left) / rect.width - 0.5) * 2;
      const offsetY = ((event.clientY - rect.top) / rect.height - 0.5) * 2;

      x.set(offsetX * strength * 12);
      y.set(offsetY * strength * 12);
      rotateY.set(offsetX * maxTilt);
      rotateX.set(offsetY * -maxTilt);
      scale.set(1.004);
    },
    [maxTilt, rotateX, rotateY, scale, strength, x, y],
  );

  const onLeave = useCallback(() => {
    x.set(0);
    y.set(0);
    rotateX.set(0);
    rotateY.set(0);
    scale.set(1);
  }, [rotateX, rotateY, scale, x, y]);

  return { x, y, rotateX, rotateY, scale, onMove, onLeave };
}

export function useCursorGlow() {
  const frameRef = useRef(null);
  const [glow, setGlow] = useState({ x: 0, y: 0, opacity: 0 });

  const onMove = useCallback((event) => {
    if (prefersReducedMotion()) return;

    const rect = event.currentTarget.getBoundingClientRect();

    if (frameRef.current) {
      cancelAnimationFrame(frameRef.current);
    }

    frameRef.current = requestAnimationFrame(() => {
      setGlow({
        x: event.clientX - rect.left,
        y: event.clientY - rect.top,
        opacity: 1,
      });
    });
  }, []);

  const onLeave = useCallback(() => {
    if (frameRef.current) {
      cancelAnimationFrame(frameRef.current);
    }

    setGlow((current) => ({ ...current, opacity: 0 }));
  }, []);

  useEffect(() => {
    return () => {
      if (frameRef.current) {
        cancelAnimationFrame(frameRef.current);
      }
    };
  }, []);

  return { glow, onMove, onLeave };
}
