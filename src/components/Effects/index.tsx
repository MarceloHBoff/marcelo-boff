"use client";

import { useEffect } from "react";

/**
 * Page-wide motion, with no dependencies:
 * - reveals every `[data-reveal]` element as it scrolls into view;
 * - feeds the pointer position to `.spotlight` cards (CSS vars --x / --y).
 * Content stays visible when JS is off or the user prefers reduced motion.
 */
export default function Effects() {
  useEffect(() => {
    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    let observer: IntersectionObserver | undefined;

    if (!reduceMotion && "IntersectionObserver" in window) {
      const root = document.documentElement;
      root.classList.add("reveal-ready");

      observer = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (!entry.isIntersecting) continue;
            entry.target.classList.add("is-visible");
            observer?.unobserve(entry.target);
          }
        },
        { rootMargin: "0px 0px -8% 0px", threshold: 0.12 },
      );

      document
        .querySelectorAll("[data-reveal]")
        .forEach((element) => observer!.observe(element));
    }

    function onPointerMove(event: PointerEvent) {
      const card = (event.target as Element | null)?.closest<HTMLElement>(
        ".spotlight",
      );
      if (!card) return;
      const rect = card.getBoundingClientRect();
      card.style.setProperty("--x", `${event.clientX - rect.left}px`);
      card.style.setProperty("--y", `${event.clientY - rect.top}px`);
    }

    document.addEventListener("pointermove", onPointerMove, { passive: true });

    return () => {
      observer?.disconnect();
      document.documentElement.classList.remove("reveal-ready");
      document.removeEventListener("pointermove", onPointerMove);
    };
  }, []);

  return null;
}
