"use client";

import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";

import { overviewParagraphMaxWidthSx } from "../layoutConfig";
import { dclType } from "../typography";

export type AboutRevenueManagementSectionData = {
  title: string;
  paragraphs: string[];
};

type Props = {
  data: AboutRevenueManagementSectionData;
};

export default function AboutRevenueManagementSection({ data }: Props) {
  return (
    <Stack
      component="section"
      spacing={0}
      sx={{ width: "100%", maxWidth: 1200, mx: "auto" }}
    >
      <Typography
        component="h2"
        sx={dclType.sectionHeadingSecondary}
      >
        {data.title}
      </Typography>

      <Stack spacing={{ xs: 2, md: 2.5 }} sx={{ ...overviewParagraphMaxWidthSx, mt: { xs: 2, md: 2.5 } }}>
        {data.paragraphs.map((paragraph, index) => (
          <Typography
            key={`${index}-${paragraph.slice(0, 24)}`}
            component="p"
            sx={index === 0 ? dclType.introParagraph : dclType.bodyParagraph}
          >
            {paragraph}
          </Typography>
        ))}
      </Stack>
    </Stack>
  );
}
