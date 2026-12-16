"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";

import {
  PETUNIA_BODY_FONT,
  PETUNIA_EDITORIAL_COLUMN,
  PETUNIA_LITERARY_FONT,
  petuniaColor,
} from "@/app/projects/future-marine-science/theme";
import { breakpointMediaQuery } from "@/lib/responsive/breakpoints";

const ENTRANCE_EASE = "cubic-bezier(0.22, 1, 0.36, 1)";
const RULE_COLOR = "rgba(121, 198, 189, 0.8)";

const PARAGRAPHS = [
  "traces its origins to a collaborative graduate capstone project conducted in 2021 as part of the Master's program in Human Centered Design & Engineering at the University of Washington.",
  "The original research explored possible futures of scientific collaboration, knowledge sharing and discovery through speculative design and design fiction.",
  "Five years later, I am revisiting and reimagining this work in the context of contemporary artificial intelligence, emerging technologies and immersive digital storytelling.",
  "This ongoing creative exploration seeks to bring a possible future into the present, transforming speculative ideas into experiences that can be examined, questioned, discussed and tested.",
] as const;

const ATTRIBUTION = [
  {
    label: "Original research",
    year: "2021",
    lines: [
      "University of Washington",
      "Human Centered Design & Engineering",
      "Collaborative Graduate Capstone",
    ],
  },
  {
    label: "Creative reimagining",
    year: "2026\u20132027",
    lines: [
      "Antonio Aranda Eggermont",
      "Speculative Design & Digital Storytelling",
      "Work in Progress",
    ],
  },
] as const;

const paragraphSx = {
  m: 0,
  fontFamily: PETUNIA_LITERARY_FONT,
  fontStyle: "normal",
  fontWeight: 400,
  fontSize: "1.125rem",
  lineHeight: 1.75,
  textAlign: "left",
  color: petuniaColor("pearl", 0.8),
  [breakpointMediaQuery.tabletUp]: {
    fontSize: "1.35rem",
    lineHeight: 1.8,
  },
} as const;

