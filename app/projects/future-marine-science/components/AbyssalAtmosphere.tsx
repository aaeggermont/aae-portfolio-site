"use client";

import Box from "@mui/material/Box";
import { keyframes } from "@mui/system";

import { petuniaColor } from "@/app/projects/future-marine-science/theme";
import { useResponsive } from "@/lib/responsive/ResponsiveQueryProvider";

type Speck = {
  x: number;
  y: number;
  radius: number;
  alpha: number;
  cyan: boolean;
};

const seeded = (seed: number) => {
  let state = seed;
  return () => {
    state = (state * 1664525 + 1013904223) % 4294967296;
    return state / 4294967296;
  };
};

function buildSpecks(count: number, seed: number, tile: number, minRadius: number, maxRadius: number): Speck[] {
  const random = seeded(seed);
  return Array.from({ length: count }, () => ({
    x: Math.round(random() * tile),
    y: Math.round(random() * tile),
    radius: Number((minRadius + random() * (maxRadius - minRadius)).toFixed(2)),
    alpha: Number((0.18 + random() * 0.42).toFixed(2)),
    cyan: random() > 0.7,
  }));
}

/** Tiles of different sizes so the repeat is hard to spot. */
function snowLayer(specks: Speck[]) {
  return specks
    .map(({ x, y, radius, alpha, cyan }) => {
      const color = cyan ? petuniaColor("cyan", alpha) : petuniaColor("pearl", alpha);
      return `radial-gradient(circle at ${x}px ${y}px, ${color} 0, ${color} ${radius}px, transparent ${radius + 0.8}px)`;
    })
    .join(", ");
}

const FINE_TILE = 613;
const MID_TILE = 433;
const NEAR_TILE = 701;
const FINE_SNOW = snowLayer(buildSpecks(46, 20261212, FINE_TILE, 0.45, 0.9));
const MID_SNOW = snowLayer(buildSpecks(14, 8419, MID_TILE, 0.9, 1.5));
const NEAR_SNOW = snowLayer(buildSpecks(9, 5521, NEAR_TILE, 1.3, 2.1));

/** Large out-of-focus specks, placed across the whole screen. */
const BOKEH = [
  { x: 18, y: 22, size: 34, alpha: 0.07 },
  { x: 74, y: 14, size: 22, alpha: 0.06 },
  { x: 36, y: 58, size: 46, alpha: 0.05 },
  { x: 86, y: 48, size: 18, alpha: 0.08 },
  { x: 12, y: 78, size: 26, alpha: 0.06 },
  { x: 62, y: 86, size: 38, alpha: 0.05 },
]
  .map(
    ({ x, y, size, alpha }) =>
      `radial-gradient(circle ${size}px at ${x}% ${y}%, hsl(190 60% 55% / ${alpha}) 0, hsl(190 60% 55% / ${alpha * 0.6}) 62%, transparent 100%)`,
  )
  .join(", ");

/** Sunlit water from the references: blue at the core, teal at the edge of the cone. */
const shaft = (alpha: number) => `hsl(197 62% 40% / ${alpha})`;
const shaftEdge = (alpha: number) => `hsl(186 55% 30% / ${alpha})`;

/** Room on each side so the sway never shows an edge. */
const SWAY_MARGIN = 24;

const sink = (tile: number) => keyframes`
  from { transform: translate3d(0, 0, 0); }
  to { transform: translate3d(0, ${tile}px, 0); }
`;

const sway = (distance: number) => keyframes`
  0%, 100% { transform: translate3d(0, 0, 0); }
  25% { transform: translate3d(${-distance}px, 0, 0); }
  75% { transform: translate3d(${distance}px, 0, 0); }
`;

const bokehDrift = keyframes`
  0%, 100% { transform: translate3d(0, 0, 0); opacity: 1; }
  50% { transform: translate3d(-16px, -26px, 0); opacity: 0.7; }
`;

const shimmer = keyframes`
  0%, 100% { opacity: 1; }
  50% { opacity: 0.8; }
`;

const fadeIn = keyframes`
  from { opacity: 0; }
`;

const REDUCED_MOTION = "@media (prefers-reduced-motion: reduce)";

const layerSx = {
  position: "absolute",
  inset: 0,
} as const;

type SnowProps = {
  image: string;
  tile: number;
  offset?: [number, number];
  opacity: number;
  /** Seconds to sink one tile. */
  sinkSeconds: number;
  swaySeconds: number;
  swayDistance: number;
  animated: boolean;
  fadeInSeconds?: number;
};

