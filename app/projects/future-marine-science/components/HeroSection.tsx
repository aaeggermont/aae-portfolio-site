"use client";

import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import { keyframes } from "@mui/system";

import type { FutureMarineScienceHero } from "@/app/projects/future-marine-science/types/futureMarineScienceContent";
import {
  PETUNIA_BODY_FONT,
  PETUNIA_EASE,
  PETUNIA_HEADING_FONT,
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

const scrollHint = keyframes`
  0% { transform: translateY(-100%); opacity: 0; }
  35% { opacity: 1; }
  100% { transform: translateY(100%); opacity: 0; }
`;

const chromeSx = {
  fontFamily: PETUNIA_BODY_FONT,
  fontSize: "10px",
  fontWeight: 400,
  lineHeight: 1,
  letterSpacing: "0.42em",
  textTransform: "uppercase",
  [breakpointMediaQuery.tabletUp]: {
    fontSize: "11px",
  },
} as const;

function fadeSx(delaySeconds: number) {
  return {
    opacity: 0,
    animation: `${fadeIn} 1.4s ${PETUNIA_EASE} ${delaySeconds}s forwards`,
    "@media (prefers-reduced-motion: reduce)": {
      animation: "none",
      opacity: 1,
      transform: "none",
    },
  };
}

type HeroSectionProps = {
  hero: FutureMarineScienceHero;
};

export default function HeroSection({ hero }: HeroSectionProps) {
  const titleWords = hero.title.split(/\s+/).filter(Boolean);

  return (
    <Box
      component="section"
      sx={{
        position: "relative",
        display: "flex",
        flexDirection: "column",
        minHeight: "100svh",
        px: { xs: 3, sm: 4, md: 6 },
        pt: { xs: "80px", sm: "88px", md: "96px" },
        pb: { xs: 5, md: 7 },
      }}
    >
      <Box
        sx={{
          display: "flex",
          flex: 1,
          flexDirection: "column",
          justifyContent: "center",
          py: { xs: 10, md: 12 },
        }}
      >
        <Typography
          component="p"
          sx={{
            ...fadeSx(0.1),
            m: 0,
            fontFamily: PETUNIA_BODY_FONT,
            fontSize: "10px",
            fontWeight: 400,
            lineHeight: 1,
            letterSpacing: "0.5em",
            textTransform: "uppercase",
            color: petuniaColor("cyan", 0.85),
            [breakpointMediaQuery.tabletUp]: {
              fontSize: "12px",
              letterSpacing: "0.62em",
            },
          }}
        >
          {hero.kicker}
        </Typography>

        <Typography
          component="h1"
          aria-label={hero.title}
          sx={{
            mt: { xs: 3.5, md: 5 },
            display: "flex",
            flexWrap: "wrap",
            fontFamily: PETUNIA_HEADING_FONT,
            fontSize: "clamp(2.6rem, 8vw, 8rem)",
            fontWeight: 800,
            lineHeight: 0.86,
            letterSpacing: "-0.04em",
            color: petuniaColor("pearl"),
          }}
        >
          {titleWords.map((word, index) => (
            <Box
              key={`${word}-${index}`}
              component="span"
              aria-hidden
              sx={{
                display: "inline-block",
                opacity: 0,
                animation: `${titleIn} 1.6s ${PETUNIA_EASE} ${0.4 + index * 0.16}s forwards`,
                "@media (prefers-reduced-motion: reduce)": {
                  animation: "none",
                  opacity: 1,
                  filter: "none",
                  transform: "none",
                },
              }}
            >
              {index < titleWords.length - 1 ? `${word}\u00A0` : word}
            </Box>
          ))}
        </Typography>

        <Box
          sx={{
            mt: { xs: 5, md: 7 },
            display: "grid",
            gap: { xs: 3, md: 4 },
            [breakpointMediaQuery.tabletUp]: {
              gridTemplateColumns: "repeat(12, minmax(0, 1fr))",
              alignItems: "end",
            },
          }}
        >
          <Typography
            component="p"
            sx={{
              ...fadeSx(1.15),
              m: 0,
              fontFamily: PETUNIA_LITERARY_FONT,
              fontStyle: "italic",
              fontWeight: 400,
              fontSize: "1.5rem",
              lineHeight: 1.15,
              color: petuniaColor("pearl", 0.9),
              [breakpointMediaQuery.tabletUp]: {
                gridColumn: "span 6",
                fontSize: "2.25rem",
              },
              [breakpointMediaQuery.desktopUp]: {
                fontSize: "3rem",
              },
            }}
          >
            {hero.subtitle}
          </Typography>
          <Typography
            component="p"
            sx={{
              ...fadeSx(1.4),
              m: 0,
              fontFamily: PETUNIA_BODY_FONT,
              fontSize: "10px",
              fontWeight: 400,
              lineHeight: 1.4,
              letterSpacing: "0.42em",
              textTransform: "uppercase",
              color: petuniaColor("mist", 0.7),
              [breakpointMediaQuery.tabletUp]: {
                gridColumn: "9 / span 4",
                textAlign: "right",
                fontSize: "11px",
              },
            }}
          >
            {hero.supportingLine}
          </Typography>
        </Box>
      </Box>

      <Box sx={{ ...fadeSx(1.7), display: "flex", alignItems: "center", gap: 2 }}>
        <Box
          aria-hidden
          sx={{
            position: "relative",
            display: "block",
            height: 56,
            width: "1px",
            overflow: "hidden",
            bgcolor: petuniaColor("pearl", 0.15),
          }}
        >
          <Box
            data-abyss-motion=""
            sx={{
              position: "absolute",
              left: 0,
              right: 0,
              top: 0,
              height: "50%",
              bgcolor: petuniaColor("cyan"),
              animation: `${scrollHint} 2.8s ease-in-out infinite`,
              "@media (prefers-reduced-motion: reduce)": {
                animation: "none",
              },
            }}
          />
        </Box>
        <Typography
          component="span"
          sx={{ ...chromeSx, color: petuniaColor("mist", 0.55) }}
        >
          {hero.scrollLabel}
        </Typography>
      </Box>
    </Box>
  );
}
