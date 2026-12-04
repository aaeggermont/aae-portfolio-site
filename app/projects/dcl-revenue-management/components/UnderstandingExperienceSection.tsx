"use client";

import OpenInFullRoundedIcon from "@mui/icons-material/OpenInFullRounded";
import Box from "@mui/material/Box";
import IconButton from "@mui/material/IconButton";
import OpenInNewRoundedIcon from "@mui/icons-material/OpenInNewRounded";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import { useRef } from "react";

import { layoutContentContainerSx } from "@/app/projects/dcl-revenue-management/layoutConfig";
import ProjectImage from "@/lib/media/ProjectImage";
import ProjectImageLightbox from "@/lib/media/ProjectImageLightbox";
import type { DclRevenueManagementDataProjectDocument } from "@/scripts/dcl-revenue-management.data";

type UnderstandingExperienceSectionData =
  DclRevenueManagementDataProjectDocument["caseStudySections"]["understandingExperience"];

type Props = {
  data: UnderstandingExperienceSectionData;
};

export default function UnderstandingExperienceSection({ data }: Props) {
  const openArtifactLightboxRef = useRef<(() => void) | null>(null);

  return (
    <Box component="section" sx={{ width: "100%", py: { xs: 4, md: 6 }, backgroundColor: "#fff" }}>
      <Box sx={layoutContentContainerSx}>
        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: { xs: "1fr", lg: "minmax(0, 0.95fr) minmax(0, 1.4fr)" },
            gap: { xs: 4, lg: 7 },
            alignItems: "start",
          }}
        >
          <Stack spacing={0}>
            <Typography
              component="p"
              sx={{
                fontFamily: 'var(--font-sora), "Sora", Helvetica, sans-serif',
                fontSize: "0.875rem",
                fontWeight: 700,
                letterSpacing: "0.18em",
                color: "#F59E0B",
              }}
            >
              {data.index}
            </Typography>
            <Typography
              component="p"
              sx={{
                mt: 0.5,
                fontFamily: 'var(--font-inter), "Inter", Helvetica, sans-serif',
                fontSize: "0.75rem",
                fontWeight: 600,
                textTransform: "uppercase",
                letterSpacing: "0.28em",
                color: "#2D617C",
              }}
            >
              {data.eyebrow}
            </Typography>

            <Typography
              component="h2"
              sx={{
                fontFamily: 'var(--font-sora), "Sora", Helvetica, sans-serif',
                fontSize: { xs: "1.375rem", md: "1.625rem" },
                fontWeight: 700,
                letterSpacing: "-0.02em",
                lineHeight: { xs: "1.875rem", md: "2.125rem" },
                color: "#083D5E",
                mt: { xs: 1.2, md: 1.5 },
                maxWidth: 420,
              }}
            >
              {data.title}
            </Typography>
          </Stack>

          <Stack spacing={2.5} sx={{ mt: { xs: 0, lg: "3.125rem" } }}>
            {data.paragraphs.map((paragraph) => (
              <Typography
                key={paragraph}
                component="p"
                sx={{
                  fontFamily: 'var(--font-inter), "Inter", Helvetica, sans-serif',
                  fontSize: "1.125rem",
                  fontWeight: 400,
                  letterSpacing: 0,
                  lineHeight: 1.625,
                  color: "#405468",
                }}
              >
                {paragraph}
              </Typography>
            ))}
          </Stack>
        </Box>

        <Stack spacing={0} sx={{ mt: { xs: 6, md: 7 } }}>
          <Typography
            component="p"
            sx={{
              fontFamily: 'var(--font-inter), "Inter", Helvetica, sans-serif',
              fontSize: "0.75rem",
              fontWeight: 600,
              textTransform: "uppercase",
              letterSpacing: "0.24em",
              lineHeight: "1rem",
              color: "#2D617C",
            }}
          >
            {data.methodology.eyebrow}
          </Typography>

          <Box
            sx={{
              mt: { xs: 1.25, md: 1.5 },
              display: "flex",
              alignItems: "baseline",
              gap: 1.25,
              flexWrap: "wrap",
            }}
          >
            <Typography
              component="p"
              sx={{
                fontFamily: 'var(--font-sora), "Sora", Helvetica, sans-serif',
                fontSize: "0.875rem",
                fontWeight: 700,
                letterSpacing: "0.1em",
                lineHeight: "1.25rem",
                color: "#F59E0B",
              }}
            >
              {data.methodology.index}
            </Typography>
            <Typography
              component="h3"
              sx={{
                fontFamily: 'var(--font-sora), "Sora", Helvetica, sans-serif',
                fontSize: { xs: "1.125rem", md: "1.25rem" },
                fontWeight: 600,
                letterSpacing: "-0.015em",
                lineHeight: { xs: "1.625rem", md: "1.875rem" },
                color: "#083D5E",
              }}
            >
              {data.methodology.title}
            </Typography>
          </Box>

          <Typography
            component="p"
            sx={{
              mt: { xs: 2, md: 2.5 },
              fontFamily: 'var(--font-inter), "Inter", Helvetica, sans-serif',
              fontSize: "1.125rem",
              fontWeight: 400,
              letterSpacing: 0,
              lineHeight: 1.625,
              color: "#405468",
              maxWidth: 980,
            }}
          >
            {data.methodology.description}
          </Typography>

          <Box
            sx={{
              mt: { xs: 3.5, md: "50px", lg: "60px" },
              display: "flex",
              flexWrap: "wrap",
              justifyContent: { xs: "stretch", lg: "center" },
              gap: { xs: 2, md: 2.5, lg: 3 },
            }}
          >
            {data.methodology.cards.map((card) => (
              <Box
                key={card.step}
                sx={{
                  width: {
                    xs: "100%",
                    sm: "calc((100% - 16px) / 2)",
                    lg: "calc((100% - 48px) / 3)",
                  },
                  borderRadius: "14px",
                  backgroundColor: "#EAF4F9",
                  border: "1px solid transparent",
                  px: { xs: 2, md: 2.25 },
                  py: { xs: 2, md: 2.25 },
                  display: "flex",
                  flexDirection: "column",
                  minHeight: { xs: "auto", sm: 236, lg: 248 },
                  transition:
                    "transform 220ms ease, box-shadow 220ms ease, background-color 220ms ease, border-color 220ms ease",
                  "&:hover": {
                    transform: "translateY(-3px)",
                    boxShadow: "0 10px 24px rgba(8, 61, 94, 0.14)",
                    backgroundColor: "#F3F9FC",
                    borderColor: "#BFD7E6",
                  },
                }}
              >
                <Box sx={{ display: "flex", alignItems: "center", justifyContent: "space-between", mb: 1.75 }}>
                  <Box sx={{ width: 44, height: 44, lineHeight: 0 }}>
                    <ProjectImage
                      objectPath={card.icon.objectPath}
                      alt={card.icon.alt}
                      width={card.icon.width}
                      height={card.icon.height}
                      sizes="44px"
                      style={{ width: "100%", height: "100%", objectFit: "contain" }}
                    />
                  </Box>
                  <Typography
                    component="p"
                    sx={{
                      fontFamily: 'var(--font-sora), "Sora", Helvetica, sans-serif',
                      fontSize: "0.875rem",
                      lineHeight: 1,
                      fontWeight: 700,
                      color: "#F59E0B",
                      letterSpacing: "0.1em",
                    }}
                  >
                    {card.step}
                  </Typography>
                </Box>

                <Typography
                  component="h4"
                  sx={{
                    fontFamily: 'var(--font-sora), "Sora", Helvetica, sans-serif',
                    fontSize: "1rem",
                    lineHeight: "1.5rem",
                    fontWeight: 600,
                    letterSpacing: "-0.01em",
                    color: "#083D5E",
                    mb: 1,
                  }}
                >
                  {card.title}
                </Typography>

                <Typography
                  component="p"
                  sx={{
                    fontFamily: 'var(--font-inter), "Inter", Helvetica, sans-serif',
                    fontSize: "0.875rem",
                    fontWeight: 400,
                    lineHeight: 1.625,
                    letterSpacing: 0,
                    color: "#405468",
                  }}
                >
                  {card.description}
                </Typography>
              </Box>
            ))}
          </Box>

          <Typography
            component="p"
            sx={{
              mt: { xs: 4, md: "56px", lg: "68px" },
              fontFamily: 'var(--font-inter), "Inter", Helvetica, sans-serif',
              fontSize: "1.125rem",
              fontWeight: 400,
              letterSpacing: 0,
              lineHeight: 1.625,
              color: "#405468",
              maxWidth: 980,
            }}
          >
            {data.methodology.closingParagraph}
          </Typography>

          {data.methodology.artifactSubsection.title ? (
            <Stack spacing={0} sx={{ mt: { xs: 4.5, md: "64px", lg: "76px" }, maxWidth: 980 }}>
              <Typography
                component="p"
                sx={{
                  fontFamily: 'var(--font-inter), "Inter", Helvetica, sans-serif',
                  fontSize: "0.75rem",
                  fontWeight: 600,
                  textTransform: "uppercase",
                  letterSpacing: "0.24em",
                  lineHeight: "1rem",
                  color: "#2D617C",
                }}
              >
                {data.methodology.artifactSubsection.eyebrow}
              </Typography>

              <Box
                sx={{
                  mt: { xs: 1.25, md: 1.5 },
                  display: "flex",
                  alignItems: "baseline",
                  gap: 1.25,
                  flexWrap: "wrap",
                }}
              >
                <Typography
                  component="p"
                  sx={{
                    fontFamily: 'var(--font-sora), "Sora", Helvetica, sans-serif',
                    fontSize: "0.875rem",
                    fontWeight: 700,
                    letterSpacing: "0.1em",
                    lineHeight: "1.25rem",
                    color: "#F59E0B",
                  }}
                >
                  {data.methodology.artifactSubsection.index}
                </Typography>
                <Typography
                  component="h3"
                  sx={{
                    fontFamily: 'var(--font-sora), "Sora", Helvetica, sans-serif',
                    fontSize: { xs: "1.125rem", md: "1.25rem" },
                    fontWeight: 600,
                    letterSpacing: "-0.015em",
                    lineHeight: { xs: "1.625rem", md: "1.875rem" },
                    color: "#083D5E",
                  }}
                >
                  {data.methodology.artifactSubsection.title}
                </Typography>
              </Box>

              <Typography
                component="p"
                sx={{
                  mt: { xs: 2, md: 2.5 },
                  fontFamily: 'var(--font-inter), "Inter", Helvetica, sans-serif',
                  fontSize: "1.125rem",
                  fontWeight: 400,
                  letterSpacing: 0,
                  lineHeight: 1.625,
                  color: "#405468",
                }}
              >
                {data.methodology.artifactSubsection.description}
              </Typography>

              <Box
                sx={{
                  mt: { xs: 3.5, md: "50px", lg: "60px" },
                  width: "100%",
                  borderRadius: "12px",
                  overflow: "hidden",
                  border: "1px solid #E3EEF4",
                  backgroundColor: "#FFFFFF",
                  lineHeight: 0,
                }}
              >
                <ProjectImageLightbox
                  objectPath={data.methodology.artifactSubsection.image.objectPath}
                  alt={data.methodology.artifactSubsection.image.alt}
                  lightboxId="dcl-rms-affinity-thematic-analysis-artifact"
                  width={data.methodology.artifactSubsection.image.width}
                  height={data.methodology.artifactSubsection.image.height}
                  openFromRef={openArtifactLightboxRef}
                  style={{ width: "100%", height: "auto", display: "block", objectFit: "cover" }}
                />
                <Box
                  sx={{
                    px: { xs: 1.25, md: 1.75 },
                    py: { xs: 1.25, md: 1.5 },
                    borderTop: "1px solid #E3EEF4",
                    display: "flex",
                    alignItems: "flex-start",
                    justifyContent: "space-between",
                    gap: 1.5,
                    flexDirection: { xs: "column", sm: "row" },
                    lineHeight: "normal",
                  }}
                >
                  <Box sx={{ display: "flex", alignItems: "flex-start", gap: 1.25, minWidth: 0 }}>
                    <Box
                      sx={{
                        width: "2px",
                        height: { xs: "48px", md: "54px" },
                        borderRadius: "99px",
                        backgroundColor: "#ED9500",
                        flexShrink: 0,
                        mt: 0.25,
                      }}
                    />
                    <Box sx={{ minWidth: 0 }}>
                      <Typography
                        component="h4"
                        sx={{
                          fontFamily: 'var(--font-sora), "Sora", Helvetica, sans-serif',
                          fontSize: { xs: "0.9375rem", md: "1rem" },
                          lineHeight: 1.4,
                          letterSpacing: "-0.01em",
                          fontWeight: 500,
                          color: "#104362",
                          mb: 0.5,
                        }}
                      >
                        {data.methodology.artifactSubsection.annotation.title}
                      </Typography>
                      <Typography
                        component="p"
                        sx={{
                          fontFamily: 'var(--font-inter), "Inter", Helvetica, sans-serif',
                          color: "#405468",
                          fontSize: { xs: "0.9375rem", md: "1rem" },
                          lineHeight: 1.5,
                          m: 0,
                        }}
                      >
                        {data.methodology.artifactSubsection.annotation.description}
                      </Typography>
                    </Box>
                  </Box>
                  <IconButton
                    aria-label="Open affinity mapping artifact image"
                    onClick={() => openArtifactLightboxRef.current?.()}
                    sx={{
                      width: 30,
                      height: 30,
                      borderRadius: "8px",
                      alignSelf: { xs: "flex-end", sm: "flex-start" },
                      flexShrink: 0,
                      color: "#0B6E9F",
                      border: "1px solid rgba(11, 110, 159, 0.24)",
                      backgroundColor: "rgba(255,255,255,0.96)",
                      "&:hover": { backgroundColor: "#FFFFFF" },
                    }}
                  >
                    <OpenInFullRoundedIcon sx={{ fontSize: 16 }} />
                  </IconButton>
                </Box>
              </Box>
            </Stack>
          ) : null}

          {data.methodology.findingsSubsection.title ? (
            <Stack spacing={0} sx={{ mt: { xs: 4.5, md: "64px", lg: "76px" }, maxWidth: 980 }}>
              <Typography
                component="p"
                sx={{
                  fontFamily: 'var(--font-inter), "Inter", Helvetica, sans-serif',
                  fontSize: "0.75rem",
                  fontWeight: 600,
                  textTransform: "uppercase",
                  letterSpacing: "0.24em",
                  lineHeight: "1rem",
                  color: "#2D617C",
                }}
              >
                {data.methodology.findingsSubsection.eyebrow}
              </Typography>

              <Box
                sx={{
                  mt: { xs: 1.25, md: 1.5 },
                  display: "flex",
                  alignItems: "baseline",
                  gap: 1.25,
                  flexWrap: "wrap",
                }}
              >
                <Typography
                  component="p"
                  sx={{
                    fontFamily: 'var(--font-sora), "Sora", Helvetica, sans-serif',
                    fontSize: "0.875rem",
                    fontWeight: 700,
                    letterSpacing: "0.1em",
                    lineHeight: "1.25rem",
                    color: "#F59E0B",
                  }}
                >
                  {data.methodology.findingsSubsection.index}
                </Typography>
                <Typography
                  component="h3"
                  sx={{
                    fontFamily: 'var(--font-sora), "Sora", Helvetica, sans-serif',
                    fontSize: { xs: "1.125rem", md: "1.25rem" },
                    fontWeight: 600,
                    letterSpacing: "-0.015em",
                    lineHeight: { xs: "1.625rem", md: "1.875rem" },
                    color: "#083D5E",
                  }}
                >
                  {data.methodology.findingsSubsection.title}
                </Typography>
              </Box>

              {data.methodology.findingsSubsection.paragraphs.map((paragraph) => (
                <Typography
                  key={paragraph}
                  component="p"
                  sx={{
                    mt: { xs: 2, md: 2.5 },
                    fontFamily: 'var(--font-inter), "Inter", Helvetica, sans-serif',
                    fontSize: "1.125rem",
                    fontWeight: 400,
                    letterSpacing: 0,
                    lineHeight: 1.625,
                    color: "#405468",
                  }}
                >
                  {paragraph}
                </Typography>
              ))}

              <Typography
                component="p"
                sx={{
                  mt: { xs: 2, md: 2.5 },
                  fontFamily: 'var(--font-inter), "Inter", Helvetica, sans-serif',
                  fontSize: "1.125rem",
                  fontWeight: 400,
                  letterSpacing: 0,
                  lineHeight: 1.625,
                  color: "#405468",
                }}
              >
                {data.methodology.findingsSubsection.prompt}
              </Typography>

              {data.methodology.findingsSubsection.themeGroups.map((group) => (
                <Stack key={`${group.index}-${group.title}`} spacing={0} sx={{ mt: { xs: 3.5, md: 4.5 } }}>
                  <Box sx={{ display: "flex", alignItems: "baseline", gap: 1 }}>
                    <Typography
                      component="p"
                      sx={{
                        fontFamily: 'var(--font-sora), "Sora", Helvetica, sans-serif',
                        fontSize: "0.875rem",
                        lineHeight: "1.25rem",
                        fontWeight: 700,
                        letterSpacing: "0.1em",
                        color: "#F59E0B",
                      }}
                    >
                      {group.index}
                    </Typography>
                    <Typography
                      component="h4"
                      sx={{
                        fontFamily: 'var(--font-sora), "Sora", Helvetica, sans-serif',
                        fontSize: "1.25rem",
                        lineHeight: "1.75rem",
                        fontWeight: 600,
                        letterSpacing: "-0.01em",
                        color: "#083D5E",
                      }}
                    >
                      {group.title}
                    </Typography>
                  </Box>

                  <Box
                    sx={{
                      mt: { xs: 1.75, md: 2.25 },
                      display: "grid",
                      gridTemplateColumns: { xs: "1fr", sm: "repeat(2, minmax(0, 1fr))", lg: "repeat(3, minmax(0, 1fr))" },
                      gap: { xs: 2, md: 2.25 },
                    }}
                  >
                    {group.cards.map((card) => (
                      <Box
                        key={`${group.index}-${card.title}`}
                        sx={{
                          borderRadius: "12px",
                          backgroundColor: "#EAF4F9",
                          border: "1px solid transparent",
                          px: { xs: 2, md: 2.25 },
                          py: { xs: 2, md: 2.25 },
                          minHeight: 128,
                          ...(group.cards.length === 1
                            ? { gridColumn: { lg: "span 2" } }
                            : {}),
                          transition:
                            "transform 220ms ease, box-shadow 220ms ease, background-color 220ms ease, border-color 220ms ease",
                          "&:hover": {
                            transform: "translateY(-3px)",
                            boxShadow: "0 10px 24px rgba(8, 61, 94, 0.14)",
                            backgroundColor: "#F3F9FC",
                            borderColor: "#BFD7E6",
                          },
                        }}
                      >
                        <Box sx={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between" }}>
                          <Box sx={{ width: 40, height: 40, lineHeight: 0 }}>
                            <ProjectImage
                              objectPath={card.icon.objectPath}
                              alt={card.icon.alt}
                              width={card.icon.width}
                              height={card.icon.height}
                              sizes="40px"
                              style={{ width: "100%", height: "100%", objectFit: "contain" }}
                            />
                          </Box>
                          <OpenInNewRoundedIcon sx={{ fontSize: 14, color: "#6F8FA3", mt: 0.25 }} />
                        </Box>
                        <Typography
                          component="h5"
                          sx={{
                            mt: 1.25,
                            fontFamily: 'var(--font-sora), "Sora", Helvetica, sans-serif',
                            fontSize: "1rem",
                            lineHeight: "1.5rem",
                            fontWeight: 600,
                            letterSpacing: "-0.01em",
                            color: "#083D5E",
                          }}
                        >
                          {card.title}
                        </Typography>
                        <Typography
                          component="p"
                          sx={{
                            mt: 0.5,
                            fontFamily: 'var(--font-inter), "Inter", Helvetica, sans-serif',
                            fontSize: "0.875rem",
                            fontWeight: 400,
                            lineHeight: 1.625,
                            letterSpacing: 0,
                            color: "#405468",
                          }}
                        >
                          {card.description}
                        </Typography>
                      </Box>
                    ))}
                  </Box>
                </Stack>
              ))}
            </Stack>
          ) : null}
        </Stack>
      </Box>
    </Box>
  );
}
