"use client";

import { useMemo, useEffect, useState } from "react";
import Box from "@mui/material/Box";
import { useSetAtom } from "jotai";

import ChallengeSection from "@/app/projects/dcl-revenue-management/components/ChallengeSection";
import HumanCenteredDesignSection from "@/app/projects/dcl-revenue-management/components/HumanCenteredDesignSection";
import PlatformSection from "@/app/projects/dcl-revenue-management/components/PlatformSection";
import ProjectHeader from "@/app/projects/dcl-revenue-management/components/ProjectHeader";
import UnderstandingExperienceSection from "@/app/projects/dcl-revenue-management/components/UnderstandingExperienceSection";
import {
  subscribeDclRevenueManagementProject,
  type DclRevenueManagementProjectDocument,
} from "@/app/projects/dcl-revenue-management/lib/dcl-revenue-management.firestore";
import { DCL_HEADER_LOGO } from "@/app/projects/dcl-revenue-management/headerTheme";
import ProjectAccessGate from "@/lib/access/ProjectAccessGate";
import { layoutState } from "@/app/(public)/layout-state";
import {
  defaultHeaderState,
  headerState,
} from "@/components/Header/HeaderState";
import {
  DCL_RMS_FULL_PROJECT_ID,
  DCL_RMS_FULL_PROJECT_KEY,
  DCL_RMS_GATE_TITLE,
} from "@/app/projects/dcl-revenue-management/types/dclRevenueManagementContent";

function hasDclHeaderShape(
  project: unknown,
): project is DclRevenueManagementProjectDocument {
  if (!project || typeof project !== "object") return false;
  const candidate = project as {
    projectHeader?: { banner?: { objectPath?: unknown } };
    caseStudySections?: unknown;
  };
  return (
    typeof candidate.projectHeader?.banner?.objectPath === "string" &&
    !!candidate.caseStudySections &&
    typeof candidate.caseStudySections === "object"
  );
}

function DclRevenueManagementCaseStudyContent() {
  const setLayoutState = useSetAtom(layoutState);
  const setHeaderState = useSetAtom(headerState);
  const [project, setProject] = useState<DclRevenueManagementProjectDocument | null>(null);

  const headerData = useMemo(() => project?.projectHeader ?? null, [project]);

  useEffect(() => {
    setLayoutState({ isFullWidth: true });
    setHeaderState({
      position: "absolute",
      isDark: false,
      logoPrimaryColor: DCL_HEADER_LOGO.primary,
      logoAccentColor: DCL_HEADER_LOGO.accent,
    });

    return () => {
      setLayoutState({ isFullWidth: false });
      setHeaderState({ ...defaultHeaderState });
    };
  }, [setHeaderState, setLayoutState]);

  useEffect(() => {
    const unsubscribe = subscribeDclRevenueManagementProject(
      DCL_RMS_FULL_PROJECT_KEY,
      (projectFromDb) => {
        if (hasDclHeaderShape(projectFromDb)) {
          setProject(projectFromDb);
        }
      },
      () => {
        setProject(null);
      },
    );
    return unsubscribe;
  }, []);

  if (!project || !headerData) {
    return null;
  }

  const sections = project.caseStudySections;

  return (
    <Box component="main" sx={{ minHeight: "100vh", width: "100%", bgcolor: "#fff" }}>
      <ProjectHeader data={headerData} />
      <PlatformSection data={sections.platform} />
      <ChallengeSection data={sections.challenge} />
      <HumanCenteredDesignSection data={sections.designOpportunity} />
      <UnderstandingExperienceSection data={sections.understandingExperience} />
    </Box>
  );
}

export default function DclRevenueManagementCaseStudyRoute() {
  return (
    <ProjectAccessGate
      projectId={DCL_RMS_FULL_PROJECT_ID}
      projectKey={DCL_RMS_FULL_PROJECT_KEY}
      title={DCL_RMS_GATE_TITLE}
    >
      <DclRevenueManagementCaseStudyContent />
    </ProjectAccessGate>
  );
}
