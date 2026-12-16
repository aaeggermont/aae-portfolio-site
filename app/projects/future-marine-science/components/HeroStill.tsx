import Box from "@mui/material/Box";

import { buildPublicStorageUrl } from "@/lib/firebase/publicStorageUrl";

const HERO_STILL_PATH = "projects/project_11/WhereIsPeduniaHeroPreviewImage.png";

const HERO_STILL_ALT =
  "A marine scientist at work in a futuristic laboratory, beside a volumetric holographic projection of a shark named Petunia.";

export default function HeroStill() {
  return (
    <Box
      component="img"
      src={buildPublicStorageUrl(HERO_STILL_PATH)}
      alt={HERO_STILL_ALT}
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