function Snow({
  image,
  tile,
  offset = [0, 0],
  opacity,
  sinkSeconds,
  swaySeconds,
  swayDistance,
  animated,
  fadeInSeconds,
}: SnowProps) {
  const [offsetX, offsetY] = offset;

  if (!animated) {
    return (
      <Box
        sx={{
          ...layerSx,
          opacity,
          backgroundImage: image,
          backgroundSize: `${tile}px ${tile}px`,
          backgroundPosition: `${offsetX}px ${offsetY}px`,
        }}
      />
    );
  }

  return (
    <Box
      sx={{
        position: "absolute",
        top: 0,
        bottom: 0,
        left: -SWAY_MARGIN,
        right: -SWAY_MARGIN,
        willChange: "transform",
        animation: `${sway(swayDistance)} ${swaySeconds}s ease-in-out infinite`,
        [REDUCED_MOTION]: { animation: "none" },
      }}
    >
      <Box
        sx={{
          position: "absolute",
          left: 0,
          right: 0,
          top: -tile,
          bottom: 0,
          opacity,
          backgroundImage: image,
          backgroundSize: `${tile}px ${tile}px`,
          backgroundPosition: `${offsetX + SWAY_MARGIN}px ${offsetY}px`,
          willChange: "transform",
          animation: [
            `${sink(tile)} ${sinkSeconds}s linear infinite`,
            fadeInSeconds ? `${fadeIn} ${fadeInSeconds}s ease-out` : null,
          ]
            .filter(Boolean)
            .join(", "),
          [REDUCED_MOTION]: { animation: "none" },
        }}
      />
    </Box>
  );
}

/**
 * Fixed water column behind the case study. Decorative only.
 * Gradients only, no filters or blend modes. Phones and tablets get a still
 * picture; desktop adds slow drift by moving pre-painted layers.
 */
export default function AbyssalAtmosphere() {
  const { isDesktopOrLaptop } = useResponsive();
  const animated = isDesktopOrLaptop;

  return (
    <Box
      aria-hidden
      sx={{
        pointerEvents: "none",
        position: "fixed",
        inset: 0,
        zIndex: 0,
        overflow: "hidden",
        bgcolor: petuniaColor("void"),
      }}
    >
      <Box
        sx={{
          ...layerSx,
          background: `linear-gradient(180deg, ${petuniaColor("abyss")} 0%, ${petuniaColor("abyss", 0.9)} 40%, ${petuniaColor("void")} 100%)`,
        }}
      />
      <Box
        sx={{
          ...layerSx,
          background: [
            `radial-gradient(ellipse 34% 10% at 50% 0%, ${petuniaColor("cyan", 0.16)} 0%, transparent 100%)`,
            `radial-gradient(ellipse 48% 52% at 50% 4%, ${shaft(0.42)} 0%, ${shaft(0.16)} 48%, transparent 100%)`,
            `radial-gradient(ellipse 85% 78% at 50% 10%, ${shaftEdge(0.3)} 0%, ${petuniaColor("deep", 0.3)} 50%, transparent 100%)`,
          ].join(", "),
          ...(animated
            ? {
                willChange: "opacity",
                animation: `${shimmer} 16s ease-in-out infinite`,
                [REDUCED_MOTION]: { animation: "none" },
              }
            : null),
        }}
      />
      <Snow
        image={FINE_SNOW}
        tile={FINE_TILE}
        opacity={0.8}
        sinkSeconds={200}
        swaySeconds={26}
        swayDistance={6}
        animated={animated}
      />
      <Snow
        image={MID_SNOW}
        tile={MID_TILE}
        offset={[137, 61]}
        opacity={0.7}
        sinkSeconds={90}
        swaySeconds={18}
        swayDistance={10}
        animated={animated}
      />
      {animated ? (
        <Snow
          image={NEAR_SNOW}
          tile={NEAR_TILE}
          offset={[59, 211]}
          opacity={0.55}
          sinkSeconds={64}
          swaySeconds={12}
          swayDistance={14}
          animated
          fadeInSeconds={2.4}
        />
      ) : null}
      <Box
        sx={{
          ...layerSx,
          backgroundImage: BOKEH,
          ...(animated
            ? {
                willChange: "transform, opacity",
                animation: `${bokehDrift} 48s ease-in-out infinite`,
                [REDUCED_MOTION]: { animation: "none" },
              }
            : null),
        }}
      />
      <Box
        sx={{
          ...layerSx,
          background: `radial-gradient(ellipse 110% 85% at 50% 30%, transparent 40%, ${petuniaColor("void", 0.88)} 100%)`,
        }}
      />
    </Box>
  );
}
