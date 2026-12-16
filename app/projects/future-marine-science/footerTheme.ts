import type { ProjectFooterTheme } from "@/components/Footer/FooterState";

import { petuniaColor } from "./theme";

/** Footer continues the abyss so the hero does not end on the light site canvas. */
export const FUTURE_MARINE_SCIENCE_FOOTER_THEME: ProjectFooterTheme = {
  isDark: true,
  backgroundColor: petuniaColor("abyss"),
  logoFontColor: petuniaColor("pearl"),
};
