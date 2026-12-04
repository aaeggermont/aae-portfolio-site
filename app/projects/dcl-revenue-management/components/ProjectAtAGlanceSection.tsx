"use client";

import Box from "@mui/material/Box";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";

import { DCL_COLORS, dclType } from "../typography";

export type ProjectAtAGlanceItem = {
  value: string;
  label: string;
};

export type ProjectAtAGlanceSectionData = {
  title: string;
  items: ProjectAtAGlanceItem[];
};

type Props = {
  data: ProjectAtAGlanceSectionData;
};

export default function ProjectAtAGlanceSection({ data }: Props) {
  return (
    <Stack
      component="section"
      spacing={{ xs: 2.5, md: 3 }}
      sx={{
        width: "100%",
        maxWidth: 1200,
        mx: "auto",
        alignItems: "center",
      }}
    >
      <Typography
        component="h2"
        sx={{ ...dclType.sectionEyebrow, textAlign: "center" }}
      >
        {data.title}
      </Typography>

      <Box
        sx={{
          width: "100%",
          display: "grid",
          gridTemplateColumns: { xs: "1fr", md: "repeat(3, minmax(0, 1fr))" },
          gap: { xs: 2.5, sm: 2, md: 2.5 },
        }}
      >
        {data.items.map((item) => (
          <Stack key={item.label} spacing={1.25} alignItems="center">
            <Typography
              component="p"
              sx={dclType.metricNumber}
            >
              {item.value}
            </Typography>

            <Box
              sx={{
                width: 24,
                height: 2,
                borderRadius: 99,
                backgroundColor: DCL_COLORS.accentOrange,
              }}
            />

            <Typography
              component="p"
              sx={{
                ...dclType.metricLabel,
                textAlign: "center",
                maxWidth: 230,
              }}
            >
              {item.label}
            </Typography>
          </Stack>
        ))}
      </Box>
    </Stack>
  );
}
