"use client";

import CloseRoundedIcon from "@mui/icons-material/CloseRounded";
import Box from "@mui/material/Box";
import ButtonBase from "@mui/material/ButtonBase";
import Dialog from "@mui/material/Dialog";
import Fade from "@mui/material/Fade";
import { useId } from "react";

import type { DclResearchNoteLabels } from "../types/dclRevenueManagementContent";
import { DCL_BODY_FONT } from "../typography";
import { RESEARCH_NOTE_COLORS as C } from "../researchNoteTheme";
import {
  NoteInsightPageLeft,
  NoteInsightPageRight,
  type NoteInsightFinding,
} from "./NoteInsightPages";
import SpiralBinding from "./SpiralBinding";

const COIL_COUNT = 14;

const rightPageBackground = `rgba(${C.waterPaleRgb}, 0.6)`;

const OPEN_TRANSITION = {
  duration: { enter: 600, exit: 300 },
  easing: { enter: "cubic-bezier(0.22, 1, 0.36, 1)", exit: "ease-in" },
};

type Props = {
  finding: NoteInsightFinding | null;
  labels: DclResearchNoteLabels;
  open: boolean;
  onClose: () => void;
};

/** A research finding opened as a two-page notebook spread. */
export default function NoteInsightNotebookDialog({ finding, labels, open, onClose }: Props) {
  const id = useId();
  const titleId = `${id}-title`;
  const descriptionId = `${id}-description`;

  return (
    <Dialog
      open={open && finding !== null}
      onClose={onClose}
      maxWidth={false}
      transitionDuration={OPEN_TRANSITION.duration}
      slots={{ transition: Fade }}
      aria-labelledby={titleId}
      aria-describedby={descriptionId}
      slotProps={{
        transition: { easing: OPEN_TRANSITION.easing },
        paper: {
          sx: {
            width: "calc(100% - 24px)",
            maxWidth: 1024,
            m: 1.5,
            overflow: "visible",
            backgroundColor: "transparent",
            backgroundImage: "none",
            boxShadow: "none",
          },
        },
      }}
    >
      {finding ? (
        <Box sx={{ position: "relative", pt: 2 }}>
          <SpiralBinding
            coilCount={COIL_COUNT}
            sx={{ top: "-4px", zIndex: 2, insetInline: { xs: 32, sm: 56 } }}
          />

          <Box
            sx={{
              position: "relative",
              overflow: "hidden",
              borderRadius: "2px",
              border: `1px solid rgba(${C.mistDeepRgb}, 0.7)`,
              backgroundColor: C.paper,
              boxShadow: `0 30px 70px -26px rgba(${C.navyRgb}, 0.55)`,
            }}
          >
            <Box
              component="span"
              aria-hidden
              sx={{
                pointerEvents: "none",
                position: "absolute",
                insetInline: 20,
                top: 10,
                zIndex: 1,
                borderTop: `1px dashed rgba(${C.mistDeepRgb}, 0.6)`,
              }}
            />

            <Box
              component="span"
              aria-hidden
              sx={{
                pointerEvents: "none",
                position: "absolute",
                insetBlock: 0,
                left: "50%",
                zIndex: 1,
                width: 32,
                transform: "translateX(-50%)",
                display: { xs: "none", md: "block" },
                background: `linear-gradient(to right, rgba(${C.navyRgb}, 0.04), transparent, rgba(${C.navyRgb}, 0.04))`,
              }}
            />

            <Box
              sx={{
                position: "relative",
                display: "grid",
                gridTemplateColumns: { xs: "1fr", md: "repeat(2, minmax(0, 1fr))" },
                maxHeight: "70vh",
                overflowY: "auto",
              }}
            >
              <NoteInsightPageLeft
                finding={finding}
                labels={labels}
                titleId={titleId}
                descriptionId={descriptionId}
              />
              <Box
                sx={{
                  backgroundColor: rightPageBackground,
                  borderTop: { xs: `1px solid rgba(${C.mistDeepRgb}, 0.5)`, md: 0 },
                  borderLeft: { md: `1px solid rgba(${C.mistDeepRgb}, 0.3)` },
                }}
              >
                <NoteInsightPageRight finding={finding} labels={labels} />
              </Box>
            </Box>

            <Box
              sx={{
                display: "flex",
                px: 3,
                py: 1.5,
                background: {
                  xs: rightPageBackground,
                  md: `linear-gradient(to right, ${C.paper} 50%, ${rightPageBackground} 50%)`,
                },
              }}
            >
              <ButtonBase
                onClick={onClose}
                sx={{
                  ml: "auto",
                  mr: -1,
                  gap: 0.75,
                  px: 1.25,
                  py: 1,
                  borderRadius: "2px",
                  fontFamily: DCL_BODY_FONT,
                  fontSize: "10px",
                  fontWeight: 600,
                  lineHeight: 1,
                  letterSpacing: "0.18em",
                  textTransform: "uppercase",
                  color: C.sea,
                  transition: "color 150ms ease",
                  "&:hover, &.Mui-focusVisible": { color: C.deepsea },
                  "&.Mui-focusVisible": {
                    outline: `2px solid rgba(${C.amberRgb}, 0.6)`,
                    outlineOffset: "2px",
                  },
                }}
              >
                <CloseRoundedIcon sx={{ fontSize: 12 }} />
                {labels.closeNote}
              </ButtonBase>
            </Box>
          </Box>
        </Box>
      ) : null}
    </Dialog>
  );
}
