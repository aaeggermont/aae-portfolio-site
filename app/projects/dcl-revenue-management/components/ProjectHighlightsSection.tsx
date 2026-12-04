"use client";

import Box from "@mui/material/Box";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";

import ProjectImage from "@/lib/media/ProjectImage";
import { DCL_COLORS, dclType } from "../typography";

export type ProjectHighlightCard = {
  title: string;
  description: string;
  icon: {
    objectPath: string;
    alt: string;
    width: number;
    height: number;
  };
};

export type ProjectHighlightsSectionData = {
  title: string;
  cards: ProjectHighlightCard[];
};

type Props = {
  data: ProjectHighlightsSectionData;
};

export default function ProjectHighlightsSection({ data }: Props) {
  return (
    <Stack
      component="section"
      spacing={{ xs: 2, md: 2.5 }}
      sx={{ width: "100%", maxWidth: 1200, mx: "auto" }}
    >
      <Typography
        component="h2"
        sx={dclType.sectionEyebrow}
      >
        {data.title}
      </Typography>

      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: { xs: "1fr", md: "repeat(2, minmax(0, 1fr))" },
          gap: { xs: 2, md: 3 },
        }}
      >
        {data.cards.map((card) => (
          <Box
            key={card.title}
            sx={{
              borderRadius: "8px",
              backgroundColor: DCL_COLORS.cardBackground,
              px: { xs: 2.5, md: 3.5 },
              py: { xs: 2.5, md: 3.5 },
              minHeight: { xs: 210, md: 230 },
              display: "flex",
              flexDirection: "column",
            }}
          >
            <Box sx={{ width: { xs: 64, md: 80 }, height: { xs: 64, md: 80 }, mb: 1.5, lineHeight: 0 }}>
              <ProjectImage
                objectPath={card.icon.objectPath}
                alt={card.icon.alt}
                width={card.icon.width}
                height={card.icon.height}
                sizes="(max-width: 767px) 64px, 80px"
                style={{ width: "100%", height: "100%", objectFit: "contain" }}
              />
            </Box>

            <Typography
              component="h3"
              sx={{ ...dclType.cardHeading, mb: 1 }}
            >
              {card.title}
            </Typography>

            <Typography
              component="p"
              sx={dclType.cardDescription}
            >
              {card.description}
            </Typography>
          </Box>
        ))}
      </Box>
    </Stack>
  );
}
