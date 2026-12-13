/** Palette for the spiral-notebook research finding cards. */
export const RESEARCH_NOTE_COLORS = {
  navy: "#1F3C51",
  navyRgb: "31, 60, 81",
  deepsea: "#083D5E",
  ink: "#405468",
  sea: "#086EA1",
  amberRgb: "245, 159, 10",
  paper: "#FFFFFF",
  cream: "#FAF8F5",
  mist: "#EDF4F7",
  mistDeep: "#DEE8ED",
  mistDeepRgb: "222, 232, 237",
  waterClear: "#F8FCFE",
  waterPale: "#EEF7FC",
  waterPaleRgb: "238, 247, 252",
  waterSoft: "#D6EBF5",
} as const;

/** Class hooks so the card root can drive hover/focus state on its layers. */
export const RESEARCH_NOTE_CLASSES = {
  page: "dcl-research-note-page",
  paper: "dcl-research-note-paper",
  cta: "dcl-research-note-cta",
} as const;

export const RESEARCH_NOTE_CURL = {
  rest: "22px",
  active: "40px",
} as const;
