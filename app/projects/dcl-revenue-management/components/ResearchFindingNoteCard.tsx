"use client";

import NorthEastRoundedIcon from "@mui/icons-material/NorthEastRounded";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";

import ProjectImage from "@/lib/media/ProjectImage";
import { DCL_BODY_FONT, DCL_DISPLAY_FONT } from "../typography";
import {
  RESEARCH_NOTE_CLASSES,
  RESEARCH_NOTE_COLORS as C,
  RESEARCH_NOTE_CURL,
} from "../researchNoteTheme";
import ResearchNotePaper from "./ResearchNotePaper";
import SpiralBinding from "./SpiralBinding";

type NoteIcon = {
  objectPath: string;
  width: number;
  height: number;
};

type Props = {
  title: string;
  description: string;
  icon: NoteIcon;
  callToAction: string;
  onOpen?: () => void;
};

const COIL_COUNT = 10;

const reducedMotion = {
  "@media (prefers-reduced-motion: reduce)": { transition: "none" },
};

function SecondPage({ callToAction }: { callToAction: string }) {
  return (
    <Box
      component="span"
      aria-hidden
      sx={{
        pointerEvents: "none",
        position: "absolute",
        inset: 0,
        overflow: "hidden",
        borderRadius: "2px",
        border: `1px solid rgba(${C.mistDeepRgb}, 0.6)`,
        backgroundColor: C.waterClear,
      }}
    >
      <Box
        component="span"
        className={RESEARCH_NOTE_CLASSES.cta}
        sx={{
          position: "absolute",
          insetInline: 16,
          bottom: 12,
          height: 20,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          borderTop: `1px dashed ${C.mistDeep}`,
          fontFamily: DCL_BODY_FONT,
          fontSize: "9.5px",
          fontWeight: 600,
          lineHeight: 1,
          letterSpacing: "0.16em",
          textTransform: "uppercase",
          color: C.sea,
          opacity: 0,
          transition: "opacity 500ms ease-out, color 500ms ease-out",
          ...reducedMotion,
        }}
      >
        {callToAction}
        <NorthEastRoundedIcon
          sx={{ position: "absolute", right: 0, top: "50%", transform: "translateY(-50%)", fontSize: 12 }}
        />
      </Box>
    </Box>
  );
}

/**
 * A research finding as a page from a spiral-bound notebook. On hover/focus the
 * top page lifts on its binding and reveals a second page carrying the call to action.
 */
export default function ResearchFindingNoteCard({
  title,
  description,
  icon,
  callToAction,
  onOpen,
}: Props) {
  const isInteractive = Boolean(onOpen);
  const activeSelector = isInteractive ? "&:hover, &:focus-visible" : "&:hover";

  return (
    <Box
      component={isInteractive ? "button" : "div"}
      type={isInteractive ? "button" : undefined}
      onClick={onOpen}
      sx={{
        position: "relative",
        display: "block",
        width: "100%",
        height: "100%",
        minHeight: 128,
        p: 0,
        m: 0,
        border: 0,
        background: "none",
        font: "inherit",
        textAlign: "left",
        cursor: isInteractive ? "pointer" : "default",
        perspective: "1000px",
        "&:focus-visible": {
          outline: `2px solid rgba(${C.amberRgb}, 0.6)`,
          outlineOffset: "4px",
        },
        [activeSelector]: {
          [`& .${RESEARCH_NOTE_CLASSES.page}`]: {
            transform: "translateY(-12px) rotateX(46deg)",
          },
          [`& .${RESEARCH_NOTE_CLASSES.paper}`]: {
            "--note-curl": RESEARCH_NOTE_CURL.active,
            filter: `drop-shadow(0 12px 12px rgba(${C.navyRgb}, 0.14))`,
          },
          [`& .${RESEARCH_NOTE_CLASSES.cta}`]: {
            opacity: 1,
          },
        },
      }}
    >
      <SecondPage callToAction={callToAction} />

      <Box
        component="span"
        className={RESEARCH_NOTE_CLASSES.page}
        sx={{
          position: "relative",
          isolation: "isolate",
          display: "flex",
          flexDirection: "column",
          height: "100%",
          boxSizing: "border-box",
          px: 2.5,
          pt: 3.5,
          pb: 2.5,
          transformOrigin: "top center",
          transition: "transform 700ms ease-out",
          ...reducedMotion,
        }}
      >
        <ResearchNotePaper />
        <SpiralBinding coilCount={COIL_COUNT} sx={{ insetInline: 0, top: "-12px", px: 2 }} />
        <Box
          component="span"
          aria-hidden
          sx={{
            position: "absolute",
            insetInline: 16,
            top: 10,
            borderTop: `1px dashed rgba(${C.mistDeepRgb}, 0.6)`,
          }}
        />

        <Box component="span" aria-hidden sx={{ display: "block", width: 56, height: 56, lineHeight: 0 }}>
          <ProjectImage
            objectPath={icon.objectPath}
            alt=""
            width={icon.width}
            height={icon.height}
            sizes="56px"
            style={{ width: "100%", height: "100%", objectFit: "contain" }}
          />
        </Box>

        <Box
          component="span"
          sx={{
            position: "relative",
            display: "block",
            mt: 1.5,
            pl: 2,
            "&::before": {
              content: '""',
              position: "absolute",
              left: 0,
              top: 0,
              height: "100%",
              width: "1.5px",
              backgroundColor: `rgba(${C.amberRgb}, 0.6)`,
            },
          }}
        >
          <Typography
            component={isInteractive ? "span" : "h5"}
            sx={{
              display: "block",
              fontFamily: DCL_DISPLAY_FONT,
              fontSize: "1rem",
              lineHeight: 1.375,
              fontWeight: 600,
              letterSpacing: "-0.01em",
              color: C.deepsea,
            }}
          >
            {title}
          </Typography>
          <Typography
            component="span"
            sx={{
              display: "block",
              mt: 0.5,
              fontFamily: DCL_BODY_FONT,
              fontSize: "0.875rem",
              lineHeight: 1.625,
              color: C.ink,
            }}
          >
            {description}
          </Typography>
        </Box>
      </Box>
    </Box>
  );
}
