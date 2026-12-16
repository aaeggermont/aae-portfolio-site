"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";

import {
  PETUNIA_EDITORIAL_COLUMN,
  PETUNIA_LITERARY_FONT,
  petuniaColor,
} from "@/app/projects/future-marine-science/theme";
import { breakpointMediaQuery } from "@/lib/responsive/breakpoints";

const REVEAL_EASE = "cubic-bezier(0.22, 1, 0.36, 1)";

const PASSAGE = [
  "For years, a marine scientist has followed the journeys of Petunia, a shark whose movements and behavior have been the subject of his ongoing research. Through a scientific tracking tag attached to her, he has been able to follow her travels across vast expanses of the ocean, gradually uncovering the mysteries of the world she inhabits.",
  "His companion in this scientific endeavor is Kavery, an artificial intelligence research assistant with whom he interacts as naturally as he would with another scientist.",
  "Within the quiet surroundings of his laboratory, conversations with Kavery transform complex scientific data into immersive visual experiences, bringing Petunia's distant underwater world into the space around him.",
] as const;

const paragraphSx = {
  m: 0,
  fontFamily: PETUNIA_LITERARY_FONT,
  fontStyle: "normal",
  fontWeight: 400,
  fontSize: "1.125rem",
  lineHeight: 1.75,
  color: petuniaColor("pearl", 0.8),
  textAlign: "left",
  [breakpointMediaQuery.tabletUp]: {
    fontSize: "1.35rem",
    lineHeight: 1.8,
  },
} as const;

function FadeUp({
  delay = 0,
  children,
}: {
  delay?: number;
  children: ReactNode;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [revealed, setRevealed] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (motionQuery.matches) {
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

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <Box
      ref={ref}
      sx={{
        opacity: revealed ? 1 : 0,
        transform: revealed ? "none" : "translateY(26px)",
        transition: `opacity 1.2s ${REVEAL_EASE} ${delay}s, transform 1.2s ${REVEAL_EASE} ${delay}s`,
        "@media (prefers-reduced-motion: reduce)": {
          opacity: 1,
          transform: "none",
          transition: "none",
        },
      }}
    >
      {children}
    </Box>
  );
}

export default function OpeningPassage() {
  return (
    <Box
      component="section"
      sx={{
        position: "relative",
        bgcolor: "transparent",
        px: "24px",
        pt: "112px",
        pb: 0,
        [breakpointMediaQuery.tabletUp]: {
          px: "48px",
          pt: "160px",
        },
      }}
    >
      <Box
        sx={{
          mx: "auto",
          width: "100%",
          maxWidth: PETUNIA_EDITORIAL_COLUMN,
        }}
      >
        <FadeUp>
          <Box
            aria-hidden
            sx={{
              display: "block",
              height: "1px",
              width: "56px",
              bgcolor: petuniaColor("cyan", 0.4),
              [breakpointMediaQuery.tabletUp]: {
                width: "80px",
              },
            }}
          />
        </FadeUp>

        <FadeUp>
          <Typography
            component="h2"
            sx={{
              m: 0,
              mt: "32px",
              fontFamily: PETUNIA_LITERARY_FONT,
              fontStyle: "normal",
              fontWeight: 300,
              fontSize: "clamp(2.1rem, 4.6vw, 4.2rem)",
              lineHeight: 1.02,
              letterSpacing: "-0.01em",
              textAlign: "left",
              textTransform: "none",
              color: petuniaColor("pearl"),
              [breakpointMediaQuery.tabletUp]: {
                mt: "40px",
              },
            }}
          >
            Somewhere in the future…
          </Typography>
        </FadeUp>

        <Box
          sx={{
            mt: "40px",
            display: "flex",
            flexDirection: "column",
            gap: "28px",
            [breakpointMediaQuery.tabletUp]: {
              mt: "56px",
            },
          }}
        >
          {PASSAGE.map((paragraph, index) => (
            <FadeUp key={paragraph.slice(0, 24)} delay={index * 0.05}>
              <Typography
                component="p"
                sx={{
                  ...paragraphSx,
                  ...(index === 0
                    ? {
                        "&::first-letter": {
                          float: "left",
                          marginRight: "12px",
                          marginTop: "4px",
                          fontFamily: PETUNIA_LITERARY_FONT,
                          fontStyle: "normal",
                          fontWeight: 400,
                          fontSize: "3.6rem",
                          lineHeight: 0.72,
                          color: petuniaColor("cyan"),
                        },
                      }
                    : null),
                }}
              >
                {paragraph}
              </Typography>
            </FadeUp>
          ))}
        </Box>
      </Box>
    </Box>
  );
}