function Entrance({
  children,
  delay = 0,
}: {
  children: ReactNode;
  delay?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [revealed, setRevealed] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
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
        transition: `opacity 1.2s ${ENTRANCE_EASE} ${delay}s, transform 1.2s ${ENTRANCE_EASE} ${delay}s`,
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

function AttributionColumn({
  label,
  year,
  lines,
}: (typeof ATTRIBUTION)[number]) {
  return (
    <Box>
      <Typography
        component="p"
        sx={{
          m: 0,
          fontFamily: PETUNIA_BODY_FONT,
          fontWeight: 400,
          fontSize: "10px",
          lineHeight: 1,
          letterSpacing: "0.42em",
          textTransform: "uppercase",
          textAlign: "left",
          color: petuniaColor("cyan", 0.8),
          [breakpointMediaQuery.tabletUp]: {
            fontSize: "11px",
          },
        }}
      >
        {label}
      </Typography>
      <Typography
        component="p"
        sx={{
          m: 0,
          mt: "16px",
          fontFamily: PETUNIA_LITERARY_FONT,
          fontStyle: "normal",
          fontWeight: 400,
          fontSize: "1.5rem",
          lineHeight: 1,
          textAlign: "left",
          color: petuniaColor("pearl"),
          [breakpointMediaQuery.tabletUp]: {
            fontSize: "1.875rem",
          },
        }}
      >
        {year}
      </Typography>
      <Box
        component="ul"
        sx={{
          m: 0,
          mt: "16px",
          p: 0,
          listStyle: "none",
          display: "flex",
          flexDirection: "column",
          gap: "6px",
        }}
      >
        {lines.map((line) => (
          <Box
            key={line}
            component="li"
            sx={{
              fontFamily: PETUNIA_LITERARY_FONT,
              fontStyle: "normal",
              fontWeight: 400,
              fontSize: "1rem",
              lineHeight: 1.6,
              textAlign: "left",
              color: petuniaColor("mist", 0.85),
              [breakpointMediaQuery.tabletUp]: {
                fontSize: "1.0625rem",
              },
            }}
          >
            {line}
          </Box>
        ))}
      </Box>
    </Box>
  );
}

export default function NarrativeClose() {
  return (
    <Box
      component="section"
      sx={{
        position: "relative",
        bgcolor: "transparent",
        px: "24px",
        py: "96px",
        [breakpointMediaQuery.tabletUp]: {
          px: "48px",
          py: "144px",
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
        <Entrance>
          <Typography
            component="p"
            sx={{
              m: 0,
              fontFamily: PETUNIA_BODY_FONT,
              fontWeight: 400,
              fontSize: "10px",
              lineHeight: 1,
              letterSpacing: "0.5em",
              textTransform: "uppercase",
              textAlign: "left",
              color: petuniaColor("cyan", 0.8),
              [breakpointMediaQuery.tabletUp]: {
                fontSize: "12px",
              },
            }}
          >
            The research behind the fiction
          </Typography>
        </Entrance>

        <Entrance>
          <Typography
            component="h2"
            sx={{
              m: 0,
              mt: "32px",
              maxWidth: "24ch",
              fontFamily: PETUNIA_LITERARY_FONT,
              fontStyle: "normal",
              fontWeight: 300,
              fontSize: "clamp(2rem, 4.2vw, 4rem)",
              lineHeight: 1.02,
              letterSpacing: "-0.015em",
              textAlign: "left",
              textTransform: "none",
              color: petuniaColor("pearl"),
              [breakpointMediaQuery.tabletUp]: {
                mt: "48px",
              },
            }}
          >
            Grounded in research.
            <Box
              component="span"
              sx={{
                display: "block",
                mt: "8px",
                fontStyle: "italic",
                fontWeight: 300,
                color: petuniaColor("cyan", 0.9),
              }}
            >
              Imagined through design.
            </Box>
          </Typography>
        </Entrance>

        <Box
          sx={{
            mt: "64px",
            display: "flex",
            flexDirection: "column",
            alignItems: "stretch",
            gap: "32px",
            [breakpointMediaQuery.tabletUp]: {
              mt: "96px",
              gap: "40px",
            },
          }}
        >
          <Entrance>
            <Typography
              component="p"
              sx={{
                ...paragraphSx,
                position: "relative",
                pt: "18px",
                "&::before": {
                  content: '""',
                  position: "absolute",
                  top: 0,
                  left: 0,
                  width: "148px",
                  height: "1px",
                  bgcolor: RULE_COLOR,
                },
              }}
            >
              <Box
                component="span"
                sx={{
                  fontWeight: 600,
                  color: petuniaColor("pearl"),
                }}
              >
                Where is Petunia?
              </Box>{" "}
              {PARAGRAPHS[0]}
            </Typography>
          </Entrance>
          <Entrance delay={0.05}>
            <Typography component="p" sx={paragraphSx}>
              {PARAGRAPHS[1]}
            </Typography>
          </Entrance>
          <Entrance delay={0.1}>
            <Typography component="p" sx={paragraphSx}>
              {PARAGRAPHS[2]}
            </Typography>
          </Entrance>
          <Entrance delay={0.15}>
            <Typography
              component="p"
              sx={{
                ...paragraphSx,
                fontStyle: "italic",
                color: petuniaColor("pearl"),
              }}
            >
              {PARAGRAPHS[3]}
            </Typography>
          </Entrance>
        </Box>

        <Entrance>
          <Box
            sx={{
              mt: "64px",
              [breakpointMediaQuery.tabletUp]: {
                mt: "96px",
              },
            }}
          >
            <Box
              aria-hidden
              sx={{
                display: "block",
                height: "1px",
                width: "100%",
                bgcolor: petuniaColor("pearl", 0.1),
                mb: "40px",
                [breakpointMediaQuery.tabletUp]: {
                  mb: "48px",
                },
              }}
            />
            <Box
              sx={{
                display: "grid",
                gridTemplateColumns: "1fr",
                gap: "40px",
                [breakpointMediaQuery.tabletUp]: {
                  gridTemplateColumns: "1fr 1fr",
                  columnGap: "48px",
                },
              }}
            >
              {ATTRIBUTION.map((column) => (
                <AttributionColumn key={column.label} {...column} />
              ))}
            </Box>
          </Box>
        </Entrance>
      </Box>
    </Box>
  );
}
