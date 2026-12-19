"use client";

import { useEffect, useRef, useState } from "react";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import { useSetAtom } from "jotai";

import AbyssalAtmosphere from "@/app/projects/future-marine-science/components/AbyssalAtmosphere";
import CinematicIntro from "@/app/projects/future-marine-science/components/CinematicIntro";
import ClosingPassage from "@/app/projects/future-marine-science/components/ClosingPassage";
import EditorialStatement from "@/app/projects/future-marine-science/components/EditorialStatement";
import FinalPassage from "@/app/projects/future-marine-science/components/FinalPassage";
import NarrativeClose from "@/app/projects/future-marine-science/components/NarrativeClose";
import HeroSection from "@/app/projects/future-marine-science/components/HeroSection";
import OpeningPassage from "@/app/projects/future-marine-science/components/OpeningPassage";
import SurfaceControl from "@/app/projects/future-marine-science/components/SurfaceControl";
import { FUTURE_MARINE_SCIENCE_FOOTER_THEME } from "@/app/projects/future-marine-science/footerTheme";
import { FUTURE_MARINE_SCIENCE_HEADER_THEME } from "@/app/projects/future-marine-science/headerTheme";
import { subscribeFutureMarineScienceProject } from "@/app/projects/future-marine-science/lib/future-marine-science.firestore";
import { PETUNIA_BODY_FONT, petuniaColor } from "@/app/projects/future-marine-science/theme";
import type { FutureMarineScienceProjectDocument } from "@/app/projects/future-marine-science/lib/future-marine-science.firestore";
import { layoutState } from "@/app/(public)/layout-state";
import { defaultHeaderState, headerState } from "@/components/Header/HeaderState";
import { defaultFooterState, footerState } from "@/components/Footer/FooterState";

export function FutureMarineSciencePage() {
  const setLayoutState = useSetAtom(layoutState);
  const setHeaderState = useSetAtom(headerState);
  const setFooterState = useSetAtom(footerState);
  const [project, setProject] = useState<FutureMarineScienceProjectDocument | null>(null);
  const [hasError, setHasError] = useState(false);
  const pageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setLayoutState({ isFullWidth: true });
    setHeaderState({ ...FUTURE_MARINE_SCIENCE_HEADER_THEME });
    setFooterState({ ...FUTURE_MARINE_SCIENCE_FOOTER_THEME });

    return () => {
      setLayoutState({ isFullWidth: false });
      setHeaderState({ ...defaultHeaderState });
      setFooterState({ ...defaultFooterState });
    };
  }, [setLayoutState, setHeaderState, setFooterState]);

  useEffect(() => {
    return subscribeFutureMarineScienceProject(
      (nextProject) => {
        setProject(nextProject);
        setHasError(false);
      },
      () => {
        setHasError(true);
      },
    );
  }, []);

  return (
    <Box
      ref={pageRef}
      sx={{
        position: "relative",
        flex: 1,
        minHeight: "100svh",
        overflowX: "hidden",
        bgcolor: petuniaColor("abyss"),
        color: petuniaColor("pearl"),
        fontFamily: PETUNIA_BODY_FONT,
      }}
    >
      <AbyssalAtmosphere />
      <Box component="main" sx={{ position: "relative", zIndex: 1 }}>
        {hasError ? (
          <Box sx={{ minHeight: "100svh", display: "grid", placeItems: "center", px: 3 }}>
            <Typography
              sx={{
                fontFamily: PETUNIA_BODY_FONT,
                color: petuniaColor("mist"),
                textAlign: "center",
              }}
            >
              Unable to load this project. Please try again later.
            </Typography>
          </Box>
        ) : project?.hero ? (
          <>
            <HeroSection hero={project.hero} />
            {project.heroStill ? <CinematicIntro still={project.heroStill} /> : null}
            {project.openingPassage ? (
              <OpeningPassage passage={project.openingPassage} />
            ) : null}
            {project.closingPassage ? (
              <ClosingPassage passage={project.closingPassage} />
            ) : null}
            {project.editorialStatement ? (
              <EditorialStatement statement={project.editorialStatement} />
            ) : null}
            {project.narrativeClose ? (
              <NarrativeClose narrative={project.narrativeClose} />
            ) : null}
            <FinalPassage />
          </>
        ) : (
          <Box sx={{ minHeight: "100svh" }} />
        )}
      </Box>
      {!hasError && project?.hero?.surfaceLabel ? (
        <SurfaceControl label={project.hero.surfaceLabel} boundaryRef={pageRef} />
      ) : null}
    </Box>
  );
}
