import { motion } from 'framer-motion';

/**
 * Reduced motion helper (safe for SSR-less apps too).
 */
function prefersReducedMotion() {
  if (typeof window === 'undefined') return false;
  return window.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches ?? false;
}

/**
 * 3D tilt based on scroll phase.
 *
 * Usage:
 * <motion.div variants={scrollTiltVariants()} initial="hidden" whileInView="visible" />
 */
export function scrollTiltVariants({
  hiddenRotateX = 14,
  hiddenRotateY = -10,
  hiddenZ = -60,
  visibleZ = 0,
  scale = 1,
  opacity = 1,
  duration = 0.75,
  ease = [0.22, 1, 0.36, 1],
} = {}) {
  const reduce = prefersReducedMotion();

  if (reduce) {
    return {
      hidden: { opacity: 0, y: 14, rotateX: 0, rotateY: 0 },
      visible: { opacity, y: 0, rotateX: 0, rotateY: 0 },
    };
  }

  return {
    hidden: {
      opacity: 0,
      transformPerspective: 900,
      transformStyle: 'preserve-3d',
      scale: scale * 0.98,
      translateZ: hiddenZ,
      rotateX: hiddenRotateX,
      rotateY: hiddenRotateY,
    },
    visible: {
      opacity,
      transformPerspective: 900,
      transformStyle: 'preserve-3d',
      translateZ: visibleZ,
      rotateX: 0,
      rotateY: 0,
      scale,
      transition: { duration, ease },
    },
  };
}

/**
 * 3D depth + subtle parallax feel.
 *
 * Usage:
 * <motion.div variants={scrollDepthVariants({ depth: 120 })} initial="hidden" whileInView="visible" />
 */
export function scrollDepthVariants({
  depth = 100,
  hiddenScale = 0.98,
  visibleScale = 1,
  hiddenOpacity = 0,
  visibleOpacity = 1,
  duration = 0.8,
  ease = 'easeOut',
  axis = 'y', // 'y' | 'x' | 'none'
  offset = 24,
} = {}) {
  const reduce = prefersReducedMotion();

  const baseHidden = {
    opacity: hiddenOpacity,
    transformPerspective: 1000,
    transformStyle: 'preserve-3d',
    translateZ: -depth,
    scale: hiddenScale,
  };

  const baseVisible = {
    opacity: visibleOpacity,
    transformPerspective: 1000,
    transformStyle: 'preserve-3d',
    translateZ: 0,
    scale: visibleScale,
    transition: { duration, ease },
  };

  if (axis === 'y') {
    baseHidden.y = offset;
    baseVisible.y = 0;
  } else if (axis === 'x') {
    baseHidden.x = offset;
    baseVisible.x = 0;
  }

  if (reduce) {
    // Keep it simple under reduced motion
    return {
      hidden: { opacity: hiddenOpacity, y: axis === 'y' ? offset : 0, x: axis === 'x' ? offset : 0 },
      visible: { opacity: visibleOpacity, y: 0, x: 0, transition: { duration: 0.35, ease: 'easeOut' } },
    };
  }

  return {
    hidden: baseHidden,
    visible: baseVisible,
  };
}

/**
 * Convenience component for scroll reveal with 3D.
 *
 * This returns a Motion component wrapper so you can do:
 * <ScrollReveal3D>...</ScrollReveal3D>
 */
export function ScrollReveal3D({
  children,
  className,
  tiltProps,
  depthProps,
  viewport = { once: true, amount: 0.35 },
  as = motion.div,
}) {
  const Component = as;
  const tilt = scrollTiltVariants(tiltProps);
  const depth = scrollDepthVariants(depthProps);

  // Merge variants while keeping transition from the 'visible' one.
  const variants = {
    hidden: { ...tilt.hidden, ...depth.hidden },
    visible: { ...tilt.visible, ...depth.visible },
  };

  return (
    <Component className={className} variants={variants} initial="hidden" whileInView="visible" viewport={viewport}>
      {children}
    </Component>
  );
}

/**
 * Imperative scroll 3D controller for DOM elements.
 *
 * This is useful if you later want direct CSS transforms for elements
 * that are not using framer-motion.
 */
export function createScroll3DController({
  element,
  maxRotateX = 12,
  maxRotateY = -10,
  maxTranslateZ = 80,
  maxOpacityLift = 0.35,
  onUpdate,
} = {}) {
  if (!element) {
    throw new Error('createScroll3DController: element is required');
  }

  const reduce = prefersReducedMotion();
  if (reduce) {
    element.style.transform = 'none';
    element.style.opacity = '1';
    return () => {};
  }

  let rafId = null;

  const tick = () => {
    rafId = null;

    const rect = element.getBoundingClientRect();
    const vh = window.innerHeight || 1;

    // progress: 0 when entering bottom, 1 when exiting top
    const progress = Math.min(1, Math.max(0, (vh - rect.top) / (vh + rect.height)));

    // As progress increases, rotate towards 0 and translateZ towards 0
    const t = 1 - progress;
    const rotateX = maxRotateX * t;
    const rotateY = maxRotateY * t;
    const translateZ = maxTranslateZ * (1 - progress);
    const opacity = Math.min(1, maxOpacityLift + progress);

    element.style.transformStyle = 'preserve-3d';
    element.style.perspective = '1000px';
    element.style.transform = `translateZ(${translateZ.toFixed(2)}px) rotateX(${rotateX.toFixed(
      2
    )}deg) rotateY(${rotateY.toFixed(2)}deg)`;
    element.style.opacity = opacity.toFixed(3);

    onUpdate?.({ progress, rotateX, rotateY, translateZ, opacity });
  };

  const schedule = () => {
    if (rafId != null) return;
    rafId = window.requestAnimationFrame(tick);
  };

  window.addEventListener('scroll', schedule, { passive: true });
  window.addEventListener('resize', schedule);
  schedule();

  return () => {
    window.removeEventListener('scroll', schedule);
    window.removeEventListener('resize', schedule);
    if (rafId != null) window.cancelAnimationFrame(rafId);
  };
}

