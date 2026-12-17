import Box from "@mui/material/Box";

import type { FutureMarineScienceHeroStill } from "@/scripts/project-11.data";
import { buildPublicStorageUrl } from "@/lib/firebase/publicStorageUrl";

type HeroStillProps = {
  still: FutureMarineScienceHeroStill;
};

export default function HeroStill({ still }: HeroStillProps) {
  const desktopSrc = buildPublicStorageUrl(still.objectPath);
  const mobileSrc = still.mobileObjectPath
    ? buildPublicStorageUrl(still.mobileObjectPath)
    : null;

  return (
    <Box
      component="picture"
      sx={{
        position: "absolute",
        inset: 0,
        width: "100%",
        height: "100%",
        maxWidth: "none",
        maxHeight: "none",
        objectFit: "cover",
        border: 0,
        borderRadius: 0,
        boxShadow: "none",
        filter: "none",
        opacity: 1,
        display: "block",
      }}
    >
      {mobileSrc ? (
        <source media="(max-width: 767px)" srcSet={mobileSrc} />
      ) : null}
      <Box
        component="img"
        src={desktopSrc}
        alt={still.alt}
        draggable={false}
        fetchPriority="high"
        decoding="async"
        sx={{
          width: "100%",
          height: "100%",
          maxWidth: "none",
          maxHeight: "none",
          objectFit: "cover",
          border: 0,
          borderRadius: 0,
          boxShadow: "none",
          filter: "none",
          opacity: 1,
          display: "block",
        }}
      />
    </Box>
  );
}
