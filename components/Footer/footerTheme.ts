import type { CSSProperties } from "react";
import {
  HEADER_MOBILE_NAVY,
  HEADER_SIDEBAR_TYPOGRAPHY,
} from "@/components/Header/headerTheme";
import { HEADER_LOGO_DEFAULT_COLORS } from "@/components/Header/HeaderLogo";

/** Footer text + border — aligned with header brand navy (`HEADER_MOBILE_NAVY`). */
export const FOOTER_COLORS = {
  text: HEADER_MOBILE_NAVY,
  textDark: "#ffffff",
  background: "#ffffff",
  borderLight: "rgb(7, 76, 95, 0.15)",
  borderDark: "rgba(255, 255, 255, 0.15)",
  activeUnderline: "#feb000",
} as const;

export const FOOTER_LOGO = {
  primaryLight: HEADER_MOBILE_NAVY,
  accent: HEADER_LOGO_DEFAULT_COLORS.accent,
  primaryDark: "#ffffff",
} as const;

/**
 * Footer typography — single place to edit type tokens.
 * Applied as CSS variables on `.footer-container` (consumed in `footer.module.scss`).
 *
 * | Role | Size | Weight |
 * |------|------|--------|
 * | Nav links (Home, About Me, …) | 14px, styled in footer.module.scss | 400 |
 * | “Navigation” title | 12px uppercase, styled in footer.module.scss | 700 |
 * | Name + copyright | 16px Sora / 14px Inter, styled in footer.module.scss | 600 / 400 |
 *
 * Name, copyright, and navigation type are set in `footer.module.scss`.
 */
export const FOOTER_TYPOGRAPHY = {
  fontFamily: "var(--font-poppins), sans-serif",
  lineHeight: "1.3",

  /** Title + copyright — breakpoint sizes (nav links use `navLink` instead). */
  responsiveType: {
    fontSizeMobile: HEADER_SIDEBAR_TYPOGRAPHY.navFontSize,
    fontSizeTablet: "15px",
    desktopFluidMin: "16px",
    desktopFluidMax: "18px",
  },

  title: {
    fontWeight: 600,
    /** Mobile “Navigation” label — overrides `responsiveType.fontSizeMobile`. */
    fontSizeMobile: HEADER_SIDEBAR_TYPOGRAPHY.nameFontSize,
  },

  navLink: {
    fontSize: "16px",
    fontWeight: 400,
    activeFontWeight: 700,
  },

  copyright: {
    fontWeight: 500,
  },
} as const;

/**
 * Mobile stacked footer spacing — Navigation → Logo → Copyright.
 * Applied via CSS variables on `.footer-container` (mobile breakpoints only).
 */
export const FOOTER_MOBILE_LAYOUT = {
  wrapperPaddingTop: "3rem",
  containerPaddingTop: "2rem",
  blockGap: "2rem",
  navStackGap: "0.75rem",
  copyrightLineGap: "0.35rem",
  containerPaddingBottom: "2.5rem",
} as const;

/** CSS custom properties for footer type — keep in sync with FOOTER_TYPOGRAPHY. */
export const footerTypographyStyle = {
  "--footer-font-family": FOOTER_TYPOGRAPHY.fontFamily,
  "--footer-text-line-height": FOOTER_TYPOGRAPHY.lineHeight,

  "--footer-type-size-mobile": FOOTER_TYPOGRAPHY.responsiveType.fontSizeMobile,
  "--footer-type-size-tablet": FOOTER_TYPOGRAPHY.responsiveType.fontSizeTablet,
  "--footer-desktop-fluid-min": FOOTER_TYPOGRAPHY.responsiveType.desktopFluidMin,
  "--footer-desktop-fluid-max": FOOTER_TYPOGRAPHY.responsiveType.desktopFluidMax,

  "--footer-title-font-weight": String(FOOTER_TYPOGRAPHY.title.fontWeight),
  "--footer-title-font-size-mobile": FOOTER_TYPOGRAPHY.title.fontSizeMobile,

  "--footer-nav-link-font-size": FOOTER_TYPOGRAPHY.navLink.fontSize,
  "--footer-nav-link-font-weight": String(FOOTER_TYPOGRAPHY.navLink.fontWeight),
  "--footer-nav-active-font-weight": String(
    FOOTER_TYPOGRAPHY.navLink.activeFontWeight,
  ),

  "--footer-copyright-font-weight": String(FOOTER_TYPOGRAPHY.copyright.fontWeight),
} as CSSProperties;

