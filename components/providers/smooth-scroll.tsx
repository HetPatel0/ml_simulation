"use client";

import { useEffect } from "react";
import type Lenis from "lenis";

/**
 * Lazy, sleep-on-idle Lenis host. The library is imported after the page is
 * idle, and the rAF loop only runs while scrolling or settling — 0 frames
 * spent when the page is sitting still. Desktop + no-reduced-motion only.
 */
export function SmoothScroll() {
  useEffect(() => {
    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    );
    if (reduceMotion.matches || window.innerWidth < 768) return;

    let lenis: Lenis | null = null;
    let rafId = 0;
    let cancelled = false;
    let wakeUntil = 0;

    const raf = (time: number) => {
      rafId = 0;
      if (!lenis || document.hidden) return;
      lenis.raf(time);
      if (lenis.isScrolling || Math.abs(lenis.velocity) > 0.01 || time < wakeUntil) {
        rafId = requestAnimationFrame(raf);
      }
    };

    const wake = () => {
      if (!lenis || document.hidden) return;
      wakeUntil = performance.now() + 250;
      if (!rafId) rafId = requestAnimationFrame(raf);
    };

    const onVisibility = () => {
      if (document.hidden) {
        if (rafId) {
          cancelAnimationFrame(rafId);
          rafId = 0;
        }
      } else {
        wake();
      }
    };

    const onKeyDown = (e: KeyboardEvent) => {
      if (
        e.key === "ArrowDown" ||
        e.key === "ArrowUp" ||
        e.key === "PageDown" ||
        e.key === "PageUp" ||
        e.key === "Home" ||
        e.key === "End" ||
        e.key === " "
      ) {
        wake();
      }
    };

    const onAnchorClick = (e: MouseEvent) => {
      if ((e.target as Element | null)?.closest?.('a[href^="#"]')) {
        wake();
      }
    };

    const start = async () => {
      if (cancelled || lenis) return;
      const { default: LenisCtor } = await import("lenis");
      if (cancelled) return;

      lenis = new LenisCtor({
        duration: 1.2,
        smoothWheel: true,
        allowNestedScroll: true,
        anchors: true,
        autoRaf: false,
      });

      window.addEventListener("wheel", wake, { passive: true });
      window.addEventListener("touchmove", wake, { passive: true });
      window.addEventListener("keydown", onKeyDown, { passive: true });
      document.addEventListener("click", onAnchorClick, true);
    };

    const requestIdle = window.requestIdleCallback?.bind(window);
    const cancelIdle = window.cancelIdleCallback?.bind(window);
    const idle = requestIdle
      ? requestIdle(() => void start(), { timeout: 1800 })
      : window.setTimeout(() => void start(), 1200);

    document.addEventListener("visibilitychange", onVisibility);

    return () => {
      cancelled = true;
      document.removeEventListener("visibilitychange", onVisibility);
      window.removeEventListener("wheel", wake);
      window.removeEventListener("touchmove", wake);
      window.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("click", onAnchorClick, true);
      if (cancelIdle) {
        cancelIdle(idle);
      } else {
        window.clearTimeout(idle);
      }
      if (rafId) cancelAnimationFrame(rafId);
      lenis?.destroy();
      lenis = null;
    };
  }, []);

  return null;
}
