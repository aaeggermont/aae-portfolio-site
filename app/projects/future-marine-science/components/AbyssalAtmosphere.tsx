"use client";

import Box from "@mui/material/Box";
import { keyframes } from "@mui/system";

import AbyssalParticles from "@/app/projects/future-marine-science/components/AbyssalParticles";
import { petuniaColor } from "@/app/projects/future-marine-science/theme";

const breathe = keyframes`
  0%, 100% { opacity: 0.6; }
  50% { opacity: 1; }
`;

const driftA = keyframes`
  0%, 100% { transform: translate3d(0, 0, 0) scale(1); }
  50% { transform: translate3d(3%, -2%, 0) scale(1.08); }
`;

const driftB = keyframes`
  0%, 100% { transform: translate3d(0, 0, 0) scale(1.06); }
  50% { transform: translate3d(-2.5%, 2%, 0) scale(1); }
`;

const driftC = keyframes`
  0%, 100% { transform: translate3d(0, 0, 0) scale(1.02); }
  50% { transform: translate3d(1.5%, 2.5%, 0) scale(1.1); }
`;

const MURK =
  "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='700' height='700'%3E%3Cfilter id='m'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.009' numOctaves='4' stitchTiles='stitch'/%3E%3CfeColorMatrix type='saturate' values='0'/%3E%3C/filter%3E%3Crect width='700' height='700' filter='url(%23m)'/%3E%3C/svg%3E\")";

const GRAIN =
  "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='180' height='180'%3E%3Cfilter id='g'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='180' height='180' filter='url(%23g)'/%3E%3C/svg%3E\")";

/**
 * Fixed water column behind the case study. Decorative only.
 * Drift timings are intentionally very slow.
 */
export default function AbyssalAtmosphere() {
  return (
    <Box
      aria-hidden
      sx={{
        pointerEvents: "none",
        position: "fixed",
        inset: 0,
        zIndex: 0,
        overflow: "hidden",
        "@media (prefers-reduced-motion: reduce)": {
          "& [data-abyss-motion]": {
            animation: "none",
          },
        },
      }}
    >
      <Box
        sx={{
          position: "absolute",
          inset: 0,
          background: `linear-gradient(180deg, ${petuniaColor("abyss")} 0%, ${petuniaColor("deep", 0.9)} 46%, ${petuniaColor("abyss")} 100%)`,
        }}
      />
      <Box
        data-abyss-motion=""
        sx={{
          position: "absolute",
          top: "-26%",
          left: "50%",
          height: "82vh",
          width: "130vw",
          transform: "translateX(-50%)",
          borderRadius: "50%",
          filter: "blur(140px)",
          animation: `${breathe} 42s ease-in-out infinite`,
          background: `radial-gradient(ellipse at 50% 50%, ${petuniaColor("slate", 0.34)}, ${petuniaColor("deep", 0.3)} 44%, transparent 74%)`,
        }}
      />
      <Box
        data-abyss-motion=""
        sx={{
          position: "absolute",
          left: "-22%",
          top: "18%",
          height: "70vh",
          width: "78vw",
          borderRadius: "50%",
          opacity: 0.7,
          filter: "blur(170px)",
          animation: `${driftA} 96s ease-in-out infinite`,
          background: `radial-gradient(ellipse at 50% 50%, ${petuniaColor("deep", 0.9)}, transparent 70%)`,
        }}
      />
      <Box
        data-abyss-motion=""
        sx={{
          position: "absolute",
          right: "-26%",
          bottom: "-14%",
          height: "78vh",
          width: "72vw",
          borderRadius: "50%",
          opacity: 0.6,
          filter: "blur(180px)",
          animation: `${driftB} 128s ease-in-out infinite`,
          background: `radial-gradient(ellipse at 50% 50%, ${petuniaColor("cyan", 0.1)}, ${petuniaColor("slate", 0.16)} 48%, transparent 74%)`,
        }}
      />
      <Box
        data-abyss-motion=""
        sx={{
          position: "absolute",
          left: "30%",
          top: "52%",
          height: "60vh",
          width: "60vw",
          borderRadius: "50%",
          opacity: 0.5,
          filter: "blur(190px)",
          animation: `${driftC} 152s ease-in-out infinite`,
          background: `radial-gradient(ellipse at 50% 50%, ${petuniaColor("slate", 0.28)}, transparent 72%)`,
        }}
      />
      <Box
        data-abyss-motion=""
        sx={{
          position: "absolute",
          inset: "-8%",
          opacity: 0.16,
          mixBlendMode: "soft-light",
          backgroundImage: MURK,
          backgroundSize: "620px 620px",
          animation: `${driftC} 152s ease-in-out infinite`,
        }}
      />
      <AbyssalParticles />
      <Box
        sx={{
          position: "absolute",
          inset: 0,
          background: `radial-gradient(ellipse at 50% 44%, transparent 34%, ${petuniaColor("abyss", 0.78)} 100%)`,
        }}
      />
      <Box
        sx={{
          position: "absolute",
          inset: 0,
          opacity: 0.055,
          mixBlendMode: "overlay",
          backgroundImage: GRAIN,
        }}
      />
    </Box>
  );
}