/** CSS custom properties for mobile footer spacing — keep in sync with FOOTER_MOBILE_LAYOUT. */
export const footerMobileLayoutStyle = {
  "--footer-mobile-wrapper-padding-top": FOOTER_MOBILE_LAYOUT.wrapperPaddingTop,
  "--footer-mobile-container-padding-top":
    FOOTER_MOBILE_LAYOUT.containerPaddingTop,
  "--footer-mobile-block-gap": FOOTER_MOBILE_LAYOUT.blockGap,
  "--footer-mobile-nav-stack-gap": FOOTER_MOBILE_LAYOUT.navStackGap,
  "--footer-mobile-copyright-line-gap": FOOTER_MOBILE_LAYOUT.copyrightLineGap,
  "--footer-mobile-container-padding-bottom":
    FOOTER_MOBILE_LAYOUT.containerPaddingBottom,
} as CSSProperties;

export type FooterThemeOptions = {
  isDark?: boolean;
  fontColor?: string;
  /** CSS `background` (solid or gradient); wins over `backgroundColor`. */
  background?: string;
  backgroundColor?: string;
  kickerColor?: string;
  linkColor?: string;
  linkHoverColor?: string;
  activeColor?: string;
  nameColor?: string;
  metaColor?: string;
  activeUnderlineColor?: string;
};

/**
 * Light footer keeps the navy and gray. A dark footer lifts the same roles
 * with translucent white so the type takes on the background instead of
 * sitting on it as a flat gray.
 */
const FOOTER_LABEL_LIGHT = {
  kicker: "hsl(203 85% 20%)",
  link: "hsl(0 0% 45.1%)",
  linkHover: "hsl(200 91% 33%)",
  active: "hsl(203 85% 20%)",
  name: "hsl(203 85% 20%)",
  meta: "hsl(0 0% 45.1%)",
} as const;

const FOOTER_LABEL_DARK = {
  kicker: "hsl(0 0% 100% / 0.72)",
  link: "hsl(0 0% 100% / 0.62)",
  linkHover: "hsl(0 0% 100% / 0.92)",
  active: "hsl(0 0% 100% / 0.92)",
  name: "hsl(0 0% 100% / 0.86)",
  meta: "hsl(0 0% 100% / 0.52)",
} as const;

function footerLabelColors(options: FooterThemeOptions) {
  const palette = options.isDark ? FOOTER_LABEL_DARK : FOOTER_LABEL_LIGHT;
  return {
    kicker: options.kickerColor ?? palette.kicker,
    link: options.linkColor ?? palette.link,
    linkHover: options.linkHoverColor ?? palette.linkHover,
    active: options.activeColor ?? palette.active,
    name: options.nameColor ?? palette.name,
    meta: options.metaColor ?? palette.meta,
  };
}

export function resolveFooterTextColor(options: FooterThemeOptions = {}): string {
  if (options.isDark) {
    return FOOTER_COLORS.textDark;
  }
  return options.fontColor ?? FOOTER_COLORS.text;
}

export function resolveFooterBorderColor(options: FooterThemeOptions = {}): string {
  return options.isDark ? FOOTER_COLORS.borderDark : FOOTER_COLORS.borderLight;
}

export function resolveFooterBackground(
  options: FooterThemeOptions = {},
): string {
  return (
    options.background ??
    options.backgroundColor ??
    FOOTER_COLORS.background
  );
}

export function resolveFooterLogoColors(options: {
  isDark?: boolean;
  logoFontColor?: string;
  logoAccentColor?: string;
} = {}) {
  return {
    primary:
      options.logoFontColor ??
      (options.isDark ? FOOTER_LOGO.primaryDark : FOOTER_LOGO.primaryLight),
    accent: options.logoAccentColor ?? FOOTER_LOGO.accent,
  };
}

/** CSS custom properties for `.footer-container` — merge typography + layout + runtime colors. */
export function getFooterThemeStyle(
  options: FooterThemeOptions = {},
): CSSProperties {
  const labels = footerLabelColors(options);

  return {
    ...footerTypographyStyle,
    ...footerMobileLayoutStyle,
    "--footer-text-color": resolveFooterTextColor(options),
    "--footer-border-color": resolveFooterBorderColor(options),
    "--footer-background": resolveFooterBackground(options),
    "--footer-kicker-color": labels.kicker,
    "--footer-link-color": labels.link,
    "--footer-link-hover-color": labels.linkHover,
    "--footer-active-color": labels.active,
    "--footer-name-color": labels.name,
    "--footer-meta-color": labels.meta,
    "--footer-active-underline-color":
      options.activeUnderlineColor ?? FOOTER_COLORS.activeUnderline,
  } as CSSProperties;
}
