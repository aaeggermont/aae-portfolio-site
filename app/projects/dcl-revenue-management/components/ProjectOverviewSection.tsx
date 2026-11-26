"use client";

import Box from "@mui/material/Box";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";

import ProjectImage from "@/lib/media/ProjectImage";
import { overviewParagraphMaxWidthSx } from "../layoutConfig";
import { DCL_COLORS, dclType } from "../typography";

export type ProjectOverviewSectionData = {
  kicker: string;
  title: string;
  paragraphs: string[];
  image: {
    objectPath: string;
    alt: string;
    width: number;
    height: number;
  };
  imageCaption: string;
};

type Props = {
  data: ProjectOverviewSectionData;
};

export default function ProjectOverviewSection({ data }: Props) {
  return (
    <Stack
      component="section"
      spacing={0}
      sx={{
        width: "100%",
        maxWidth: 1200,
        mx: "auto",
        borderTop: "1px solid rgba(16, 67, 98, 0.16)",
        pt: { xs: 3, md: 4 },
      }}
    >
      <Typography
        component="p"
        sx={dclType.sectionEyebrow}
      >
        {data.kicker}
      </Typography>

      <Typography
        component="h2"
        sx={{ ...dclType.sectionHeadingPrimary, mt: { xs: 1, md: 1.5 } }}
      >
        {data.title}
      </Typography>

      <Box sx={{ ...overviewParagraphMaxWidthSx, mt: { xs: 2, md: 2.5 } }}>
        {data.paragraphs.map((paragraph, index) => (
          <Typography
            key={`${index}-${paragraph.slice(0, 24)}`}
            component="p"
            sx={{
              ...dclType.introParagraph,
              mb: index < data.paragraphs.length - 1 ? { xs: 2, md: 2.5 } : 0,
            }}
          >
            {paragraph}
          </Typography>
        ))}
      </Box>

      <Box
        sx={{
          mt: { xs: 2.5, md: 3 },
          width: "100%",
          borderRadius: "12px",
          px: { xs: 2, md: 2.5 },
          py: { xs: 2.5, md: 3 },
          backgroundColor: DCL_COLORS.cardBackground,
          textAlign: "center",
        }}
      >
        <Box sx={{ width: "100%", maxWidth: 760, mx: "auto", lineHeight: 0 }}>
          <ProjectImage
            objectPath={data.image.objectPath}
            alt={data.image.alt}
            width={data.image.width}
            height={data.image.height}
            sizes="(max-width: 767px) 92vw, (max-width: 1023px) 760px, 760px"
            style={{ width: "100%", height: "auto", objectFit: "contain" }}
          />
        </Box>

        <Typography
          component="p"
          sx={{
            ...dclType.imageCaption,
            mt: 1.5,
          }}
        >
          {data.imageCaption}
        </Typography>
      </Box>
    </Stack>
  );
}
