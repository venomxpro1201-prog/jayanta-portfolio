import { Variants } from 'motion/react';

// Custom expo-out easing array representation for Framer Motion / Motion
export const EXPO_OUT_EASE = [0.16, 1, 0.3, 1] as const;

// Container with staggered children reveal
export const staggerContainer = (staggerDelay: number = 0.08, delayChildren: number = 0): Variants => ({
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      delayChildren,
      staggerChildren: staggerDelay,
    },
  },
});

// Standard section reveal variant
export const fadeInUp: Variants = {
  hidden: {
    opacity: 0,
    y: 40,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.8,
      ease: EXPO_OUT_EASE,
    },
  },
};

// Subtle fade-in
export const fadeIn: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      duration: 0.7,
      ease: EXPO_OUT_EASE,
    },
  },
};

// Scale up reveal (cards, badges)
export const scaleUp: Variants = {
  hidden: {
    opacity: 0,
    scale: 0.94,
    y: 20,
  },
  visible: {
    opacity: 1,
    scale: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: EXPO_OUT_EASE,
    },
  },
};

// Slide in from left
export const slideInLeft: Variants = {
  hidden: { opacity: 0, x: -40 },
  visible: {
    opacity: 1,
    x: 0,
    transition: {
      duration: 0.7,
      ease: EXPO_OUT_EASE,
    },
  },
};

// Slide in from right
export const slideInRight: Variants = {
  hidden: { opacity: 0, x: 40 },
  visible: {
    opacity: 1,
    x: 0,
    transition: {
      duration: 0.7,
      ease: EXPO_OUT_EASE,
    },
  },
};

// Character/Word reveal for Hero text
export const wordReveal: Variants = {
  hidden: {
    opacity: 0,
    y: 20,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
      ease: EXPO_OUT_EASE,
    },
  },
};
