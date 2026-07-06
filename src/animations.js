const SOFT_EASE = [0.22, 1, 0.36, 1];
const REDUCED_MOTION = { duration: 0.01, ease: "linear" };

export const fadeUp = {
  hidden: {
    opacity: 0,
    y: 16,
    scale: 0.995,
  },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: 0.55,
      ease: SOFT_EASE,
      delay: 0.01,
    },
  },
};

export const revealMask = {
  hidden: {
    opacity: 0,
    scale: 1.03,
    y: 18,
    clipPath: "inset(0 0 100% 0)",
  },
  visible: {
    opacity: 1,
    scale: 1,
    y: 0,
    clipPath: "inset(0 0 0% 0)",
    transition: {
      duration: 0.95,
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
      staggerChildren: 0.06,
      delayChildren: 0.04,
    },
  },
};

export const staggerItem = {
  hidden: {
    opacity: 0,
    y: 10,
    scale: 0.995,
  },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: 0.45,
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
  y: -2,
  scale: 1.003,
  boxShadow: "0 16px 40px -24px rgba(17, 24, 39, 0.18)",
  transition: {
    type: "spring",
    stiffness: 220,
    damping: 24,
    mass: 0.8,
  },
};

export const hoverZoom = {
  scale: 1.01,
  transition: {
    duration: 0.2,
    ease: SOFT_EASE,
  },
};

export const buttonHover = {
  scale: 1.004,
  transition: {
    duration: 0.16,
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