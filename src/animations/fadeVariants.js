/**
 * Simple reveal variants used across the app.
 *
 * Includes both 2D fade + 3D-ish transforms (translateZ/rotateX/rotateY)
 * while supporting reduced-motion preferences.
 */

function prefersReducedMotion() {
  if (typeof window === 'undefined') return false;
  return window.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches ?? false;
}

/**
 * Generic fade + lift (optionally with 3D).
 */
export function myFadeVariants({
  distance = 22, // px
  duration = 0.6,
  ease = [0.22, 1, 0.36, 1],
  // 3D extras
  rotateX = 10,
  rotateY = -8,
  translateZ = 70,
  // starting scale can help depth
  scale = 0.99,
  opacity = 0,
} = {}) {
  const reduce = prefersReducedMotion();

  if (reduce) {
    return {
      hidden: { opacity: 0, y: 0 },
      visible: { opacity: 1, y: 0, transition: { duration: 0.25, ease: 'easeOut' } },
    };
  }

  return {
    hidden: {
      opacity,
      y: distance,
      scale,
      transformPerspective: 900,
      transformStyle: 'preserve-3d',
      translateZ: -translateZ,
      rotateX,
      rotateY,
    },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transformPerspective: 900,
      transformStyle: 'preserve-3d',
      translateZ: 0,
      rotateX: 0,
      rotateY: 0,
      transition: { duration, ease },
    },
  };
}

/**
 * A slightly different flavor: side tilt + fade.
 */
export function myFadeSideVariants({
  xDistance = 28,
  duration = 0.65,
  ease = [0.22, 1, 0.36, 1],
  rotateY = -12,
  translateZ = 60,
  opacity = 0,
} = {}) {
  const reduce = prefersReducedMotion();

  if (reduce) {
    return {
      hidden: { opacity: 0, x: 0 },
      visible: { opacity: 1, x: 0, transition: { duration: 0.25, ease: 'easeOut' } },
    };
  }

  return {
    hidden: {
      opacity,
      x: xDistance,
      transformPerspective: 900,
      transformStyle: 'preserve-3d',
      translateZ: -translateZ,
      rotateY,
    },
    visible: {
      opacity: 1,
      x: 0,
      transformPerspective: 900,
      transformStyle: 'preserve-3d',
      translateZ: 0,
      rotateY: 0,
      transition: { duration, ease },
    },
  };
}

/**
 * Minimal fade-only (still respects reduced motion).
 */
export function myFadeInVariants({
  duration = 0.5,
  ease = 'easeOut',
} = {}) {
  const reduce = prefersReducedMotion();

  if (reduce) {
    return {
      hidden: { opacity: 0 },
      visible: { opacity: 1, transition: { duration: 0.2, ease: 'easeOut' } },
    };
  }

  return {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { duration, ease },
    },
  };
}

/**
 * Convenience helper for a consistent `whileInView` usage.
 *
 * Example:
 * <motion.div variants={myFadeVariants()} initial="hidden" whileInView="visible" />
 */
export const myFadeDefault = myFadeVariants();

