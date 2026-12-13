"use client";

import Box from "@mui/material/Box";
import { useId } from "react";

import {
  RESEARCH_NOTE_CLASSES,
  RESEARCH_NOTE_COLORS as C,
  RESEARCH_NOTE_CURL,
} from "../researchNoteTheme";

// Projected edges of a sheet bent around a diagonal cylinder, including its reverse side.
const FRONT = "M 100 0 C 100 12.78 98.43 22.54 93.18 27.78 L 31.54 89.43 C 24 96.97 12.78 100 0 100 Z";
const BACK =
  "M 93.18 27.78 C 88.97 32 82.41 33.4 73.93 33.08 C 65.45 32.76 55.11 30.8 44.43 29.31 C 44.83 41.08 44.91 53.31 43.11 63.9 C 41.31 74.49 37.59 83.37 31.54 89.43 Z";

const reducedMotion = {
  "@media (prefers-reduced-motion: reduce)": { transition: "none" },
};

/**
 * Paper surface of a research note, with a curled corner at the bottom right.
 * The curl size reads `--note-curl`, which the card root raises on hover/focus.
 */
export default function ResearchNotePaper() {
  const id = useId().replace(/:/g, "");

  return (
    <Box
      component="span"
      aria-hidden
      className={RESEARCH_NOTE_CLASSES.paper}
      sx={{
        "--note-curl": RESEARCH_NOTE_CURL.rest,
        pointerEvents: "none",
        position: "absolute",
        inset: 0,
        zIndex: -1,
        filter: `drop-shadow(0 1px 2px rgba(${C.navyRgb}, 0.06))`,
        transition: "filter 300ms ease-out",
        ...reducedMotion,
      }}
    >
      <Box
        component="span"
        sx={{
          position: "absolute",
          inset: 0,
          borderRadius: "2px",
          border: `1px solid rgba(${C.mistDeepRgb}, 0.6)`,
          backgroundColor: C.paper,
          clipPath:
            "polygon(0 0, 100% 0, 100% calc(100% - var(--note-curl)), calc(100% - var(--note-curl)) 100%, 0 100%)",
          transition: "clip-path 300ms ease-out",
          ...reducedMotion,
        }}
      />
      <Box
        component="svg"
        viewBox="0 0 100 100"
        fill="none"
        sx={{
          position: "absolute",
          right: 0,
          bottom: 0,
          width: "var(--note-curl)",
          height: "var(--note-curl)",
          overflow: "visible",
          transition: "width 300ms ease-out, height 300ms ease-out",
          ...reducedMotion,
        }}
      >
        <defs>
          <linearGradient id={`${id}-front`} x1="50" y1="50" x2="61" y2="61" gradientUnits="userSpaceOnUse">
            <stop stopColor={C.paper} />
            <stop offset="0.55" stopColor={C.mist} />
            <stop offset="1" stopColor={C.mistDeep} />
          </linearGradient>
          <linearGradient id={`${id}-back`} x1="35" y1="35" x2="61" y2="61" gradientUnits="userSpaceOnUse">
            <stop stopColor={C.paper} />
            <stop offset="0.42" stopColor={C.cream} />
            <stop offset="0.82" stopColor={C.mist} />
            <stop offset="1" stopColor={C.mistDeep} />
          </linearGradient>
          <filter
            id={`${id}-shadow`}
            x="-50%"
            y="-50%"
            width="200%"
            height="200%"
            colorInterpolationFilters="sRGB"
          >
            <feGaussianBlur stdDeviation="4" />
          </filter>
        </defs>
        <path d={FRONT} fill={`url(#${id}-front)`} />
        <path
          d={BACK}
          transform="translate(-3 6)"
          fill={`rgba(${C.navyRgb}, 0.22)`}
          filter={`url(#${id}-shadow)`}
        />
        <path
          d={BACK}
          fill={`url(#${id}-back)`}
          stroke={`rgba(${C.mistDeepRgb}, 0.75)`}
          strokeWidth="0.8"
          strokeLinejoin="round"
        />
        <path d="M 93.18 27.78 L 31.54 89.43" stroke="rgba(255, 255, 255, 0.7)" strokeWidth="0.8" />
      </Box>
    </Box>
  );
}
