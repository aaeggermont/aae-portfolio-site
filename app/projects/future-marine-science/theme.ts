const PETUNIA_CHANNELS = {
  abyss: "204 67% 10%",
  void: "205 70% 4%",
  deep: "198 57% 16%",
  slate: "195 27% 35%",
  cyan: "175 50% 69%",
  pearl: "170 23% 90%",
  mist: "180 24% 76%",
} as const;

export type PetuniaColorName = keyof typeof PETUNIA_CHANNELS;

export function petuniaColor(name: PetuniaColorName, alpha?: number) {
  const channels = PETUNIA_CHANNELS[name];
  if (alpha == null) return `hsl(${channels})`;
  return `hsl(${channels} / ${alpha})`;
}

export const PETUNIA_HEADING_FONT =
  'var(--font-sora), "Sora", ui-sans-serif, system-ui, sans-serif';

export const PETUNIA_BODY_FONT =
  'var(--font-inter), "Inter", ui-sans-serif, system-ui, sans-serif';

export const PETUNIA_LITERARY_FONT =
  'var(--font-cormorant-garamond), "Cormorant Garamond", Georgia, serif';

/** Shared editorial column. Later sections align to this measure. */
export const PETUNIA_EDITORIAL_COLUMN = 760;

/** Shared ease for the hero fade and title blur-in. */
export const PETUNIA_EASE = "cubic-bezier(0.16, 1, 0.3, 1)";
