"use client";

import { useEffect, useRef, useState, type RefObject } from "react";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";

import {
  PETUNIA_BODY_FONT,
  PETUNIA_EASE,
  petuniaColor,
} from "@/app/projects/future-marine-science/theme";
import { breakpointMediaQuery } from "@/lib/responsive/breakpoints";

const GAUGE_HEIGHT = 56;
const GAUGE_HEIGHT_COMPACT = 28;

/** Shows once the reader has left the hero. */
const SHOW_AFTER_VIEWPORTS = 0.8;

const labelSx = {
  fontFamily: PETUNIA_BODY_FONT,
  fontSize: "10px",
  fontWeight: 400,
  lineHeight: 1,
  letterSpacing: "0.42em",
  textTransform: "uppercase",
  color: petuniaColor("mist", 0.55),
  transition: "color 0.3s ease",
  display: "none",
  [breakpointMediaQuery.tabletUp]: {
    display: "inline",
    fontSize: "11px",
  },
} as const;

function prefersReducedMotion() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

type SurfaceControlProps = {
  label: string;
  /** The page column. The control never sits over anything below it. */
  boundaryRef: RefObject<HTMLElement | null>;
};

export default function SurfaceControl({ label, boundaryRef }: SurfaceControlProps) {
  const [visible, setVisible] = useState(false);
  const liftRef = useRef<HTMLDivElement>(null);
  const fillRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    let frameId = 0;

    const update = () => {
      frameId = 0;
      const boundary = boundaryRef.current;
      if (!boundary) return;

      const viewHeight = window.innerHeight;
      const rect = boundary.getBoundingClientRect();
      const travel = rect.height - viewHeight;
      const depth = travel > 0 ? Math.min(1, Math.max(0, -rect.top / travel)) : 0;
      const overlap = Math.max(0, viewHeight - rect.bottom);

      if (fillRef.current) {
        fillRef.current.style.transform = `scaleY(${depth})`;
      }
      if (liftRef.current) {
        liftRef.current.style.transform = overlap ? `translateY(${-overlap}px)` : "";
      }
      setVisible(window.scrollY > viewHeight * SHOW_AFTER_VIEWPORTS);
    };

    const onScrollOrResize = () => {
      if (frameId) return;
      frameId = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScrollOrResize, { passive: true });
    window.addEventListener("resize", onScrollOrResize);

    return () => {
      if (frameId) window.cancelAnimationFrame(frameId);
      window.removeEventListener("scroll", onScrollOrResize);
      window.removeEventListener("resize", onScrollOrResize);
    };
  }, [boundaryRef]);

  const handleClick = () => {
    window.scrollTo({ top: 0, behavior: prefersReducedMotion() ? "auto" : "smooth" });
  };

  return (
    <Box
      ref={liftRef}
      sx={{
        position: "fixed",
        zIndex: 10,
        right: { xs: "16px", sm: "24px", md: "40px" },
        bottom: {
          xs: "calc(28px + env(safe-area-inset-bottom))",
          md: "calc(44px + env(safe-area-inset-bottom))",
        },
      }}
    >
      <Box
        component="button"
        type="button"
        onClick={handleClick}
        aria-label="Back to top"
        tabIndex={visible ? 0 : -1}
        aria-hidden={!visible}
        sx={{
          display: "flex",
          alignItems: "center",
          gap: 2,
          minHeight: 44,
          minWidth: 44,
          p: "8px 12px",
          m: 0,
          border: 0,
          borderRadius: "22px",
          /* Phones and tablets run text under the control; desktop has an open margin. */
          background: petuniaColor("void", 0.72),
          [breakpointMediaQuery.desktopUp]: {
            p: "8px",
            borderRadius: "4px",
            background: "transparent",
          },
          cursor: "pointer",
          opacity: visible ? 1 : 0,
          transform: visible ? "none" : "translateY(12px)",
          visibility: visible ? "visible" : "hidden",
          pointerEvents: visible ? "auto" : "none",
          transition: visible
            ? `opacity 0.8s ${PETUNIA_EASE}, transform 0.8s ${PETUNIA_EASE}, visibility 0s`
            : `opacity 0.5s ease, transform 0.5s ease, visibility 0s linear 0.5s`,
          "&:hover .surface-label, &:focus-visible .surface-label": {
            color: petuniaColor("pearl", 0.9),
          },
          "&:hover .surface-arrow, &:focus-visible .surface-arrow": {
            transform: "translateY(-3px)",
          },
          "&:focus-visible": {
            outline: `1px solid ${petuniaColor("cyan", 0.8)}`,
            outlineOffset: "4px",
          },
          "@media (prefers-reduced-motion: reduce)": {
            transform: "none",
            transition: "none",
          },
        }}
      >
        <Typography component="span" className="surface-label" sx={labelSx}>
          {label}
        </Typography>
        <Box
          component="svg"
          className="surface-arrow"
          aria-hidden
          viewBox="0 0 10 12"
          sx={{
            width: 10,
            height: 12,
            color: petuniaColor("cyan", 0.85),
            transition: `transform 0.4s ${PETUNIA_EASE}`,
          }}
        >
          <path
            d="M5 11V1.5M1 5.5L5 1.5L9 5.5"
            fill="none"
            stroke="currentColor"
            strokeWidth="1"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </Box>
        <Box
          component="span"
          aria-hidden
          sx={{
            position: "relative",
            display: "block",
            height: GAUGE_HEIGHT_COMPACT,
            width: "1px",
            [breakpointMediaQuery.desktopUp]: {
              height: GAUGE_HEIGHT,
            },
            overflow: "hidden",
            bgcolor: petuniaColor("pearl", 0.15),
          }}
        >
          <Box
            component="span"
            ref={fillRef}
            sx={{
              position: "absolute",
              inset: 0,
              display: "block",
              bgcolor: petuniaColor("cyan"),
              transformOrigin: "top",
              transform: "scaleY(0)",
              willChange: "transform",
            }}
          />
        </Box>
      </Box>
    </Box>
  );
}
