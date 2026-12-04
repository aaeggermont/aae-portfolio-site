import type { SxProps, Theme } from "@mui/material/styles";

import { breakpointMediaQuery } from "@/lib/responsive/breakpoints";

export const DCL_DISPLAY_FONT = 'var(--font-sora), "Sora", Helvetica, sans-serif';
export const DCL_BODY_FONT = 'var(--font-inter), "Inter", Helvetica, sans-serif';

export const DCL_COLORS = {
  primaryNavy: "#104362",
  oceanBlue: "#0875A5",
  bodyText: "#354D63",
  secondaryText: "#64748B",
  accentOrange: "#ED9500",
  cardBackground: "#EAF4F9",
  alternateSectionBackground: "#F4F8FA",
} as const;

type ResponsiveSizePx = {
  mobile: number;
  tablet: number;
  desktop: number;
};

const pxToRem = (value: number): string => `${value / 16}rem`;

function responsiveSize(size: ResponsiveSizePx): SxProps<Theme> {
  return {
    fontSize: pxToRem(size.mobile),
    [breakpointMediaQuery.tabletUp]: {
      fontSize: pxToRem(size.tablet),
    },
    [breakpointMediaQuery.desktopUp]: {
      fontSize: pxToRem(size.desktop),
    },
  };
}

function createTypeSx(
  size: ResponsiveSizePx,
  options: {
    fontFamily: string;
    fontWeight: number;
    lineHeight: number;
    letterSpacing?: string;
    textTransform?: "uppercase";
    color?: string;
  },
): SxProps<Theme> {
  return {
    fontFamily: options.fontFamily,
    fontWeight: options.fontWeight,
    lineHeight: options.lineHeight,
    ...(options.letterSpacing ? { letterSpacing: options.letterSpacing } : {}),
    ...(options.textTransform ? { textTransform: options.textTransform } : {}),
    ...(options.color ? { color: options.color } : {}),
    ...responsiveSize(size),
  };
}

