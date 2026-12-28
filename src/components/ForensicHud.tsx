import React from "react";
import {
  AbsoluteFill,
  Easing,
  interpolate,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { FONT_DISPLAY, FONT_MONO, FONT_SANS, PALETTE } from "../styles/fonts";

export const VignetteOverlay: React.FC<{ strength?: number }> = ({
  strength = 0.72,
}) => {
  return (
    <AbsoluteFill
      style={{
        pointerEvents: "none",
        background: `radial-gradient(ellipse at 50% 48%, rgba(7, 11, 15, 0) 42%, rgba(4, 7, 10, ${strength}) 100%)`,
      }}
    />
  );
};

export const BlueprintGridBackdrop: React.FC<{
  accent?: string;
  opacity?: number;
}> = ({ accent = PALETTE.emerald, opacity = 0.14 }) => {
  return (
    <AbsoluteFill
      style={{
        backgroundColor: PALETTE.bgDeep,
        backgroundImage: `
          radial-gradient(circle at 50% 40%, ${accent}22 0%, rgba(7, 11, 15, 0) 68%),
          linear-gradient(to right, rgba(148, 163, 184, ${opacity}) 1px, transparent 1px),
          linear-gradient(to bottom, rgba(148, 163, 184, ${opacity}) 1px, transparent 1px)
        `,
        backgroundSize: "100% 100%, 80px 80px, 80px 80px",
      }}
    />
  );
};

const EMBER_SEEDS = [
  { x: 140, y: 980, speed: 1.4, size: 5, hue: "gold" },
  { x: 310, y: 1040, speed: 1.9, size: 4, hue: "emerald" },
  { x: 520, y: 920, speed: 1.2, size: 6, hue: "gold" },
  { x: 740, y: 1060, speed: 2.1, size: 4, hue: "crimson" },
  { x: 960, y: 990, speed: 1.5, size: 5, hue: "emerald" },
  { x: 1180, y: 1050, speed: 1.8, size: 6, hue: "gold" },
  { x: 1410, y: 960, speed: 1.3, size: 4, hue: "emerald" },
  { x: 1620, y: 1030, speed: 2.0, size: 5, hue: "crimson" },
  { x: 1790, y: 970, speed: 1.6, size: 4, hue: "gold" },
  { x: 420, y: 840, speed: 1.1, size: 3, hue: "emerald" },
  { x: 1320, y: 870, speed: 1.7, size: 3, hue: "gold" },
] as const;

export const RisingEmbers: React.FC<{ colorMode?: "emerald" | "amber" | "mixed" }> = ({
  colorMode = "mixed",
}) => {
  const frame = useCurrentFrame();

  return (
    <AbsoluteFill style={{ pointerEvents: "none", overflow: "hidden" }}>
      {EMBER_SEEDS.map((e, i) => {
        const yPos = ((e.y - frame * e.speed * 1.8) % 1160 + 1160) % 1160 - 40;
        const xDrift = e.x + ((i % 2 === 0 ? 1 : -1) * frame * 0.35);
        const color =
          colorMode === "emerald"
            ? PALETTE.emeraldBright
            : colorMode === "amber"
              ? PALETTE.amber
              : e.hue === "emerald"
                ? PALETTE.emeraldBright
                : e.hue === "crimson"
                  ? PALETTE.crimsonBright
                  : PALETTE.gold;

        return (
          <div
            key={i}
            style={{
              position: "absolute",
              left: xDrift,
              top: yPos,
              width: e.size,
              height: e.size,
              borderRadius: "50%",
              backgroundColor: color,
              opacity: 0.72,
              boxShadow: `0 0 ${e.size * 3}px ${color}`,
            }}
          />
        );
      })}
    </AbsoluteFill>
  );
};

export const TopDossierBadge: React.FC<{
  code: string;
  label: string;
  accent?: string;
}> = ({ code, label, accent = PALETTE.emeraldBright }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  return (
    <div
      style={{
        position: "absolute",
        top: 56,
        left: 72,
        display: "flex",
        alignItems: "center",
        gap: 14,
        padding: "12px 22px",
        backgroundColor: "rgba(7, 11, 16, 0.88)",
        border: `2px solid ${accent}`,
        boxShadow: "0 10px 28px rgba(0, 0, 0, 0.55)",
        opacity: interpolate(frame, [0, 0.35 * fps], [0, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        }),
        translate: `${interpolate(frame, [0, 0.35 * fps], [-24, 0], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
          easing: Easing.bezier(0.16, 1, 0.3, 1),
        })}px 0px`,
      }}
    >
      <div
        style={{
          width: 10,
          height: 10,
          borderRadius: "50%",
          backgroundColor: accent,
          boxShadow: `0 0 12px ${accent}`,
        }}
      />
      <span
        style={{
          fontFamily: FONT_MONO,
          fontSize: 20,
          fontWeight: 700,
          letterSpacing: "0.14em",
          color: accent,
          textTransform: "uppercase",
          whiteSpace: "nowrap",
        }}
      >
        {code}
      </span>
      <span
        style={{
          fontFamily: FONT_SANS,
          fontSize: 20,
          fontWeight: 600,
          color: PALETTE.textPrimary,
          letterSpacing: "0.04em",
          whiteSpace: "nowrap",
        }}
      >
        {label}
      </span>
    </div>
  );
};

export const KineticStamp: React.FC<{
  text: string;
  color?: string;
  delayFrames?: number;
  rotateDeg?: number;
  style?: React.CSSProperties;
}> = ({
  text,
  color = PALETTE.crimsonBright,
  delayFrames = 0,
  rotateDeg = -4,
  style,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const local = Math.max(0, frame - delayFrames);

  return (
    <div
      style={{
        display: "inline-block",
        padding: "12px 28px",
        border: `4px solid ${color}`,
        backgroundColor: "rgba(9, 13, 18, 0.92)",
        boxShadow: `0 12px 32px rgba(0, 0, 0, 0.7), 0 0 24px ${color}44`,
        fontFamily: FONT_DISPLAY,
        fontSize: 48,
        fontWeight: 700,
        letterSpacing: "0.1em",
        color,
        textTransform: "uppercase",
        whiteSpace: "nowrap",
        opacity: interpolate(local, [0, 0.15 * fps], [0, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        }),
        scale: interpolate(local, [0, 0.28 * fps], [1.45, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
          easing: Easing.spring({ damping: 14, stiffness: 220 }),
          output: "perceptual-scale",
        }),
        rotate: `${rotateDeg}deg`,
        ...style,
      }}
    >
      {text}
    </div>
  );
};
