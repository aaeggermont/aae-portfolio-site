"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import type { SxProps, Theme } from "@mui/material/styles";

import {
  PETUNIA_EDITORIAL_COLUMN,
  PETUNIA_LITERARY_FONT,
  petuniaColor,
} from "@/app/projects/future-marine-science/theme";
import type { FutureMarineScienceClosingPassage } from "@/scripts/project-11.data";
import { breakpointMediaQuery } from "@/lib/responsive/breakpoints";

/** About 12 points lighter than the accent cyan (175 50% 69%). */
const CLOSING_QUESTION_COLOR = "hsl(175 50% 81%)";

const SNAP_EASE = "cubic-bezier(0.22, 1, 0.36, 1)";

function SnapSentence({
  children,
  sx,
}: {
  children: ReactNode;
  sx?: SxProps<Theme>;
}) {
  const ref = useRef<HTMLParagraphElement>(null);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const line = ref.current;
    if (!line) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setShown(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry || entry.intersectionRatio < 0.85) return;
        setShown(true);
        observer.disconnect();
      },
      { threshold: 0.85 },
    );

    observer.observe(line);
    return () => observer.disconnect();
  }, []);

  const transitionSx: SxProps<Theme> = {
    opacity: shown ? 1 : 0,
    transform: shown ? "none" : "translateY(24px)",
    transition: `opacity 0.45s ${SNAP_EASE}, transform 0.45s ${SNAP_EASE}`,
    "@media (prefers-reduced-motion: reduce)": {
      opacity: 1,
      transform: "none",
      transition: "none",
    },
  };

  const mergedSx: SxProps<Theme> = Array.isArray(sx)
    ? [...sx, transitionSx]
    : [sx, transitionSx];

  return (
    <Typography
      component="p"
      ref={ref}
      sx={mergedSx}
    >
      {children}
    </Typography>
  );
}

type ClosingPassageProps = {
  passage: FutureMarineScienceClosingPassage;
};

export default function ClosingPassage({ passage }: ClosingPassageProps) {
  const [first, second, third] = passage.sentences;
  return (
    <Box
      component="section"
      sx={{
        position: "relative",
        bgcolor: "transparent",
        px: "24px",
        pt: "64px",
        pb: "80px",
        [breakpointMediaQuery.tabletUp]: {
          px: "48px",
          pt: "80px",
          pb: "112px",
        },
      }}
    >
      <Box
        sx={{
          mx: "auto",
          width: "100%",
          maxWidth: PETUNIA_EDITORIAL_COLUMN,
          textAlign: "center",
        }}
      >
        <SnapSentence
          sx={{
            m: 0,
            fontFamily: PETUNIA_LITERARY_FONT,
            fontStyle: "normal",
            fontWeight: 400,
            fontSize: "clamp(1.5rem, 3vw, 2.6rem)",
            lineHeight: 1.2,
            color: petuniaColor("pearl", 0.9),
            textAlign: "center",
          }}
        >
          {first}
        </SnapSentence>

        <SnapSentence
          sx={{
            m: 0,
            mt: "24px",
            fontFamily: PETUNIA_LITERARY_FONT,
            fontStyle: "italic",
            fontWeight: 400,
            fontSize: "clamp(1.5rem, 3vw, 2.6rem)",
            lineHeight: 1.2,
            color: petuniaColor("pearl", 0.7),
            textAlign: "center",
            [breakpointMediaQuery.tabletUp]: {
              mt: "32px",
            },
          }}
        >
          {second}
        </SnapSentence>

        <SnapSentence
          sx={{
            m: 0,
            mt: "40px",
            fontFamily: PETUNIA_LITERARY_FONT,
            fontStyle: "italic",
            fontWeight: 400,
            fontSize: "clamp(2.2rem, 5vw, 4.4rem)",
            lineHeight: 1.05,
            letterSpacing: "-0.01em",
            color: CLOSING_QUESTION_COLOR,
            textAlign: "center",
            [breakpointMediaQuery.tabletUp]: {
              mt: "48px",
            },
          }}
        >
          {third}
        </SnapSentence>
      </Box>
    </Box>
  );
}
