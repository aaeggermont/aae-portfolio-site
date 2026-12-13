"use client";

import Box from "@mui/material/Box";
import type { SxProps, Theme } from "@mui/material/styles";

import { RESEARCH_NOTE_COLORS as C } from "../researchNoteTheme";

type Props = {
  coilCount: number;
  /** Positions the coil row against its page. */
  sx?: SxProps<Theme>;
};

/** Metal spiral coils along the top edge of a research notebook page. */
export default function SpiralBinding({ coilCount, sx }: Props) {
  return (
    <Box
      component="span"
      aria-hidden
      sx={[
        {
          pointerEvents: "none",
          position: "absolute",
          display: "flex",
          justifyContent: "space-evenly",
        },
        ...(Array.isArray(sx) ? sx : [sx]),
      ]}
    >
      {Array.from({ length: coilCount }, (_, i) => (
        <Box key={i} component="span" sx={{ position: "relative", width: 8, height: 24 }}>
          <Box
            component="span"
            sx={{
              position: "absolute",
              inset: 0,
              borderRadius: "999px",
              border: `1px solid ${C.mistDeep}`,
              background: `linear-gradient(to bottom, #FFFFFF, ${C.mist}, rgba(${C.mistDeepRgb}, 0.8))`,
              boxShadow: `0 1px 1px rgba(${C.navyRgb}, 0.18)`,
            }}
          />
          <Box
            component="span"
            sx={{
              position: "absolute",
              left: "50%",
              top: "50%",
              width: 2,
              height: 4,
              transform: "translate(-50%, -50%)",
              borderRadius: "999px",
              backgroundColor: `rgba(${C.navyRgb}, 0.2)`,
            }}
          />
        </Box>
      ))}
    </Box>
  );
}
