"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion, useScroll, useSpring, useTransform } from "framer-motion";

const LUXURY_EASE: [number, number, number, number] = [0.19, 1, 0.22, 1];

/**
 * Scroll-scrubbed hero backdrop: subtle vertical parallax + gentle zoom
 * as the user scrolls past the hero section.
 */
export function HeroParallaxBackdrop({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 26,
    restDelta: 0.001,
  });
  const y = useTransform(smoothProgress, [0, 1], [0, 64]);
  const scale = useTransform(smoothProgress, [0, 1], [1, 1.06]);

  return (
    <div ref={ref} className={`absolute inset-0 z-0 pointer-events-none overflow-hidden ${className}`}>
      <motion.div
        style={{ y, scale }}
        className="w-full h-full will-change-transform"
      >
        {children}
      </motion.div>
    </div>
  );
}

/**
 * Above-the-fold hero entrance with optical blur-to-sharp settle.
 */
export function HeroEntrance({
  children,
  delay = 0,
  y = 22,
  className = "",
}: {
  children: React.ReactNode;
  delay?: number;
  y?: number;
  className?: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y, filter: "blur(5px)" }}
      animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      transition={{ duration: 0.78, delay, ease: LUXURY_EASE }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/**
 * Bottom-center Hero scroll cue that smoothly hides as soon as the user starts scrolling.
 */
export function HeroScrollCue({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const { scrollY } = useScroll();
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    const update = (y: number) => {
      setHidden(y > 30);
    };
    update(scrollY.get());
    const unsubscribe = scrollY.on("change", update);
    return () => unsubscribe();
  }, [scrollY]);

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{
        opacity: hidden ? 0 : 1,
        y: hidden ? 8 : 0,
      }}
      transition={{ duration: 0.3, ease: LUXURY_EASE }}
      className={`${hidden ? "pointer-events-none" : "pointer-events-auto"} ${className}`}
    >
      {children}
    </motion.div>
  );
}

/**
 * Shared one-shot IntersectionObserver hook so scroll reveals always trigger
 * reliably on the un-transformed outer wrapper.
 */
function useInViewOnce(threshold = 0.05) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setVisible(true);
            observer.disconnect();
            break;
          }
        }
      },
      { threshold }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [threshold]);

  return { ref, visible };
}

/**
 * Masked editorial headline reveal: observes the un-transformed outer mask
 * wrapper so IntersectionObserver always triggers reliably, then glides the
 * heading cleanly upward out of the clipped baseline.
 */
export function MaskedHeading({
  children,
  delay = 0,
  className = "",
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}) {
  const { ref, visible } = useInViewOnce(0.05);

  return (
    <div ref={ref} className={`overflow-hidden pb-1.5 -mb-1.5 ${className}`}>
      <motion.div
        initial={{ y: "100%", opacity: 0, rotate: 0.6 }}
        animate={
          visible
            ? { y: "0%", opacity: 1, rotate: 0 }
            : { y: "100%", opacity: 0, rotate: 0.6 }
        }
        transition={{ duration: 0.82, delay, ease: LUXURY_EASE }}
        className="origin-bottom-left will-change-transform"
      >
        {children}
      </motion.div>
    </div>
  );
}

/**
 * Modern optical scroll reveal: subtle blur-to-sharp + scale settle + directional glide.
 */
export function Reveal({
  children,
  delay = 0,
  direction = "up",
  distance = 28,
  duration = 0.8,
  className = "",
}: {
  children: React.ReactNode;
  delay?: number;
  direction?: "up" | "down" | "left" | "right" | "none";
  distance?: number;
  duration?: number;
  className?: string;
}) {
  const { ref, visible } = useInViewOnce(0.05);

  const offset =
    direction === "up"
      ? { x: 0, y: distance }
      : direction === "down"
        ? { x: 0, y: -distance }
        : direction === "left"
          ? { x: distance, y: 0 }
          : direction === "right"
            ? { x: -distance, y: 0 }
            : { x: 0, y: 0 };

  return (
    <div ref={ref} className={className}>
      <motion.div
        initial={{ opacity: 0, x: offset.x, y: offset.y, scale: 0.985, filter: "blur(5px)" }}
        animate={
          visible
            ? { opacity: 1, x: 0, y: 0, scale: 1, filter: "blur(0px)" }
            : { opacity: 0, x: offset.x, y: offset.y, scale: 0.985, filter: "blur(5px)" }
        }
        transition={{ duration, delay, ease: LUXURY_EASE }}
      >
        {children}
      </motion.div>
    </div>
  );
}

/**
 * Architectural hairline divider that draws smoothly left-to-right on scroll.
 */
export function ScrollRule({
  className = "",
  delay = 0.08,
}: {
  className?: string;
  delay?: number;
}) {
  const { ref, visible } = useInViewOnce(0.05);

  return (
    <div ref={ref}>
      <motion.div
        aria-hidden="true"
        initial={{ scaleX: 0, opacity: 0.4 }}
        animate={visible ? { scaleX: 1, opacity: 1 } : { scaleX: 0, opacity: 0.4 }}
        transition={{ duration: 0.9, delay, ease: LUXURY_EASE }}
        className={`origin-left will-change-transform ${className}`}
      />
    </div>
  );
}

/**
 * Stagger container for coordinated editorial lists, cards, and grids.
 * Uses native IntersectionObserver on the outer wrapper so child items
 * never remain stuck at opacity 0.
 */
