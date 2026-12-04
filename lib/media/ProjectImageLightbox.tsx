"use client";

import OpenInFullRoundedIcon from "@mui/icons-material/OpenInFullRounded";
import { Box, CircularProgress, IconButton, Typography } from "@mui/material";
import { SlideshowLightbox } from "lightbox.js-react";
import type { CSSProperties, MutableRefObject, ReactNode } from "react";
import { useEffect, useRef } from "react";

import { useProjectAccess } from "@/lib/access/ProjectAccessContext";
import {
  buildPublicStorageUrl,
  stripLeadingSlash,
} from "@/lib/firebase/publicStorageUrl";
import {
  lightboxIconColorForModalBackground,
  PROJECT_IMAGE_LIGHTBOX_MODAL_BG_WHITE,
} from "@/lib/media/lightboxModal";
import { useSignedMediaUrl } from "@/lib/media/useSignedMediaUrl";
import { breakpointMediaQuery } from "@/lib/responsive/breakpoints";

export type ProjectImageLightboxProps = {
  objectPath: string;
  alt: string;
  /** Unique id for `data-lightboxjs` / `lightboxIdentifier` (stable per image). */
  lightboxId: string;
  width: number;
  height: number;
  className?: string;
  style?: CSSProperties;
  /** Backdrop when the lightbox is open. */
  modalBackground?: string;
  /** Optional contextual content rendered beside the expanded image. */
  lightboxSidebar?: ReactNode;
  /** Which side of the expanded image the sidebar sits on. */
  lightboxSidebarPlacement?: "left" | "right";
  /** Sidebar column width (hidden below the tablet breakpoint). */
  lightboxSidebarWidthPx?: number;
  /** Renders a top-right expand control that opens the same lightbox. */
  showExpandButton?: boolean;
  /** Accessible label for the optional expand control. */
  expandButtonAriaLabel?: string;
  /** Optional external trigger hook; assign and call to open lightbox from custom UI. */
  openFromRef?: MutableRefObject<(() => void) | null>;
};

/**
 * Click-to-zoom image using `lightbox.js-react` (same stack as `ResearchMethodImageBlock`).
 * Requires `NEXT_PUBLIC_LIGHTBOXJS_LICENSE` and `initLightboxJS` in `app/providers.tsx`.
 */
export default function ProjectImageLightbox({
  objectPath,
  alt,
  lightboxId,
  width,
  height,
  className,
  style,
  modalBackground = PROJECT_IMAGE_LIGHTBOX_MODAL_BG_WHITE,
  lightboxSidebar,
  lightboxSidebarPlacement = "right",
  lightboxSidebarWidthPx = 360,
  showExpandButton = false,
  expandButtonAriaLabel = "Open image in lightbox",
  openFromRef,
}: ProjectImageLightboxProps) {
  const imgRef = useRef<HTMLImageElement | null>(null);
  const openLightbox = () => {
    imgRef.current?.click();
  };

  useEffect(() => {
    if (!openFromRef) return;
    openFromRef.current = openLightbox;
    return () => {
      openFromRef.current = null;
    };
  }, [openFromRef]);

  const { projectKey, visibility } = useProjectAccess();
  const normalizedPath = stripLeadingSlash(objectPath);
  const isPublic = visibility === "public";
  const publicUrl = isPublic ? buildPublicStorageUrl(normalizedPath) : null;
  const { url: signedUrl, error: signedError } = useSignedMediaUrl(
    projectKey,
    normalizedPath,
    { enabled: !isPublic },
  );
  const url = publicUrl ?? signedUrl;
  const error = publicUrl ? null : signedError;
  const modalBg = modalBackground;

  if (error) {
    return (
      <Typography color="error" variant="body2" sx={{ textAlign: "center" }}>
        Image failed: {error}
      </Typography>
    );
  }

  if (!url) {
    return (
      <Box
        sx={{
          width: "100%",
          display: "flex",
          justifyContent: "center",
          py: 4,
        }}
      >
        <CircularProgress size={32} sx={{ color: "rgba(0,0,0,0.4)" }} />
      </Box>
    );
  }

  /**
   * `lightbox.js` paints the modal background on the slide container only; a sidebar sibling
   * would leave the page visible through its column, so the wrapper repeats the background.
   */
  const sidebar = lightboxSidebar ? (
    <Box
      sx={{
        order: lightboxSidebarPlacement === "left" ? -1 : 1,
        display: "none",
        flexShrink: 0,
        boxSizing: "border-box",
        width: `min(${lightboxSidebarWidthPx}px, 38vw)`,
        height: "100vh",
        bgcolor: modalBg,
        backgroundColor: modalBg,
        overflowY: "auto",
        alignItems: "center",
        [breakpointMediaQuery.tabletUp]: {
          display: "flex",
        },
      }}
    >
      {lightboxSidebar}
    </Box>
  ) : undefined;

  return (
    <SlideshowLightbox
      framework="next"
      images={[{ src: url, alt }]}
      lightboxIdentifier={lightboxId}
      showThumbnails={false}
      showSlideshowIcon={false}
      showNavigationDots={false}
      backgroundColor={modalBg}
      iconColor={lightboxIconColorForModalBackground(modalBg)}
      modalClose="clickOutside"
      rightSidebarComponent={sidebar}
    >
      <Box sx={{ position: "relative", width: "100%" }}>
        <img
          ref={imgRef}
          src={url}
          alt={alt}
          data-lightboxjs={lightboxId}
          width={width}
          height={height}
          className={className}
          style={{
            display: "block",
            width: style?.width ?? "100%",
            height: style?.height ?? "auto",
            maxWidth: style?.maxWidth,
            cursor: "zoom-in",
            ...style,
          }}
        />
        {showExpandButton ? (
          <IconButton
            aria-label={expandButtonAriaLabel}
            onClick={(event) => {
              event.preventDefault();
              event.stopPropagation();
              openLightbox();
            }}
            sx={{
              position: "absolute",
              top: 8,
              right: 8,
              width: 34,
              height: 34,
              borderRadius: "8px",
              backgroundColor: "rgba(255,255,255,0.92)",
              color: "#0B6E9F",
              border: "1px solid rgba(11, 110, 159, 0.3)",
              boxShadow: "0 1px 4px rgba(0,0,0,0.08)",
              "&:hover": {
                backgroundColor: "rgba(255,255,255,1)",
              },
            }}
          >
            <OpenInFullRoundedIcon sx={{ fontSize: 18 }} />
          </IconButton>
        ) : null}
      </Box>
    </SlideshowLightbox>
  );
}
