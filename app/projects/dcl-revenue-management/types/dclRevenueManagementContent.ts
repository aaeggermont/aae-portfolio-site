import type { AboutRevenueManagementSectionData } from "@/app/projects/dcl-revenue-management/components/AboutRevenueManagementSection";
import type { DesignChallengeSectionData } from "@/app/projects/dcl-revenue-management/components/DesignChallengeSection";
import type { ProjectAtAGlanceSectionData } from "@/app/projects/dcl-revenue-management/components/ProjectAtAGlanceSection";
import type { ProjectHighlightsSectionData } from "@/app/projects/dcl-revenue-management/components/ProjectHighlightsSection";
import type { ProjectOverviewSectionData } from "@/app/projects/dcl-revenue-management/components/ProjectOverviewSection";
import type { SectionDelimiterData } from "@/app/projects/dcl-revenue-management/components/SectionDelimiter";

/**
 * Firestore content shape for Disney Cruise Line Revenue Management.
 * The public preview reads `projects_content/project_2`.
 * The restricted case study reads `projects_content/project_10`.
 * Page copy is not stored in the repo.
 */
type DclImageAsset = {
  objectPath: string;
  alt: string;
  width: number;
  height: number;
};

type DclCaseStudyNarrativeSection = {
  index: string;
  eyebrow: string;
  title: string;
  paragraphs: string[];
  callout: string;
  calloutIcon: DclImageAsset;
  backgroundColor?: string;
};

export type DclResearchFindingDetail = {
  finding: string[];
  quotes: string[];
  /** Paraphrased participant feedback, shown after the quotes without quotation marks. */
  feedbackNote?: string;
  insights: Array<{ label: string; text: string }>;
  opportunities: string[];
};

export type DclResearchNoteLabels = {
  researchFinding: string;
  participantFeedback: string;
  keyInsights: string;
  designOpportunities: string;
  closeNote: string;
  detailPending: string;
};

export type DclRevenueManagementDataProjectDocument = {
  id: string;
  project: {
    projectId: number;
    projectKey: string;
  };
  gateTitle: string;
  projectHeader: {
    banner: DclImageAsset;
    kicker: string;
    title: string;
    subtitle: string;
    metadata: Array<{ label: string; value: string }>;
  };
  projectOverviewSection: ProjectOverviewSectionData;
  aboutRevenueManagementSection: AboutRevenueManagementSectionData;
  projectAtAGlanceSection: ProjectAtAGlanceSectionData;
  challengeSection: DesignChallengeSectionData;
  projectHighlightsSection: ProjectHighlightsSectionData;
  sectionDelimiter: SectionDelimiterData;
  caseStudySections: {
    platform: DclCaseStudyNarrativeSection;
    challenge: DclCaseStudyNarrativeSection;
    designOpportunity: DclCaseStudyNarrativeSection & {
      showcaseImage: DclImageAsset;
      showcaseAnnotation: { title: string; description: string };
    };
    understandingExperience: {
      index: string;
      eyebrow: string;
      title: string;
      paragraphs: string[];
      methodology: {
        eyebrow: string;
        index: string;
        title: string;
        description: string;
        cards: Array<{
          step: string;
          title: string;
          description: string;
          icon: DclImageAsset;
        }>;
        closingParagraph: string;
        artifactSubsection: {
          title: string;
          eyebrow: string;
          index: string;
          description: string;
          image: DclImageAsset;
          annotation: { title: string; description: string };
        };
        experienceMapSubsection?: {
          eyebrow: string;
          index: string;
          title: string;
          paragraphs: string[];
          image?: DclImageAsset;
          annotation?: { title: string; description: string };
        };
        findingsSubsection: {
          title: string;
          eyebrow: string;
          index: string;
          paragraphs: string[];
          prompt: string;
          cardCallToAction: string;
          noteLabels: DclResearchNoteLabels;
          themeGroups: Array<{
            index: string;
            title: string;
            cards: Array<{
              title: string;
              description: string;
              icon: DclImageAsset;
              detail?: DclResearchFindingDetail;
            }>;
          }>;
        };
      };
    };
  };
};

/** Preview is public `project_2`. The case study is restricted `project_10`. */
export const DCL_RMS_PREVIEW_PROJECT_ID = 2;
export const DCL_RMS_PREVIEW_PROJECT_KEY = "project_2";
export const DCL_RMS_FULL_PROJECT_ID = 10;
export const DCL_RMS_FULL_PROJECT_KEY = "project_10";
export const DCL_RMS_GATE_TITLE = "Disney Cruise Line Revenue Management";