export function StaggerGroup({
  children,
  stagger = 0.1,
  delayChildren = 0.05,
  className = "",
}: {
  children: React.ReactNode;
  stagger?: number;
  delayChildren?: number;
  className?: string;
}) {
  const { ref, visible } = useInViewOnce(0.05);

  return (
    <motion.div
      ref={ref}
      initial="hidden"
      animate={visible ? "visible" : "hidden"}
      variants={{
        hidden: {},
        visible: {
          transition: {
            staggerChildren: stagger,
            delayChildren,
          },
        },
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function StaggerItem({
  children,
  y = 26,
  className = "",
}: {
  children: React.ReactNode;
  y?: number;
  className?: string;
}) {
  return (
    <motion.div
      variants={{
        hidden: { opacity: 0, y, scale: 0.975, filter: "blur(4px)" },
        visible: {
          opacity: 1,
          y: 0,
          scale: 1,
          filter: "blur(0px)",
          transition: { duration: 0.72, ease: LUXURY_EASE },
        },
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/**
 * Editorial photo curtain reveal + continuous scroll-scrubbed parallax.
 * Unveils via clip-path aperture with a gentle de-zoom, then glides with scroll.
 */
export function PhotoCurtainReveal({
  children,
  offset = 18,
  delay = 0,
  className = "",
}: {
  children: React.ReactNode;
  offset?: number;
  delay?: number;
  className?: string;
}) {
  const { ref, visible } = useInViewOnce(0.05);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 110,
    damping: 24,
    restDelta: 0.001,
  });
  const y = useTransform(smoothProgress, [0, 1], [-offset, offset]);

  return (
    <div ref={ref} className={`relative w-full h-full overflow-hidden ${className}`}>
      <motion.div
        initial={{ clipPath: "inset(14% 0% 0% 0% round 16px)", opacity: 0.25 }}
        animate={
          visible
            ? { clipPath: "inset(0% 0% 0% 0% round 16px)", opacity: 1 }
            : { clipPath: "inset(14% 0% 0% 0% round 16px)", opacity: 0.25 }
        }
        transition={{ duration: 0.95, delay, ease: LUXURY_EASE }}
        className="relative w-full h-full overflow-hidden"
      >
        <motion.div
          initial={{ scale: 1.15 }}
          animate={visible ? { scale: 1.07 } : { scale: 1.15 }}
          transition={{ duration: 1.1, delay, ease: LUXURY_EASE }}
          style={{ y }}
          className="relative w-full h-full will-change-transform"
        >
          {children}
        </motion.div>
      </motion.div>
    </div>
  );
}

/**
 * Interactive pointer-tracking radial sheen card (zero React re-renders).
 * Projects a subtle ambient highlight that follows the cursor smoothly.
 */
export function SpotlightCard({
  children,
  tone = "light",
  className = "",
}: {
  children: React.ReactNode;
  tone?: "light" | "dark";
  className?: string;
}) {
  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--mx", `${e.clientX - rect.left}px`);
    e.currentTarget.style.setProperty("--my", `${e.clientY - rect.top}px`);
  };

  const spotlightBg =
    tone === "dark"
      ? "radial-gradient(320px circle at var(--mx, 50%) var(--my, 50%), rgba(227, 197, 130, 0.16), transparent 65%)"
      : "radial-gradient(380px circle at var(--mx, 50%) var(--my, 50%), rgba(40, 91, 99, 0.075), transparent 65%)";

  return (
    <div
      onMouseMove={handleMouseMove}
      className={`relative group/spot overflow-hidden ${className}`}
    >
      <div
        aria-hidden="true"
        style={{ background: spotlightBg }}
        className="pointer-events-none absolute inset-0 opacity-0 group-hover/spot:opacity-100 transition-opacity duration-500 z-10"
      />
      {children}
    </div>
  );
}

/**
 * Smooth ease-out animated counter for network metrics (e.g. 20k+, 100+, 20+).
 * Uses native IntersectionObserver + requestAnimationFrame so it triggers
 * reliably when scrolled into view (or if already visible on page load).
 */
export function CountUpMetric({
  target,
  suffix = "",
  duration = 1.8,
  delay = 0,
}: {
  target: number;
  suffix?: string;
  duration?: number;
  delay?: number;
}) {
  const ref = useRef<HTMLSpanElement | null>(null);
  const [displayValue, setDisplayValue] = useState(0);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    let rafId = 0;
    let timeoutId: ReturnType<typeof setTimeout> | null = null;
    let started = false;

    const startAnimation = () => {
      if (started) return;
      started = true;

      const durationMs = Math.max(400, duration * 1000);
      const run = () => {
        const startTime = performance.now();
        const tick = (now: number) => {
          const elapsed = now - startTime;
          const progress = Math.min(1, elapsed / durationMs);
          const eased = 1 - Math.pow(1 - progress, 4);
          setDisplayValue(Math.round(eased * target));

          if (progress < 1) {
            rafId = requestAnimationFrame(tick);
          } else {
            setDisplayValue(target);
          }
        };
        rafId = requestAnimationFrame(tick);
      };

      if (delay > 0) {
        timeoutId = setTimeout(run, delay * 1000);
      } else {
        run();
      }
    };

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            startAnimation();
            observer.disconnect();
            break;
          }
        }
      },
      { threshold: 0.1 }
    );

    observer.observe(el);

    return () => {
      observer.disconnect();
      if (timeoutId) clearTimeout(timeoutId);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [target, duration, delay]);

  return (
    <span
      ref={ref}
      aria-label={`${target}${suffix}`}
      className="inline-block tabular-nums"
    >
      {displayValue}
      {suffix}
    </span>
  );
}
