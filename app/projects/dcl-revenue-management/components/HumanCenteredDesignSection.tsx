"use client";

import OpenInFullRoundedIcon from "@mui/icons-material/OpenInFullRounded";
import Box from "@mui/material/Box";
import IconButton from "@mui/material/IconButton";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import { useRef } from "react";

import { layoutContentContainerSx } from "@/app/projects/dcl-revenue-management/layoutConfig";
import ProjectImage from "@/lib/media/ProjectImage";
import ProjectImageLightbox from "@/lib/media/ProjectImageLightbox";
import type { DclRevenueManagementDataProjectDocument } from "@/app/projects/dcl-revenue-management/types/dclRevenueManagementContent";
import { dclType } from "../typography";

type HumanCenteredDesignSectionData =
  DclRevenueManagementDataProjectDocument["caseStudySections"]["designOpportunity"];

type Props = {
  data: HumanCenteredDesignSectionData;
};

export default function HumanCenteredDesignSection({ data }: Props) {
  const openPricingLightboxRef = useRef<(() => void) | null>(null);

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
                maxWidth: 440,
              }}
            >
              {data.title}
            </Typography>

            <Box
              sx={{
                mt: { xs: 4.25, md: 4.75 },
                width: { xs: "min(100%, clamp(260px, 86vw, 340px))", md: "100%" },
                mx: { xs: "auto", md: 0 },
                position: "relative",
                borderBottomLeftRadius: "12px",
                borderBottomRightRadius: "12px",
                pt: 1.25,
              }}
            >
              <Box
                component="svg"
                aria-hidden
                viewBox="0 0 120 10"
                preserveAspectRatio="none"
                sx={{ position: "absolute", insetInline: 0, top: 0, width: "100%", height: "10px", pointerEvents: "none" }}
              >
                <path
                  fill="#FFFFFF"
                  d="M0 5 C 10 1, 20 1, 30 5 S 50 9, 60 5 S 80 1, 90 5 S 110 9, 120 5 V10 H0 Z"
                />
                <path
                  fill="none"
                  stroke="#8DBAD2"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  vectorEffect="non-scaling-stroke"
                  d="M0 5 C 10 1, 20 1, 30 5 S 50 9, 60 5 S 80 1, 90 5 S 110 9, 120 5"
                />
              </Box>

              <Box
                sx={{
                  position: "relative",
                  overflow: "hidden",
                  borderBottomLeftRadius: "12px",
                  borderBottomRightRadius: "12px",
                  backgroundColor: "#FFFFFF",
                  px: 2.5,
                  pt: 2,
                  pb: 3.5,
                  borderLeft: "1px solid #E3EEF4",
                  borderRight: "1px solid #E3EEF4",
                  borderBottom: "1px solid #E3EEF4",
                }}
              >
                <Stack direction="row" spacing={1.5} alignItems="flex-start">
                  <Box sx={{ width: 22, height: 22, flexShrink: 0, mt: 0.25 }}>
                    <ProjectImage
                      objectPath={data.calloutIcon.objectPath}
                      alt={data.calloutIcon.alt}
                      width={data.calloutIcon.width}
                      height={data.calloutIcon.height}
                      sizes="22px"
                      style={{ width: "100%", height: "100%", objectFit: "contain" }}
                    />
                  </Box>
                  <Typography
                    component="p"
                    sx={{
                      ...dclType.cardDescription,
                      fontWeight: 500,
                      fontSize: { xs: "0.85rem", md: "0.9rem" },
                    }}
                  >
                    {data.callout}
                  </Typography>
                </Stack>

                <Box
                  component="svg"
                  aria-hidden
                  viewBox="0 0 120 16"
                  preserveAspectRatio="none"
                  sx={{ position: "absolute", insetInline: 0, bottom: 0, width: "100%", height: "16px", pointerEvents: "none" }}
                >
                  <path
                    fill="#DCEAF4"
                    d="M0 8 C 10 2, 20 2, 30 8 S 50 14, 60 8 S 80 2, 90 8 S 110 14, 120 8 V16 H0 Z"
                  />
                  <path
                    fill="#EAF3FA"
                    fillOpacity="0.9"
                    d="M0 12 C 12 7, 24 7, 36 12 S 60 17, 72 12 S 96 7, 108 12 S 118 15, 120 14 V16 H0 Z"
                  />
                </Box>
              </Box>
            </Box>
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

          <Box
            sx={{
              gridColumn: { xs: "1", lg: "1 / -1" },
              mt: { xs: 0, md: 0.5, lg: 1 },
              width: "100%",
            }}
          >
            <Box
              sx={{
                width: "100%",
                maxWidth: { xs: "100%", lg: 972 },
                mx: "auto",
                borderRadius: "12px",
                overflow: "hidden",
                border: "1px solid #E3EEF4",
                backgroundColor: "#FFFFFF",
                lineHeight: 0,
              }}
            >
              <ProjectImageLightbox
                objectPath={data.showcaseImage.objectPath}
                alt={data.showcaseImage.alt}
                lightboxId="dcl-rms-pricing-recommendations"
                width={data.showcaseImage.width}
                height={data.showcaseImage.height}
                openFromRef={openPricingLightboxRef}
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
                      component="h3"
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
                      {data.showcaseAnnotation.title}
                    </Typography>
                    <Typography
                      component="p"
                      sx={{
                        ...dclType.imageCaption,
                        color: "#405468",
                        fontSize: { xs: "0.9375rem", md: "1rem" },
                        lineHeight: 1.5,
                        m: 0,
                      }}
                    >
                      {data.showcaseAnnotation.description}
                    </Typography>
                  </Box>
                </Box>
                <IconButton
                  aria-label="Open pricing recommendations image"
                  onClick={() => openPricingLightboxRef.current?.()}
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
          </Box>
        </Box>
      </Box>
    </Box>
  );
}
