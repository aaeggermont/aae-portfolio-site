"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import type { SxProps, Theme } from "@mui/material/styles";

import {
  PETUNIA_BODY_FONT,
  PETUNIA_EDITORIAL_COLUMN,
  PETUNIA_LITERARY_FONT,
  petuniaColor,
} from "@/app/projects/future-marine-science/theme";
import type { FutureMarineScienceEditorialStatement } from "@/scripts/project-11.data";
import { breakpointMediaQuery } from "@/lib/responsive/breakpoints";

const ENTRANCE_EASE = "cubic-bezier(0.22, 1, 0.36, 1)";
const PARAGRAPH_EASE = "cubic-bezier(0.2, 0.7, 0.25, 1)";

const RULE_COLOR = "rgba(121, 198, 189, 0.8)";

const paragraphSx = {
  m: 0,
  fontFamily: PETUNIA_LITERARY_FONT,
  fontStyle: "normal",
  fontWeight: 400,
  fontSize: "1.125rem",
  lineHeight: 1.75,
  textAlign: "left",
  [breakpointMediaQuery.tabletUp]: {
    fontSize: "1.35rem",
    lineHeight: 1.8,
  },
} as const;

function prefersReducedMotion() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function Entrance({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const [revealed, setRevealed] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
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

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <Box
      ref={ref}
      sx={{
        opacity: revealed ? 1 : 0,
        transform: revealed ? "none" : "translateY(26px)",
        transition: `opacity 1.2s ${ENTRANCE_EASE}, transform 1.2s ${ENTRANCE_EASE}`,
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

function StatementParagraph({
  children,
  delay,
  sx,
}: {
  children: ReactNode;
  delay: number;
  sx?: SxProps<Theme>;
}) {
  const ref = useRef<HTMLParagraphElement>(null);
  const [revealed, setRevealed] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (prefersReducedMotion()) {
      setRevealed(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry || entry.intersectionRatio < 0.4) return;
        setRevealed(true);
        observer.disconnect();
      },
      { threshold: 0.4 },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const transitionSx: SxProps<Theme> = {
    opacity: revealed ? 1 : 0,
    transform: revealed ? "none" : "translateY(9px)",
    transition: `opacity 1.15s ${PARAGRAPH_EASE} ${delay}s, transform 1.15s ${PARAGRAPH_EASE} ${delay}s`,
    "@media (prefers-reduced-motion: reduce)": {
      opacity: 1,
      transform: "none",
      transition: "none",
    },
  };

  const mergedSx: SxProps<Theme> = Array.isArray(sx)
    ? [paragraphSx, ...sx, transitionSx]
    : [paragraphSx, sx, transitionSx];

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

type EditorialStatementProps = {
  statement: FutureMarineScienceEditorialStatement;
};

export default function EditorialStatement({ statement }: EditorialStatementProps) {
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
            {statement.eyebrow}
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
              fontSize: "clamp(2.2rem, 4.4vw, 4.4rem)",
              lineHeight: 1.02,
              letterSpacing: "-0.02em",
              textAlign: "left",
              textTransform: "none",
              color: petuniaColor("pearl"),
              [breakpointMediaQuery.tabletUp]: {
                mt: "48px",
              },
            }}
          >
            {statement.heading}{" "}
            <Box
              component="em"
              sx={{
                fontStyle: "italic",
                fontWeight: 300,
                color: petuniaColor("cyan", 0.9),
              }}
            >
              {statement.headingEmphasis}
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
          <StatementParagraph
            delay={0}
            sx={{
              position: "relative",
              pt: "18px",
              color: "#e9e4da",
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
            {statement.paragraphs[0]}
          </StatementParagraph>
          <StatementParagraph delay={0.28} sx={{ color: "#d8ded9" }}>
            {statement.paragraphs[1]}
          </StatementParagraph>
          <StatementParagraph
            delay={0.56}
            sx={{
              fontStyle: "italic",
              color: petuniaColor("pearl"),
            }}
          >
            {statement.paragraphs[2]}
          </StatementParagraph>
        </Box>
      </Box>
    </Box>
  );
}
