import type { ProjectFooterTheme } from "@/components/Footer/FooterState";

import { petuniaColor } from "./theme";

/** Footer continues the abyss so the hero does not end on the light site canvas. */
export const FUTURE_MARINE_SCIENCE_FOOTER_THEME: ProjectFooterTheme = {
  isDark: true,
  backgroundColor: petuniaColor("abyss"),
  logoFontColor: petuniaColor("pearl"),
  /** Same water tones as the page, stepped up from the abyss rather than painted white. */
  kickerColor: petuniaColor("cyan", 0.78),
  linkColor: petuniaColor("mist", 0.82),
  linkHoverColor: petuniaColor("pearl"),
  activeColor: petuniaColor("pearl"),
  nameColor: petuniaColor("pearl", 0.9),
  metaColor: petuniaColor("mist", 0.62),
  activeUnderlineColor: petuniaColor("cyan", 0.85),
};