export const dclType = {
  heroEyebrow: createTypeSx(
    { mobile: 12, tablet: 13, desktop: 14 },
    {
      fontFamily: DCL_BODY_FONT,
      fontWeight: 600,
      lineHeight: 1.4,
      letterSpacing: "0.15em",
      textTransform: "uppercase",
      color: DCL_COLORS.oceanBlue,
    },
  ),
  heroTitle: createTypeSx(
    { mobile: 32, tablet: 40, desktop: 44 },
    {
      fontFamily: DCL_DISPLAY_FONT,
      fontWeight: 700,
      lineHeight: 1.1,
      letterSpacing: "-0.025em",
      color: DCL_COLORS.primaryNavy,
    },
  ),
  heroSubtitle: createTypeSx(
    { mobile: 18, tablet: 20, desktop: 22 },
    {
      fontFamily: DCL_DISPLAY_FONT,
      fontWeight: 400,
      lineHeight: 1.25,
      letterSpacing: "-0.015em",
      color: DCL_COLORS.oceanBlue,
    },
  ),
  sectionHeadingPrimary: createTypeSx(
    { mobile: 26, tablet: 28, desktop: 32 },
    {
      fontFamily: DCL_DISPLAY_FONT,
      fontWeight: 700,
      lineHeight: 1.2,
      letterSpacing: "-0.02em",
      color: DCL_COLORS.primaryNavy,
    },
  ),
  sectionHeadingSecondary: createTypeSx(
    { mobile: 22, tablet: 24, desktop: 26 },
    {
      fontFamily: DCL_DISPLAY_FONT,
      fontWeight: 600,
      lineHeight: 1.3,
      letterSpacing: "-0.01em",
      color: DCL_COLORS.primaryNavy,
    },
  ),
  sectionEyebrow: createTypeSx(
    { mobile: 12, tablet: 13, desktop: 13 },
    {
      fontFamily: DCL_BODY_FONT,
      fontWeight: 600,
      lineHeight: 1.4,
      letterSpacing: "0.15em",
      textTransform: "uppercase",
      color: DCL_COLORS.oceanBlue,
    },
  ),
  introParagraph: createTypeSx(
    { mobile: 17, tablet: 18, desktop: 18 },
    {
      fontFamily: DCL_BODY_FONT,
      fontWeight: 400,
      lineHeight: 1.6,
      color: DCL_COLORS.bodyText,
    },
  ),
  bodyParagraph: createTypeSx(
    { mobile: 16, tablet: 17, desktop: 17 },
    {
      fontFamily: DCL_BODY_FONT,
      fontWeight: 400,
      lineHeight: 1.65,
      color: DCL_COLORS.bodyText,
    },
  ),
  metricNumber: createTypeSx(
    { mobile: 28, tablet: 30, desktop: 32 },
    {
      fontFamily: DCL_DISPLAY_FONT,
      fontWeight: 600,
      lineHeight: 1.15,
      letterSpacing: "-0.02em",
      color: DCL_COLORS.primaryNavy,
    },
  ),
  metricLabel: createTypeSx(
    { mobile: 14, tablet: 15, desktop: 16 },
    {
      fontFamily: DCL_BODY_FONT,
      fontWeight: 400,
      lineHeight: 1.4,
      color: DCL_COLORS.secondaryText,
    },
  ),
  challengeStatement: createTypeSx(
    { mobile: 17, tablet: 18, desktop: 20 },
    {
      fontFamily: DCL_BODY_FONT,
      fontWeight: 400,
      lineHeight: 1.6,
      color: DCL_COLORS.bodyText,
    },
  ),
  cardHeading: createTypeSx(
    { mobile: 18, tablet: 20, desktop: 20 },
    {
      fontFamily: DCL_DISPLAY_FONT,
      fontWeight: 600,
      lineHeight: 1.3,
      letterSpacing: "-0.01em",
      color: DCL_COLORS.primaryNavy,
    },
  ),
  cardDescription: createTypeSx(
    { mobile: 16, tablet: 16, desktop: 16 },
    {
      fontFamily: DCL_BODY_FONT,
      fontWeight: 400,
      lineHeight: 1.55,
      color: DCL_COLORS.bodyText,
    },
  ),
  metadataLabel: createTypeSx(
    { mobile: 12, tablet: 12, desktop: 12 },
    {
      fontFamily: DCL_BODY_FONT,
      fontWeight: 600,
      lineHeight: 1.4,
      letterSpacing: "0.08em",
      textTransform: "uppercase",
      color: DCL_COLORS.oceanBlue,
    },
  ),
  metadataValue: createTypeSx(
    { mobile: 14, tablet: 15, desktop: 16 },
    {
      fontFamily: DCL_DISPLAY_FONT,
      fontWeight: 500,
      lineHeight: 1.5,
      color: DCL_COLORS.primaryNavy,
    },
  ),
  accessHeading: createTypeSx(
    { mobile: 20, tablet: 20, desktop: 22 },
    {
      fontFamily: DCL_DISPLAY_FONT,
      fontWeight: 600,
      lineHeight: 1.3,
      color: DCL_COLORS.primaryNavy,
    },
  ),
  accessDescription: createTypeSx(
    { mobile: 14, tablet: 15, desktop: 15 },
    {
      fontFamily: DCL_BODY_FONT,
      fontWeight: 400,
      lineHeight: 1.5,
      color: DCL_COLORS.bodyText,
    },
  ),
  buttonLabel: createTypeSx(
    { mobile: 15, tablet: 15, desktop: 15 },
    {
      fontFamily: DCL_BODY_FONT,
      fontWeight: 600,
      lineHeight: 1.4,
      color: DCL_COLORS.primaryNavy,
    },
  ),
  inputText: createTypeSx(
    { mobile: 16, tablet: 16, desktop: 16 },
    {
      fontFamily: DCL_BODY_FONT,
      fontWeight: 400,
      lineHeight: 1.5,
      color: DCL_COLORS.primaryNavy,
    },
  ),
  imageCaption: createTypeSx(
    { mobile: 13, tablet: 14, desktop: 14 },
    {
      fontFamily: DCL_BODY_FONT,
      fontWeight: 400,
      lineHeight: 1.5,
      color: DCL_COLORS.secondaryText,
    },
  ),
} as const;

// Backward-compatible wrappers used by legacy preview components.
export function titleTypeSx(
  _scaleKey?: "heroTitle" | "heroSubtitle" | "sectionTitle",
  extra?: SxProps<Theme>,
): SxProps<Theme> {
  return [dclType.sectionHeadingPrimary, extra] as SxProps<Theme>;
}

export function bodyTypeSx(
  _scaleKey?: "overviewBody" | "previewNotice",
  extra?: SxProps<Theme>,
): SxProps<Theme> {
  return [dclType.bodyParagraph, extra] as SxProps<Theme>;
}
