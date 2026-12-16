import type { ProjectHeaderTheme } from "@/components/Header/HeaderState";
import { HEADER_LOGO_DEFAULT_COLORS } from "@/components/Header/HeaderLogo";

/**
 * Standard top nav over the abyss hero.
 * Absolute and transparent so the water column shows through; white type so the links stay readable.
 */
export const FUTURE_MARINE_SCIENCE_HEADER_THEME: ProjectHeaderTheme = {
  position: "absolute",
  isDark: true,
  logoPrimaryColor: "#FFFFFF",
  logoAccentColor: HEADER_LOGO_DEFAULT_COLORS.accent,
  backgroundColor: "transparent",
};
