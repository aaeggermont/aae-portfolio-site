"use client";

import Box from "@mui/material/Box";
import type { ReactNode } from "react";

import { RESEARCH_NOTE_COLORS as C } from "../researchNoteTheme";

const RIVET_ANGLES = [0, 45, 90, 135, 180, 225, 270, 315];

type Props = {
  /** Outer diameter in px. */
  size: number;
  children?: ReactNode;
};

/**
 * A brass ship's porthole with a glass pane and rivets. Children sit behind the glass.
 */
export default function PortholeFrame({ size, children }: Props) {
  return (
    <Box
      sx={{
        position: "relative",
        flexShrink: 0,
        width: size,
        height: size,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        boxSizing: "border-box",
        p: "3px",
        borderRadius: "50%",
        background: `linear-gradient(to bottom right, rgba(${C.amberRgb}, 0.7), rgb(${C.amberRgb}), rgba(${C.amberRgb}, 0.55))`,
        boxShadow: `0 2px 6px rgba(${C.navyRgb}, 0.28), inset 0 1px 0 rgba(255, 255, 255, 0.55)`,
      }}
    >
      <Box
        sx={{
          position: "relative",
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          overflow: "hidden",
          borderRadius: "50%",
          background: `linear-gradient(to bottom, ${C.waterPale}, ${C.waterSoft})`,
          boxShadow: `inset 0 2px 6px rgba(${C.navyRgb}, 0.16), inset 0 0 0 1px rgba(${C.navyRgb}, 0.15)`,
        }}
      >
        {children}
        <Box
          component="span"
          aria-hidden
          sx={{
            pointerEvents: "none",
            position: "absolute",
            inset: 0,
            borderRadius: "50%",
            background: "radial-gradient(circle at 30% 22%, rgba(255, 255, 255, 0.7), transparent 62%)",
          }}
        />
      </Box>

      {RIVET_ANGLES.map((deg) => (
        <Box
          key={deg}
          component="span"
          aria-hidden
          sx={{ position: "absolute", inset: 0, transform: `rotate(${deg}deg)` }}
        >
          <Box
            component="span"
            sx={{
              position: "absolute",
              left: "50%",
              top: "1.5px",
              width: 3,
              height: 3,
              transform: "translateX(-50%)",
              borderRadius: "50%",
              backgroundColor: "rgba(255, 255, 255, 0.75)",
              boxShadow: `0 0 0 0.5px rgba(${C.navyRgb}, 0.35)`,
            }}
          />
        </Box>
      ))}
    </Box>
  );
}
