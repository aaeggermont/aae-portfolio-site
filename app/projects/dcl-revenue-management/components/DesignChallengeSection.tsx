"use client";

import Box from "@mui/material/Box";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";

import { overviewParagraphMaxWidthSx } from "../layoutConfig";
import { DCL_COLORS, dclType } from "../typography";

export type DesignChallengeSectionData = {
  kicker?: string;
  title: string;
  paragraphs: string[];
};

type Props = {
  data: DesignChallengeSectionData;
};

const FALLBACK_KICKER = "THE DESIGN CHALLENGE";

export default function DesignChallengeSection({ data }: Props) {
  return (
    <Box
      component="section"
      sx={{
        width: "100%",
        maxWidth: 1200,
        mx: "auto",
        px: { xs: 2, md: 2.5 },
        py: { xs: 3, md: 3.5 },
        backgroundColor: DCL_COLORS.alternateSectionBackground,
        borderRadius: "12px",
      }}
    >
      <Stack spacing={0}>
        <Typography
          component="p"
          sx={dclType.sectionEyebrow}
        >
          {data.kicker ?? FALLBACK_KICKER}
        </Typography>

        <Typography
          component="h2"
          sx={{ ...dclType.sectionHeadingSecondary, mt: { xs: 1, md: 1.5 } }}
        >
          {data.title}
        </Typography>

        <Box sx={{ ...overviewParagraphMaxWidthSx, mt: { xs: 2, md: 2.5 }, borderLeft: `2px solid ${DCL_COLORS.accentOrange}`, pl: 2 }}>
          {data.paragraphs.map((paragraph, index) => (
            <Typography
              key={`${index}-${paragraph.slice(0, 24)}`}
              component="p"
              sx={{
                ...dclType.challengeStatement,
                mb: index < data.paragraphs.length - 1 ? { xs: 2, md: 2.5 } : 0,
              }}
            >
              {paragraph}
            </Typography>
          ))}
        </Box>
      </Stack>
    </Box>
  );
}
