import Box from "@mui/material/Box";

import type { FutureMarineScienceHeroStill } from "@/scripts/project-11.data";
import { buildPublicStorageUrl } from "@/lib/firebase/publicStorageUrl";

type HeroStillProps = {
  still: FutureMarineScienceHeroStill;
};

export default function HeroStill({ still }: HeroStillProps) {
  return (
    <Box
      component="img"
      src={buildPublicStorageUrl(still.objectPath)}
      alt={still.alt}
      draggable={false}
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
    />
  );
}
