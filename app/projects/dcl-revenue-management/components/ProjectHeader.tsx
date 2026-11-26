"use client";

import { useCallback, useEffect, useRef } from "react";
import { Box, Stack, Typography } from "@mui/material";

import {
  LAYOUT_DIMENSIONS,
} from "@/app/projects/dcl-revenue-management/layoutConfig";
import { DCL_COLORS, dclType } from "@/app/projects/dcl-revenue-management/typography";
import {
  dclRevenueManagementDataProject,
  type DclRevenueManagementDataProjectDocument,
} from "@/scripts/dcl-revenue-management.data";
import { breakpointMediaQuery } from "@/lib/responsive/breakpoints";
import ProjectImage from "@/lib/media/ProjectImage";

type ProjectHeaderProps = {
  data: DclRevenueManagementDataProjectDocument["projectHeader"];
  onReady?: () => void;
};

/** Full-bleed wave hero with copy overlay + metadata row (Role / Year / Team). */
export default function ProjectHeader({ data, onReady }: ProjectHeaderProps) {
  const bannerRef = useRef<HTMLDivElement | null>(null);
  const reportedReadyRef = useRef(false);

  const reportReady = useCallback(() => {
    if (reportedReadyRef.current) return;
    reportedReadyRef.current = true;
    onReady?.();
  }, [onReady]);

  const safeData =
    data && typeof data.banner?.objectPath === "string"
      ? data
      : dclRevenueManagementDataProject.projectHeader;

  useEffect(() => {
    reportedReadyRef.current = false;

    let cancelled = false;
    let rafId = 0;
    let img: HTMLImageElement | null = null;
    let loadHandler: (() => void) | null = null;

    const finish = (target: HTMLImageElement) => {
      void target.decode?.().then(reportReady).catch(reportReady);
    };

    const attach = () => {
      if (cancelled) return;
      img = bannerRef.current?.querySelector("img") ?? null;
      if (!img) {
        rafId = requestAnimationFrame(attach);
        return;
      }

      if (img.complete && img.naturalWidth > 0) {
        finish(img);
        return;
      }

      loadHandler = () => finish(img!);
      img.addEventListener("load", loadHandler, { once: true });
      img.addEventListener("error", reportReady, { once: true });
    };

    attach();

    return () => {
      cancelled = true;
      cancelAnimationFrame(rafId);
      if (img && loadHandler) {
        img.removeEventListener("load", loadHandler);
      }
      if (img) {
        img.removeEventListener("error", reportReady);
      }
    };
  }, [safeData.banner.objectPath, reportReady]);

  const { banner, kicker, title, subtitle, metadata } = safeData;

  return (
    <Box
      component="section"
      sx={{
        position: "relative",
        width: "100vw",
        maxWidth: "none",
        ml: "calc(50% - 50vw)",
        mr: "calc(50% - 50vw)",
        overflowX: "hidden",
        boxSizing: "border-box",
        bgcolor: "#FFFFFF",
      }}
    >
      <Box sx={{ width: "100%" }}>
        <Box
          ref={bannerRef}
          sx={{
            position: "relative",
            width: "100%",
            minHeight: { xs: 420, md: 520, lg: 600 },
            overflow: "hidden",
            lineHeight: 0,
            "& img": {
              width: "100%",
              height: "100%",
              display: "block",
            },
          }}
        >
          <ProjectImage
            objectPath={banner.objectPath}
            alt={banner.alt}
            width={banner.width}
            height={banner.height}
            priority
            fill
            sizes="100vw"
            style={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
              objectPosition: "center top",
            }}
          />

          <Stack
            component="header"
            spacing={0}
            alignItems={{ xs: "center", md: "flex-start" }}
            sx={{
              position: "absolute",
              zIndex: 1,
              // Vertically center the hero copy block in the wave section.
              top: "50%",
              transform: "translateY(-50%)",
              left: {
                xs: LAYOUT_DIMENSIONS.mobile.margin,
                md: "clamp(120px, 16vw, 170px)",
                lg: "clamp(130px, 16vw, 190px)",
              },
              right: {
                xs: LAYOUT_DIMENSIONS.mobile.margin,
                md: "auto",
              },
              maxWidth: { xs: "100%", md: 620, lg: 700 },
              textAlign: { xs: "center", md: "left" },
              pointerEvents: "none",
              [breakpointMediaQuery.desktopUp]: {
                left: LAYOUT_DIMENSIONS.desktop.margin,
              },
            }}
          >
            <Typography
              component="p"
              sx={{
                ...dclType.heroEyebrow,
                mb: { xs: 1, md: 1.5 },
              }}
            >
              {kicker}
            </Typography>
            <Typography
              component="h1"
              sx={{
                ...dclType.heroTitle,
                mb: { xs: 1, md: 1.5 },
              }}
            >
              {title}
            </Typography>
            <Typography
              component="p"
              sx={{
                ...dclType.heroSubtitle,
              }}
            >
              {subtitle}
            </Typography>
          </Stack>
        </Box>

        <Box sx={{ py: { xs: 3, md: 4 }, backgroundColor: "#FFFFFF" }}>
          <Box
            sx={{
              width: "100%",
              maxWidth: LAYOUT_DIMENSIONS.desktop.maxWidth,
              mx: "auto",
              px: {
                xs: LAYOUT_DIMENSIONS.mobile.margin,
                md: LAYOUT_DIMENSIONS.tablet.margin,
                lg: LAYOUT_DIMENSIONS.desktop.margin,
              },
              display: "grid",
              gridTemplateColumns: { xs: "1fr", md: "repeat(3, minmax(0, 1fr))" },
              gap: { xs: 2.5, md: 4, lg: 6 },
            }}
          >
            {metadata.map((item) => (
              <Box key={item.label}>
                <Typography
                  component="p"
                  sx={{
                    ...dclType.metadataLabel,
                    mb: 1,
                  }}
                >
                  {item.label}
                </Typography>
                <Typography
                  component="p"
                  sx={{
                    ...dclType.metadataValue,
                    color: DCL_COLORS.primaryNavy,
                  }}
                >
                  {item.value}
                </Typography>
              </Box>
            ))}
          </Box>
        </Box>
      </Box>
    </Box>
  );
}
