"use client";

import { useEffect, useRef, useState } from "react";
import Box from "@mui/material/Box";

import HeroStill from "@/app/projects/future-marine-science/components/HeroStill";
import type { FutureMarineScienceHeroStill } from "@/scripts/project-11.data";
import { breakpointMediaQuery } from "@/lib/responsive/breakpoints";

/** Phones stay at 4/5 until this step. The site's `sm` breakpoint is 360px. */
const SMALL_UP = "@media (min-width: 640px)";

const EDGE_DISSOLVE_MASK = [
  "linear-gradient(to right, transparent 0%, #000 16%, #000 84%, transparent 100%)",
  "linear-gradient(to bottom, transparent 0%, #000 14%, #000 86%, transparent 100%)",
].join(", ");

const REVEAL_EASE = "cubic-bezier(0.22, 1, 0.36, 1)";
const IMAGE_FADE_START = 0.08;
const IMAGE_FADE_END = 0.32;

function prefersReducedMotion() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

/**
 * Progress of `frame` across the viewport, from the moment its top meets the
 * bottom of the screen ("start end") until its bottom meets the top ("end start").
 */
function frameTranslateY(frame: HTMLElement) {
  const transform = getComputedStyle(frame).transform;
  if (!transform || transform === "none") return 0;
  return new DOMMatrixReadOnly(transform).m42;
}

function frameScrollProgress(frame: HTMLElement) {
  const rect = frame.getBoundingClientRect();
  // The entrance slide moves the box. Parallax follows its layout position.
  const top = rect.top - frameTranslateY(frame);
  const viewHeight = window.innerHeight;
  const travel = viewHeight + rect.height;
  if (travel <= 0) return 0;
  const progress = (viewHeight - top) / travel;
  return Math.min(1, Math.max(0, progress));
}

function mapProgressToOpacity(progress: number) {
  if (progress <= IMAGE_FADE_START) return 0;
  if (progress >= IMAGE_FADE_END) return 1;
  return (progress - IMAGE_FADE_START) / (IMAGE_FADE_END - IMAGE_FADE_START);
}

type CinematicIntroProps = {
  still: FutureMarineScienceHeroStill;
};

export default function CinematicIntro({ still }: CinematicIntroProps) {
  const frameRef = useRef<HTMLDivElement>(null);
  const parallaxRef = useRef<HTMLDivElement>(null);
  const [revealed, setRevealed] = useState(false);

  useEffect(() => {
    const frame = frameRef.current;
    if (!frame) return;

    if (prefersReducedMotion()) {
      setRevealed(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) return;
        setRevealed(true);
        observer.disconnect();
      },
      { root: null, rootMargin: "-10% 0px -10% 0px", threshold: 0 },
    );

    observer.observe(frame);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const frame = frameRef.current;
    const layer = parallaxRef.current;
    if (!frame || !layer) return;

    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frameId = 0;

    const clear = () => {
      layer.style.transform = "";
      layer.style.opacity = "";
    };

    const update = () => {
      frameId = 0;
      if (motionQuery.matches) {
        clear();
        layer.style.opacity = "1";
        return;
      }
      const progress = frameScrollProgress(frame);
      const translate = -4 + progress * 8;
      layer.style.transform = `translateY(${translate}%)`;
      layer.style.opacity = `${mapProgressToOpacity(progress)}`;
    };

    const onScrollOrResize = () => {
      if (frameId) return;
      frameId = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScrollOrResize, { passive: true });
    window.addEventListener("resize", onScrollOrResize);
    motionQuery.addEventListener("change", onScrollOrResize);

    return () => {
      if (frameId) window.cancelAnimationFrame(frameId);
      window.removeEventListener("scroll", onScrollOrResize);
      window.removeEventListener("resize", onScrollOrResize);
      motionQuery.removeEventListener("change", onScrollOrResize);
      clear();
    };
  }, []);

  return (
    <Box
      component="section"
      sx={{
        position: "relative",
        bgcolor: "transparent",
        px: "16px",
        pt: "96px",
        [SMALL_UP]: {
          px: "24px",
        },
        [breakpointMediaQuery.tabletUp]: {
          px: "32px",
          pt: "128px",
        },
        [breakpointMediaQuery.desktopUp]: {
          px: "48px",
        },
      }}
    >
      <Box sx={{ mx: "auto", width: "100%", maxWidth: 1600 }}>
        <Box
          ref={frameRef}
          sx={{
            position: "relative",
            overflow: "hidden",
            aspectRatio: "4 / 5",
            opacity: revealed ? 1 : 0,
            transform: revealed ? "none" : "translateY(26px)",
            transition: `opacity 1.2s ${REVEAL_EASE}, transform 1.2s ${REVEAL_EASE}`,
            WebkitMaskImage: EDGE_DISSOLVE_MASK,
            WebkitMaskComposite: "source-in",
            maskImage: EDGE_DISSOLVE_MASK,
            maskComposite: "intersect",
            [SMALL_UP]: {
              aspectRatio: "16 / 10",
            },
            [breakpointMediaQuery.desktopUp]: {
              aspectRatio: "16 / 9",
            },
            "@media (prefers-reduced-motion: reduce)": {
              opacity: 1,
              transform: "none",
              transition: "none",
            },
          }}
        >
          <Box
            ref={parallaxRef}
            sx={{
              position: "absolute",
              left: 0,
              right: 0,
              top: "-5%",
              bottom: "-5%",
              opacity: 0,
              "@media (prefers-reduced-motion: reduce)": {
                transform: "none",
                opacity: 1,
              },
            }}
          >
            <HeroStill still={still} />
          </Box>
        </Box>
      </Box>
    </Box>
  );
}
