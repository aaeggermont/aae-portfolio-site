"use client";

import { useEffect, useRef, useState } from "react";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import { keyframes } from "@mui/system";

import {
  PETUNIA_BODY_FONT,
  PETUNIA_EASE,
  PETUNIA_LITERARY_FONT,
  petuniaColor,
} from "@/app/projects/future-marine-science/theme";
import { breakpointMediaQuery } from "@/lib/responsive/breakpoints";

const fadeIn = keyframes`
  from { opacity: 0; transform: translateY(18px); }
  to { opacity: 1; transform: translateY(0); }
`;

const titleIn = keyframes`
  from { opacity: 0; transform: translateY(0.3em); filter: blur(14px); }
  to { opacity: 1; transform: translateY(0); filter: blur(0); }
`;

function prefersReducedMotion() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export default function FinalPassage() {
  const headline = "The story is yet to unfold.";
  const headlineWords = headline.split(/\s+/).filter(Boolean);
  const sectionRef = useRef<HTMLElement>(null);
  const [revealed, setRevealed] = useState(false);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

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

    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  const fadeSx = (delaySeconds: number) => ({
    opacity: revealed ? 0 : 0,
    willChange: "opacity, transform",
    ...(revealed
      ? { animation: `${fadeIn} 1.4s ${PETUNIA_EASE} ${delaySeconds}s forwards` }
      : {}),
    "@media (prefers-reduced-motion: reduce)": {
      animation: "none",
      opacity: 1,
      transform: "none",
    },
  });

  const titleSx = {
    opacity: 0,
    willChange: "opacity, transform, filter",
    ...(revealed
      ? { animation: `${titleIn} 1.6s ${PETUNIA_EASE} 0.1s forwards` }
      : {}),
    "@media (prefers-reduced-motion: reduce)": {
      animation: "none",
      opacity: 1,
      filter: "none",
      transform: "none",
    },
  } as const;

  return (
    <Box
      ref={sectionRef}
      component="section"
      sx={{
        position: "relative",
        bgcolor: "transparent",
        minHeight: "85svh",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        px: "24px",
        py: "128px",
        [breakpointMediaQuery.tabletUp]: {
          px: "48px",
          py: "160px",
        },
      }}
    >
      <Box
        sx={{
          mx: "auto",
          width: "100%",
          maxWidth: 1500,
          boxSizing: "border-box",
          pl: "calc((min(100%, 1500px) - min(100%, 760px)) / 2)",
          textAlign: "left",
        }}
      >
        <Typography
          component="h2"
          aria-label={headline}
          sx={{
            m: 0,
            maxWidth: "18ch",
            display: "flex",
            flexWrap: "wrap",
            fontFamily: PETUNIA_LITERARY_FONT,
            fontStyle: "normal",
            fontWeight: 300,
            textTransform: "none",
            fontSize: "clamp(2.4rem, 6vw, 5.6rem)",
            lineHeight: 0.98,
            letterSpacing: "-0.02em",
            color: petuniaColor("pearl"),
            textAlign: "left",
          }}
        >
          {headlineWords.map((word, index) => (
            <Box
              key={`${word}-${index}`}
              component="span"
              aria-hidden
              sx={{
                ...titleSx,
                ...(revealed
                  ? {
                      animation: `${titleIn} 1.6s ${PETUNIA_EASE} ${0.1 + index * 0.14}s forwards`,
                    }
                  : {}),
                display: "inline-block",
              }}
            >
              {index < headlineWords.length - 1 ? `${word}\u00A0` : word}
            </Box>
          ))}
        </Typography>

        <Typography
          component="p"
          sx={{
            ...fadeSx(0.15),
            m: 0,
            mt: "56px",
            fontFamily: PETUNIA_BODY_FONT,
            fontWeight: 400,
            textTransform: "uppercase",
            fontSize: "11px",
            lineHeight: 1,
            letterSpacing: "0.6em",
            color: petuniaColor("mist", 0.7),
            [breakpointMediaQuery.tabletUp]: {
              mt: "80px",
              fontSize: "12px",
            },
          }}
        >
          Coming soon
        </Typography>

        <Box
          aria-hidden
          sx={{
            ...fadeSx(0.2),
            mt: "64px",
            width: "100%",
            height: "1px",
            bgcolor: petuniaColor("pearl", 0.1),
            [breakpointMediaQuery.tabletUp]: {
              mt: "96px",
            },
          }}
        />
      </Box>
    </Box>
  );
}
