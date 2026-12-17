"use client";

import { FutureMarineSciencePage } from "@/app/projects/future-marine-science/FutureMarineSciencePage";
import {
  FUTURE_MARINE_SCIENCE_PROJECT_ID,
  FUTURE_MARINE_SCIENCE_PROJECT_KEY,
} from "@/app/projects/future-marine-science/projectIds";
import ProjectAccessGate from "@/lib/access/ProjectAccessGate";

const GATE_TITLE = "Future of Marine Science Collaboration";

export default function FutureMarineScienceRoute() {
  return (
    <ProjectAccessGate
      projectId={FUTURE_MARINE_SCIENCE_PROJECT_ID}
      projectKey={FUTURE_MARINE_SCIENCE_PROJECT_KEY}
      title={GATE_TITLE}
    >
      <FutureMarineSciencePage />
    </ProjectAccessGate>
  );
}
