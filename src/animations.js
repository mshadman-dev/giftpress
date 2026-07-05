const SOFT_EASE = [0.22, 1, 0.36, 1];
const REDUCED_MOTION = { duration: 0.01, ease: "linear" };

export const fadeUp = {
  hidden: {
    opacity: 0,
    y: 24,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.7,
      ease: SOFT_EASE,
    },
  },
};

export const revealMask = {
  hidden: {
    opacity: 0,
    scale: 1.02,
  },
  visible: {
    opacity: 1,
    scale: 1,
    transition: {
      duration: 0.8,
      ease: SOFT_EASE,
    },
  },
};

export const fadeLeft = {
  hidden: {
    opacity: 0,
    x: -24,
  },
  visible: {
    opacity: 1,
    x: 0,
    transition: {
      duration: 0.7,
      ease: SOFT_EASE,
    },
  },
};

export const fadeRight = {
  hidden: {
    opacity: 0,
    x: 24,
  },
  visible: {
    opacity: 1,
    x: 0,
    transition: {
      duration: 0.7,
      ease: SOFT_EASE,
    },
  },
};

export const staggerContainer = {
  hidden: {
    opacity: 0,
  },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.05,
      delayChildren: 0.02,
    },
  },
};

export const staggerItem = {
  hidden: {
    opacity: 0,
    y: 16,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.55,
      ease: SOFT_EASE,
    },
  },
};

export const zoom = {
  hidden: {
    opacity: 0,
    scale: 0.96,
  },
  visible: {
    opacity: 1,
    scale: 1,
    transition: {
      duration: 0.75,
      ease: SOFT_EASE,
    },
  },
};

export const hoverLift = {
  y: -4,
  scale: 1.008,
  boxShadow: "0 18px 44px -24px rgba(17, 24, 39, 0.16)",
  transition: {
    type: "spring",
    stiffness: 220,
    damping: 26,
    mass: 0.8,
  },
};

export const hoverZoom = {
  scale: 1.015,
  transition: {
    duration: 0.25,
    ease: SOFT_EASE,
  },
};

export const buttonHover = {
  scale: 1.01,
  y: -1,
  transition: {
    duration: 0.18,
    ease: SOFT_EASE,
  },
};

export const reducedMotionTransition = {
  duration: 0.01,
  ease: "linear",
};

export const mobileMenu = {
  hidden: {
    opacity: 0,
    y: -10,
    height: 0,
  },
  visible: {
    opacity: 1,
    y: 0,
    height: "auto",
    transition: {
      duration: 0.35,
      ease: SOFT_EASE,
    },
  },
  exit: {
    opacity: 0,
    y: -10,
    height: 0,
    transition: {
      duration: 0.25,
      ease: SOFT_EASE,
    },
  },
};