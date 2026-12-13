"use client";

import Box from "@mui/material/Box";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import type { ReactNode } from "react";

import ProjectImage from "@/lib/media/ProjectImage";
import type {
  DclResearchFindingDetail,
  DclResearchNoteLabels,
} from "../types/dclRevenueManagementContent";
import { DCL_BODY_FONT, DCL_DISPLAY_FONT } from "../typography";
import { RESEARCH_NOTE_COLORS as C } from "../researchNoteTheme";

export type NoteInsightFinding = {
  areaIndex: string;
  areaTitle: string;
  title: string;
  description: string;
  icon: { objectPath: string; width: number; height: number };
  detail?: DclResearchFindingDetail;
};

type PageProps = {
  finding: NoteInsightFinding;
  labels: DclResearchNoteLabels;
};

const pagePaddingSx = { px: { xs: 3.5, sm: 4.5 }, py: 3.5 };

const bodyTextSx = {
  fontFamily: DCL_BODY_FONT,
  fontSize: "0.875rem",
  lineHeight: 1.625,
  color: C.ink,
};

function NoteInsightLabel({ children }: { children: ReactNode }) {
  return (
    <Typography
      component="h4"
      sx={{
        display: "flex",
        alignItems: "center",
        gap: 1.25,
        fontFamily: DCL_BODY_FONT,
        fontSize: "10.5px",
        fontWeight: 600,
        lineHeight: 1.4,
        letterSpacing: "0.2em",
        textTransform: "uppercase",
        color: C.sea,
      }}
    >
      <Box
        component="span"
        aria-hidden
        sx={{ width: 20, height: "1px", backgroundColor: `rgba(${C.amberRgb}, 0.7)` }}
      />
      {children}
    </Typography>
  );
}

type LeftPageProps = PageProps & {
  titleId: string;
  descriptionId: string;
};

export function NoteInsightPageLeft({ finding, labels, titleId, descriptionId }: LeftPageProps) {
  const { detail } = finding;

  return (
    <Box sx={pagePaddingSx}>
      <Box sx={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: 2 }}>
        <Box sx={{ minWidth: 0 }}>
          <Typography
            component="p"
            sx={{
              fontFamily: DCL_BODY_FONT,
              fontSize: "10.5px",
              fontWeight: 600,
              lineHeight: 1.4,
              letterSpacing: "0.1em",
              textTransform: "uppercase",
              color: C.sea,
            }}
          >
            {finding.areaIndex} · {finding.areaTitle}
          </Typography>
          <Typography
            id={titleId}
            component="h3"
            sx={{
              mt: 1.25,
              fontFamily: DCL_DISPLAY_FONT,
              fontSize: "1.5rem",
              fontWeight: 700,
              lineHeight: 1.25,
              letterSpacing: "-0.02em",
              color: C.deepsea,
            }}
          >
            {finding.title}
          </Typography>
          <Typography id={descriptionId} component="p" sx={{ ...bodyTextSx, mt: 0.75, fontStyle: "italic" }}>
            {finding.description}
          </Typography>
        </Box>

        <Box aria-hidden sx={{ flexShrink: 0, width: 48, height: 48, lineHeight: 0 }}>
          <ProjectImage
            objectPath={finding.icon.objectPath}
            alt=""
            width={finding.icon.width}
            height={finding.icon.height}
            sizes="48px"
            style={{ width: "100%", height: "100%", objectFit: "contain" }}
          />
        </Box>
      </Box>

      {detail ? (
        <>
          <Box sx={{ mt: 3 }}>
            <NoteInsightLabel>{labels.researchFinding}</NoteInsightLabel>
            <Stack spacing={1.5} sx={{ mt: 1.5 }}>
              {detail.finding.map((paragraph) => (
                <Typography key={paragraph} component="p" sx={bodyTextSx}>
                  {paragraph}
                </Typography>
              ))}
            </Stack>
          </Box>

          {detail.quotes.length > 0 || detail.feedbackNote ? (
            <Box sx={{ mt: 3 }}>
              <NoteInsightLabel>{labels.participantFeedback}</NoteInsightLabel>
              <Stack component="ul" spacing={1.5} sx={{ mt: 1.5, mb: 0, p: 0, listStyle: "none" }}>
                {detail.quotes.map((quote) => (
                  <Box
                    key={quote}
                    component="li"
                    sx={{
                      position: "relative",
                      pl: 2,
                      "&::before": {
                        content: '""',
                        position: "absolute",
                        left: 0,
                        top: 0,
                        height: "100%",
                        width: "1.5px",
                        backgroundColor: `rgba(${C.amberRgb}, 0.45)`,
                      },
                    }}
                  >
                    <Typography component="p" sx={{ ...bodyTextSx, fontStyle: "italic" }}>
                      “{quote}”
                    </Typography>
                  </Box>
                ))}
              </Stack>
              {detail.feedbackNote ? (
                <Typography component="p" sx={{ ...bodyTextSx, mt: 1.5 }}>
                  {detail.feedbackNote}
                </Typography>
              ) : null}
            </Box>
          ) : null}
        </>
      ) : null}
    </Box>
  );
}

export function NoteInsightPageRight({ finding, labels }: PageProps) {
  const { detail } = finding;

  if (!detail) {
    return (
      <Box sx={pagePaddingSx}>
        <Typography component="p" sx={bodyTextSx}>
          {labels.detailPending}
        </Typography>
      </Box>
    );
  }

  return (
    <Box sx={pagePaddingSx}>
      <NoteInsightLabel>{labels.keyInsights}</NoteInsightLabel>
      <Stack component="ul" spacing={1.5} sx={{ mt: 1.5, mb: 0, p: 0, listStyle: "none" }}>
        {detail.insights.map((insight) => (
          <Typography key={insight.label} component="li" sx={bodyTextSx}>
            <Box component="span" sx={{ fontWeight: 600, color: C.deepsea }}>
              {insight.label}:{" "}
            </Box>
            {insight.text}
          </Typography>
        ))}
      </Stack>

      <Box sx={{ mt: 3 }}>
        <NoteInsightLabel>{labels.designOpportunities}</NoteInsightLabel>
        <Stack component="ul" spacing={1} sx={{ mt: 1.5, mb: 0, p: 0, listStyle: "none" }}>
          {detail.opportunities.map((item) => (
            <Typography key={item} component="li" sx={{ ...bodyTextSx, display: "flex", gap: 1.25 }}>
              <Box
                component="span"
                aria-hidden
                sx={{
                  flexShrink: 0,
                  width: 6,
                  height: 6,
                  mt: "7px",
                  transform: "rotate(45deg)",
                  backgroundColor: `rgb(${C.amberRgb})`,
                }}
              />
              <span>{item}</span>
            </Typography>
          ))}
        </Stack>
      </Box>
    </Box>
  );
}
