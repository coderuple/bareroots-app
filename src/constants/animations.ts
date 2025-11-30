// Animation Constants for Bare Roots
// Slow, smooth, organic animations

import { Easing } from 'react-native-reanimated';

// Spring configurations
export const SPRING = {
  // Playful bounce for buttons and interactions
  bounce: {
    damping: 12,
    stiffness: 180,
    mass: 1,
  },
  // Gentle spring for subtle movements
  gentle: {
    damping: 20,
    stiffness: 120,
    mass: 1,
  },
  // Snappy for quick feedback
  snappy: {
    damping: 15,
    stiffness: 400,
    mass: 0.8,
  },
  // Wobbly for playful errors
  wobbly: {
    damping: 8,
    stiffness: 200,
    mass: 1,
  },
};

// Timing configurations
export const TIMING = {
  // Quick feedback
  fast: {
    duration: 150,
    easing: Easing.out(Easing.ease),
  },
  // Normal transitions
  normal: {
    duration: 300,
    easing: Easing.inOut(Easing.ease),
  },
  // Slow, deliberate animations
  slow: {
    duration: 500,
    easing: Easing.inOut(Easing.ease),
  },
};

// Pattern animation durations (very slow and smooth)
export const PATTERN_TIMING = {
  // Leaf sway animation
  leafSway: {
    duration: 30000, // 30 seconds
    easing: Easing.inOut(Easing.sin),
  },
  // Leaf rotation
  leafRotate: {
    duration: 20000, // 20 seconds
    easing: Easing.inOut(Easing.sin),
  },
  // Wave drift layers
  waveBack: {
    duration: 25000, // 25 seconds
    easing: Easing.linear,
  },
  waveMid: {
    duration: 18000, // 18 seconds
    easing: Easing.linear,
  },
  waveFront: {
    duration: 12000, // 12 seconds
    easing: Easing.linear,
  },
  // Floating leaves
  floatRise: {
    duration: 30000, // 30 seconds to cross screen
    easing: Easing.linear,
  },
  floatRotate: {
    duration: 40000, // 40 seconds full rotation
    easing: Easing.linear,
  },
  floatDrift: {
    duration: 15000, // 15 seconds horizontal drift cycle
    easing: Easing.inOut(Easing.sin),
  },
  // Gradient color shift
  gradientShift: {
    duration: 60000, // 60 seconds full cycle
    easing: Easing.inOut(Easing.sin),
  },
};

// Stagger delays for list animations
export const STAGGER = {
  fast: 50,
  normal: 100,
  slow: 150,
};

// Entering/exiting animation presets
export const ENTRANCE = {
  // Fade in from bottom
  fadeUp: {
    duration: 400,
    delay: 0,
  },
  // Fade in from right
  fadeRight: {
    duration: 400,
    delay: 0,
  },
  // Scale in
  scaleIn: {
    duration: 300,
    delay: 0,
  },
};

// Pulse/breathing animation
export const PULSE = {
  // Gentle breathing for logos/avatars
  gentle: {
    minScale: 0.97,
    maxScale: 1.03,
    duration: 3000,
  },
  // More noticeable for notifications
  attention: {
    minScale: 0.95,
    maxScale: 1.05,
    duration: 1500,
  },
};

// Floating animation
export const FLOAT = {
  // Gentle float for decorative elements
  gentle: {
    distance: 8,
    duration: 4000,
  },
  // Subtle float for backgrounds
  subtle: {
    distance: 4,
    duration: 6000,
  },
};

// Shake/wiggle for errors
export const SHAKE = {
  // Horizontal shake
  horizontal: {
    distance: 10,
    duration: 400,
    oscillations: 4,
  },
  // Gentle wiggle
  wiggle: {
    rotation: 3, // degrees
    duration: 300,
    oscillations: 3,
  },
};

// Typing dots animation
export const TYPING_DOTS = {
  dotSize: 8,
  dotSpacing: 6,
  jumpHeight: 8,
  duration: 600,
  stagger: 150,
};

// Success pop animation
export const SUCCESS_POP = {
  scale: 1.2,
  duration: 200,
};

