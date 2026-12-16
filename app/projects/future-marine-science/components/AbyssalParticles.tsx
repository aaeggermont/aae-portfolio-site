"use client";

import Box from "@mui/material/Box";
import { keyframes } from "@mui/system";

import { petuniaColor } from "@/app/projects/future-marine-science/theme";

const suspendA = keyframes`
  0%, 100% { transform: translate3d(0, 0, 0); }
  50% { transform: translate3d(10px, -14px, 0); }
`;

const suspendB = keyframes`
  0%, 100% { transform: translate3d(0, 0, 0); }
  50% { transform: translate3d(-14px, 10px, 0); }
`;

type Particle = {
  id: number;
  x: number;
  y: number;
  size: number;
  opacity: number;
  cyan: boolean;
};

const seeded = (seed: number) => {
  let state = seed;
  return () => {
    state = (state * 1664525 + 1013904223) % 4294967296;
    return state / 4294967296;
  };
};

function buildField(count: number, seed: number, minSize: number, maxSize: number): Particle[] {
  const random = seeded(seed);
  return Array.from({ length: count }, (_, index) => ({
    id: index,
    x: Number((random() * 100).toFixed(2)),
    y: Number((random() * 100).toFixed(2)),
    size: Number((minSize + random() * (maxSize - minSize)).toFixed(2)),
    opacity: Number((0.06 + random() * 0.2).toFixed(3)),
    cyan: random() > 0.8,
  }));
}

const FAR_FIELD = buildField(72, 20261212, 0.9, 1.6);
const NEAR_FIELD = buildField(26, 8419, 1.6, 2.4);

function Field({
  particles,
  animation,
}: {
  particles: Particle[];
  animation: string;
}) {
  return (
    <Box
      data-abyss-motion=""
      sx={{
        position: "absolute",
        inset: "-6% -4%",
        animation,
      }}
    >
      {particles.map((particle) => (
        <Box
          key={particle.id}
          component="span"
          sx={{
            position: "absolute",
            left: `${particle.x}%`,
            top: `${particle.y}%`,
            width: `${particle.size}px`,
            height: `${particle.size}px`,
            borderRadius: "50%",
            opacity: particle.opacity,
            bgcolor: particle.cyan ? petuniaColor("cyan") : petuniaColor("pearl"),
          }}
        />
      ))}
    </Box>
  );
}

export default function AbyssalParticles() {
  return (
    <>
      <Field particles={FAR_FIELD} animation={`${suspendA} 88s ease-in-out infinite`} />
      <Field particles={NEAR_FIELD} animation={`${suspendB} 118s ease-in-out infinite`} />
    </>
  );
}
