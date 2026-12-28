import React from "react";
import {
  AbsoluteFill,
  Easing,
  Img,
  interpolate,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { FONT_DISPLAY, FONT_MONO, FONT_SANS, PALETTE } from "../styles/fonts";
import {
  BlueprintGridBackdrop,
  KineticStamp,
  RisingEmbers,
  VignetteOverlay,
} from "../components/ForensicHud";

/* ============================================================================
 * BEAT 1A (f0..f105 | 0.00s..3.50s): Ashes of the Multiverse / Broken Worlds
 * ============================================================================ */
export const Beat1aThrone: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const zoom = interpolate(frame, [0, 105], [1.02, 1.08], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill style={{ backgroundColor: PALETTE.bgDeep, overflow: "hidden" }}>
      <Img
        src={staticFile("images/cold_doom_throne.jpg")}
        style={{
          width: "100%",
          height: "100%",
          objectFit: "cover",
          willChange: "transform",
          transform: `scale(${zoom}) translateZ(0)`,
        }}
      />
      <AbsoluteFill
        style={{
          background:
            "linear-gradient(90deg, rgba(6, 10, 14, 0.84) 0%, rgba(6, 10, 14, 0.35) 52%, rgba(6, 10, 14, 0.12) 100%)",
        }}
      />
      <RisingEmbers colorMode="mixed" />
      <VignetteOverlay strength={0.74} />

      <div style={{ position: "absolute", left: 84, bottom: 112, maxWidth: 820 }}>
        <div
          style={{
            fontFamily: FONT_MONO,
            fontSize: 24,
            fontWeight: 700,
            letterSpacing: "0.2em",
            color: PALETTE.emeraldBright,
            marginBottom: 14,
            opacity: interpolate(frame, [0.35 * fps, 0.9 * fps], [0, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            }),
          }}
        >
          ASHES OF THE MULTIVERSE
        </div>
        <div
          style={{
            fontFamily: FONT_DISPLAY,
            fontSize: 84,
            lineHeight: 0.98,
            fontWeight: 700,
            color: PALETTE.textPrimary,
            textShadow: "0 12px 34px rgba(0,0,0,0.85)",
            opacity: interpolate(frame, [0.6 * fps, 1.1 * fps], [0, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            }),
          }}
        >
          BROKEN WORLDS
        </div>
      </div>
    </AbsoluteFill>
  );
};

/* ============================================================================
 * BEAT 1B (f105..f196 | 3.50s..6.53s): Real Doctor Doom
 * ============================================================================ */
export const Beat1bDoom: React.FC = () => {
  const frame = useCurrentFrame();
  const zoom = interpolate(frame, [0, 91], [1.01, 1.07], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill style={{ backgroundColor: PALETTE.bgDeep, overflow: "hidden" }}>
      <Img
        src={staticFile("images/cold_doom_real.jpg")}
        style={{
          width: "100%",
          height: "100%",
          objectFit: "cover",
          objectPosition: "50% 25%",
          willChange: "transform",
          transform: `scale(${zoom}) translateZ(0)`,
        }}
      />
      <AbsoluteFill
        style={{
          background:
            "linear-gradient(180deg, rgba(6, 10, 14, 0.25) 0%, rgba(6, 10, 14, 0.08) 45%, rgba(6, 10, 14, 0.88) 100%)",
        }}
      />
      <RisingEmbers colorMode="emerald" />
      <VignetteOverlay strength={0.72} />

      <div
        style={{
          position: "absolute",
          left: 84,
          bottom: 92,
          opacity: interpolate(frame, [0, 10], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
          transform: `translate3d(0px, ${interpolate(frame, [0, 12], [20, 0], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.bezier(0.16, 1, 0.3, 1),
          })}px, 0px)`,
        }}
      >
        <div
          style={{
            fontFamily: FONT_DISPLAY,
            fontSize: 92,
            lineHeight: 0.96,
            fontWeight: 700,
            letterSpacing: "0.04em",
            color: PALETTE.textPrimary,
            textShadow: "0 12px 34px rgba(0,0,0,0.9)",
          }}
        >
          GOD EMPEROR <span style={{ color: PALETTE.emeraldBright }}>DOOM</span>
        </div>
      </div>
    </AbsoluteFill>
  );
};

/* ============================================================================
 * BEAT 2A (f196..f232 | 6.53s..7.73s): Real Thor Fallen
 * ============================================================================ */
export const Beat2aThor: React.FC = () => {
  const frame = useCurrentFrame();
  const zoom = interpolate(frame, [0, 36], [1.02, 1.08], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const dimFade = interpolate(frame, [8, 34], [0.18, 0.56], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill style={{ backgroundColor: PALETTE.bgDeep, overflow: "hidden" }}>
      <Img
        src={staticFile("images/cold_thor_real.jpg")}
        style={{
          width: "100%",
          height: "100%",
          objectFit: "cover",
          objectPosition: "50% 25%",
          willChange: "transform",
          transform: `scale(${zoom}) translateZ(0)`,
        }}
      />
      <AbsoluteFill
        style={{
          backgroundColor: `rgba(8, 12, 18, ${dimFade})`,
        }}
      />
      <AbsoluteFill
        style={{
          background:
            "linear-gradient(180deg, rgba(6,10,14,0.25) 0%, rgba(6,10,14,0.12) 50%, rgba(6,10,14,0.88) 100%)",
        }}
      />
      <VignetteOverlay strength={0.74} />

      <div
        style={{
          position: "absolute",
          left: 84,
          bottom: 92,
          opacity: interpolate(frame, [2, 10], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
          transform: `translate3d(0px, ${interpolate(frame, [2, 12], [20, 0], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.bezier(0.16, 1, 0.3, 1),
          })}px, 0px)`,
        }}
      >
        <div
          style={{
            fontFamily: FONT_MONO,
            fontSize: 22,
            color: PALETTE.crimsonBright,
            fontWeight: 700,
            letterSpacing: "0.16em",
          }}
        >
          ODINFORCE EXTINGUISHED
        </div>
        <div
          style={{
            fontFamily: FONT_DISPLAY,
            fontSize: 82,
            color: PALETTE.textPrimary,
            letterSpacing: "0.04em",
            lineHeight: 0.98,
          }}
        >
          THOR IS GONE
        </div>
      </div>
    </AbsoluteFill>
  );
};

/* ============================================================================
 * BEAT 2B (f232..f304 | 7.73s..10.13s): Real Loki & Yggdrasil World Heart
 * ============================================================================ */
export const Beat2bLoki: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const zoom = interpolate(frame, [0, 72], [1.02, 1.1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill style={{ backgroundColor: PALETTE.bgDeep, overflow: "hidden" }}>
      <Img
        src={staticFile("images/cold_loki_real.jpg")}
        style={{
          width: "100%",
          height: "100%",
          objectFit: "cover",
          objectPosition: "50% 25%",
          willChange: "transform",
          transform: `scale(${zoom}) translateZ(0)`,
        }}
      />
      <AbsoluteFill
        style={{
          background:
            "linear-gradient(90deg, rgba(6,10,14,0.82) 0%, rgba(6,10,14,0.16) 52%, rgba(6,10,14,0.34) 100%)",
        }}
      />
      <AbsoluteFill
        style={{
          background:
            "radial-gradient(circle at 50% 45%, rgba(16, 185, 129, 0.16) 0%, rgba(6, 10, 14, 0) 62%)",
        }}
      />
      <RisingEmbers colorMode="emerald" />
      <VignetteOverlay strength={0.7} />

      <div
        style={{
          position: "absolute",
          left: 84,
          bottom: 92,
          display: "flex",
          flexDirection: "column",
          alignItems: "flex-start",
          gap: 16,
        }}
      >
        <div
          style={{
            fontFamily: FONT_DISPLAY,
            fontSize: 74,
            lineHeight: 0.98,
            color: PALETTE.textPrimary,
            textShadow: "0 10px 30px rgba(0,0,0,0.88)",
            opacity: interpolate(frame, [2, 12], [0, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            }),
            transform: `translate3d(0px, ${interpolate(frame, [2, 14], [22, 0], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
              easing: Easing.bezier(0.16, 1, 0.3, 1),
            })}px, 0px)`,
          }}
        >
          LOKI&apos;S <span style={{ color: PALETTE.gold }}>WORLD HEART</span>
        </div>

        <KineticStamp
          text="RIPPED FROM THE WORLD TREE"
          color={PALETTE.emeraldBright}
          delayFrames={Math.round(0.35 * fps)}
          rotateDeg={-1.5}
        />
      </div>
    </AbsoluteFill>
  );
};

/* ============================================================================
 * BEAT 3A (f304..f370 | 10.13s..12.33s): Real Steve Rogers
 * ============================================================================ */
export const Beat3aSteve: React.FC = () => {
  const frame = useCurrentFrame();
  const zoom = interpolate(frame, [0, 66], [1.01, 1.07], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill style={{ backgroundColor: PALETTE.bgDeep, overflow: "hidden" }}>
      <Img
        src={staticFile("images/cold_steve_real.jpg")}
        style={{
          width: "100%",
          height: "100%",
          objectFit: "cover",
          objectPosition: "50% 25%",
          willChange: "transform",
          transform: `scale(${zoom}) translateZ(0)`,
        }}
      />
      <AbsoluteFill
        style={{
          background:
            "linear-gradient(180deg, rgba(6,10,14,0.25) 0%, rgba(6,10,14,0.12) 55%, rgba(6,10,14,0.82) 100%)",
        }}
      />
      <VignetteOverlay strength={0.72} />

      <div
        style={{
          position: "absolute",
          right: 92,
          bottom: 100,
          fontFamily: FONT_MONO,
          fontSize: 24,
          fontWeight: 700,
          color: PALETTE.cyan,
          padding: "10px 20px",
          backgroundColor: "rgba(7, 11, 15, 0.86)",
          border: `2px solid ${PALETTE.cyan}`,
        }}
      >
        RESPONSE VELOCITY: 0.00 m/s
      </div>
    </AbsoluteFill>
  );
};

/* ============================================================================
 * BEAT 3B (f370..f414 | 12.33s..13.80s): Mjolnir Motionless in Mud
 * ============================================================================ */
export const Beat3bMjolnir: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const zoom = interpolate(frame, [0, 44], [1.03, 1.08], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill style={{ backgroundColor: PALETTE.bgDeep, overflow: "hidden" }}>
      <Img
        src={staticFile("images/cold_mjolnir_mud.jpg")}
        style={{
          width: "100%",
          height: "100%",
          objectFit: "cover",
          willChange: "transform",
          transform: `scale(${zoom}) translateZ(0)`,
        }}
      />
      <VignetteOverlay strength={0.72} />

      <div
        style={{
          position: "absolute",
          right: 92,
          bottom: 112,
          display: "flex",
          flexDirection: "column",
          alignItems: "flex-end",
          gap: 18,
        }}
      >
        <div
          style={{
            fontFamily: FONT_MONO,
            fontSize: 24,
            fontWeight: 700,
            color: PALETTE.cyan,
            padding: "10px 20px",
            backgroundColor: "rgba(7, 11, 15, 0.86)",
            border: `2px solid ${PALETTE.cyan}`,
          }}
        >
          RESPONSE VELOCITY: 0.00 m/s
        </div>

        <KineticStamp
          text="WORTHINESS: DENIED"
          color={PALETTE.crimsonBright}
          delayFrames={Math.round(0.08 * fps)}
          rotateDeg={-3}
        />
      </div>
    </AbsoluteFill>
  );
};

/* ============================================================================
 * BEAT 4A (f414..f526 | 13.80s..17.53s): Realistic Incursion Collision
 * ============================================================================ */
export const Beat4aIncursion: React.FC = () => {
  const frame = useCurrentFrame();
  const zoom = interpolate(frame, [0, 112], [1.02, 1.09], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill style={{ backgroundColor: PALETTE.bgDeep, overflow: "hidden" }}>
      <Img
        src={staticFile("images/cold_incursion_collision.jpg")}
        style={{
          width: "100%",
          height: "100%",
          objectFit: "cover",
          willChange: "transform",
          transform: `scale(${zoom}) translateZ(0)`,
        }}
      />
      <VignetteOverlay strength={0.62} />

      <div
        style={{
          position: "absolute",
          left: 110,
          bottom: 108,
          padding: "12px 24px",
          backgroundColor: "rgba(9, 13, 18, 0.88)",
          border: `2px solid ${PALETTE.crimsonBright}`,
          opacity: interpolate(frame, [8, 22], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
        }}
      >
        <div style={{ fontFamily: FONT_MONO, fontSize: 18, color: PALETTE.amber, fontWeight: 700 }}>
          COLLISION VECTOR A
        </div>
        <div style={{ fontFamily: FONT_DISPLAY, fontSize: 48, color: PALETTE.textPrimary }}>EARTH-616</div>
      </div>

      <div
        style={{
          position: "absolute",
          right: 110,
          bottom: 108,
          padding: "12px 24px",
          backgroundColor: "rgba(9, 13, 18, 0.88)",
          border: `2px solid ${PALETTE.cyan}`,
          textAlign: "right",
          opacity: interpolate(frame, [16, 30], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
        }}
      >
        <div style={{ fontFamily: FONT_MONO, fontSize: 18, color: PALETTE.cyan, fontWeight: 700 }}>
          COLLISION VECTOR B
        </div>
        <div style={{ fontFamily: FONT_DISPLAY, fontSize: 48, color: PALETTE.textPrimary }}>EARTH-828</div>
      </div>
    </AbsoluteFill>
  );
};

/* ============================================================================
 * BEAT 4B (f526..f708 | 17.53s..23.60s): Battleworld Patchwork Planet
 * ============================================================================ */
export const Beat4bBattleworld: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const zoom = interpolate(frame, [0, 182], [1.01, 1.07], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const domains = [
    { label: "CASTLE DOOM", x: 110, y: 245, ax: 710, ay: 340, delay: 22, color: PALETTE.crimsonBright },
    { label: "HELIOS ARENA", x: 110, y: 675, ax: 735, ay: 670, delay: 54, color: PALETTE.gold },
    { label: "SAVAGE GREENLAND", x: 1470, y: 640, ax: 1150, ay: 670, delay: 86, color: PALETTE.emeraldBright },
  ];

  return (
    <AbsoluteFill style={{ backgroundColor: PALETTE.bgDeep, overflow: "hidden" }}>
      <Img
        src={staticFile("images/cold_battleworld_planet.jpg")}
        style={{
          width: "100%",
          height: "100%",
          objectFit: "cover",
          willChange: "transform",
          transform: `scale(${zoom}) translateZ(0)`,
        }}
      />
      <AbsoluteFill
        style={{
          background:
            "linear-gradient(180deg, rgba(6,10,14,0.2) 0%, rgba(6,10,14,0.05) 60%, rgba(6,10,14,0.82) 100%)",
        }}
      />
      <VignetteOverlay strength={0.62} />

      <svg viewBox="0 0 1920 1080" style={{ position: "absolute", inset: 0, width: "100%", height: "100%", pointerEvents: "none" }}>
        {domains.map((d) => {
          const lineOpacity = interpolate(frame, [d.delay, d.delay + 14], [0, 0.95], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          });
          const tagEdgeX = d.x < 960 ? d.x + 245 : d.x;
          const tagMidY = d.y + 24;
          return (
            <g key={`line-${d.label}`} opacity={lineOpacity}>
              <polyline
                points={`${tagEdgeX},${tagMidY} ${d.x < 960 ? d.ax - 45 : d.ax + 45},${d.ay} ${d.ax},${d.ay}`}
                fill="none"
                stroke={d.color}
                strokeWidth="3"
                strokeDasharray="7 5"
              />
              <circle cx={d.ax} cy={d.ay} r="8" fill={d.color} stroke="#070b0f" strokeWidth="3" />
            </g>
          );
        })}
      </svg>

      {domains.map((d) => {
        const local = Math.max(0, frame - d.delay);
        return (
          <div
            key={d.label}
            style={{
              position: "absolute",
              left: d.x,
              top: d.y,
              padding: "10px 20px",
              backgroundColor: "rgba(7, 11, 16, 0.9)",
              border: `2px solid ${d.color}`,
              fontFamily: FONT_MONO,
              fontSize: 22,
              fontWeight: 700,
              color: d.color,
              boxShadow: "0 10px 24px rgba(0,0,0,0.7)",
              opacity: interpolate(local, [0, 0.25 * fps], [0, 1], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
              }),
            }}
          >
            {d.label}
          </div>
        );
      })}

      <div
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          bottom: 52,
          textAlign: "center",
          fontFamily: FONT_DISPLAY,
          fontSize: 82,
          fontWeight: 700,
          letterSpacing: "0.08em",
          color: PALETTE.textPrimary,
          textShadow: "0 10px 28px rgba(0,0,0,0.92)",
          opacity: interpolate(frame, [6, 20], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
        }}
      >
        BATTLEWORLD
      </div>
    </AbsoluteFill>
  );
};

/* ============================================================================
 * BEAT 5A (f708..f794 | 23.60s..26.47s): Rewriting Survivor Memories
 * ============================================================================ */
export const Beat5aMemoryWipe: React.FC = () => {
  const frame = useCurrentFrame();
  const zoom = interpolate(frame, [0, 86], [1.02, 1.08], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const mindSubjects = [
    { name: "REED RICHARDS", flipAt: 10 },
    { name: "SUE STORM", flipAt: 22 },
    { name: "BEN GRIMM", flipAt: 34 },
    { name: "MS. MARVEL", flipAt: 46 },
    { name: "HAWKEYE", flipAt: 58 },
    { name: "SHANG-CHI", flipAt: 68 },
  ];

  return (
    <AbsoluteFill style={{ backgroundColor: PALETTE.bgDeep, overflow: "hidden" }}>
      <Img
        src={staticFile("images/cold_survivors_real.jpg")}
        style={{
          width: "100%",
          height: "100%",
          objectFit: "cover",
          objectPosition: "50% 25%",
          willChange: "transform",
          transform: `scale(${zoom}) translateZ(0)`,
          opacity: 0.58,
        }}
      />
      <AbsoluteFill
        style={{
          background:
            "radial-gradient(circle at 50% 45%, rgba(6, 15, 20, 0.28) 0%, rgba(5, 9, 13, 0.72) 100%)",
        }}
      />
      <BlueprintGridBackdrop accent={PALETTE.emerald} opacity={0.12} />
      <VignetteOverlay strength={0.72} />

      <div
        style={{
          position: "absolute",
          inset: "92px 84px 92px 84px",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          gap: 32,
        }}
      >
        <div
          style={{
            fontFamily: FONT_DISPLAY,
            fontSize: 66,
            color: PALETTE.textPrimary,
            letterSpacing: "0.05em",
            textShadow: "0 8px 24px rgba(0,0,0,0.9)",
          }}
        >
          REWRITING SURVIVOR MEMORIES...
        </div>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr 1fr",
            gap: 28,
          }}
        >
          {mindSubjects.map((s) => {
            const flipped = frame >= s.flipAt;
            return (
              <div
                key={s.name}
                style={{
                  padding: "30px 28px",
                  backgroundColor: flipped ? "rgba(6, 78, 59, 0.72)" : "rgba(10, 17, 26, 0.88)",
                  border: `2px solid ${flipped ? PALETTE.emeraldBright : PALETTE.cyan}`,
                  boxShadow: flipped ? `0 0 28px ${PALETTE.emeraldGlow}` : "0 12px 30px rgba(0,0,0,0.6)",
                }}
              >
                <div style={{ fontFamily: FONT_DISPLAY, fontSize: 38, color: PALETTE.textPrimary }}>
                  {s.name}
                </div>
                <div
                  style={{
                    marginTop: 12,
                    fontFamily: FONT_MONO,
                    fontSize: 20,
                    fontWeight: 700,
                    color: flipped ? PALETTE.gold : PALETTE.cyan,
                  }}
                >
                  {flipped ? "ALL HAIL GOD EMPEROR DOOM" : "MEMORY: INTACT"}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </AbsoluteFill>
  );
};

/* ============================================================================
 * BEAT 5B (f794..f878 | 26.47s..29.27s): Blue-Green Arcane Magic Stasis Vault
 * ============================================================================ */
export const Beat5bMagicVault: React.FC = () => {
  const frame = useCurrentFrame();
  const zoom = interpolate(frame, [0, 84], [1.01, 1.07], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const vaultCaptives = [
    { name: "SCARLET WITCH", img: "images/captives/scarlet_witch.jpg" },
    { name: "DOCTOR STRANGE", img: "images/captives/doctor_strange.jpg" },
    { name: "SPIDER-MAN", img: "images/captives/spider_man.jpg" },
    { name: "HULK", img: "images/captives/hulk.jpg" },
    { name: "CAPTAIN MARVEL", img: "images/captives/captain_marvel.jpg" },
    { name: "MONICA RAMBEAU", img: "images/captives/monica_rambeau.jpg" },
  ];

  return (
    <AbsoluteFill style={{ backgroundColor: PALETTE.bgDeep, overflow: "hidden" }}>
      <Img
        src={staticFile("images/cold_magic_vault.jpg")}
        style={{
          width: "100%",
          height: "100%",
          objectFit: "cover",
          willChange: "transform",
          transform: `scale(${zoom}) translateZ(0)`,
        }}
      />
      <AbsoluteFill
        style={{
          background:
            "radial-gradient(circle at 50% 50%, rgba(8, 38, 42, 0.35) 0%, rgba(5, 10, 14, 0.86) 100%)",
        }}
      />
      <VignetteOverlay strength={0.68} />

      <div
        style={{
          position: "absolute",
          inset: "74px 84px 76px 84px",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          gap: 24,
        }}
      >
        <div
          style={{
            textAlign: "center",
            fontFamily: FONT_DISPLAY,
            fontSize: 64,
            fontWeight: 700,
            letterSpacing: "0.06em",
            color: PALETTE.textPrimary,
            textShadow: "0 6px 28px rgba(0, 212, 180, 0.45)",
            opacity: interpolate(frame, [0, 10], [0, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            }),
          }}
        >
          TRAPPED IN <span style={{ color: "#2dd4bf" }}>ARCANE STASIS</span>
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr 1fr",
            gap: 26,
            flex: 1,
          }}
        >
          {vaultCaptives.map((c, idx) => {
            const appear = interpolate(frame, [idx * 4, idx * 4 + 10], [0, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            });
            return (
              <div
                key={c.name}
                style={{
                  position: "relative",
                  overflow: "hidden",
                  borderRadius: 12,
                  border: "2px solid #2dd4bf",
                  boxShadow:
                    "0 0 32px rgba(45, 212, 191, 0.35), inset 0 0 28px rgba(16, 185, 129, 0.45)",
                  backgroundColor: "rgba(6, 18, 22, 0.85)",
                  opacity: appear,
                }}
              >
                <Img
                  src={staticFile(c.img)}
                  style={{
                    width: "100%",
                    height: "100%",
                    objectFit: "cover",
                    objectPosition: "50% 25%",
                    opacity: 0.9,
                  }}
                />
                {/* Blue-Green Arcane Containment Tint & Energy Vignette */}
                <AbsoluteFill
                  style={{
                    background:
                      "radial-gradient(circle at 50% 45%, rgba(45, 212, 191, 0.08) 35%, rgba(13, 148, 136, 0.52) 100%)",
                    pointerEvents: "none",
                  }}
                />
                <AbsoluteFill
                  style={{
                    background:
                      "linear-gradient(180deg, rgba(4,14,18,0) 45%, rgba(4,14,18,0.92) 100%)",
                  }}
                />
                <div
                  style={{
                    position: "absolute",
                    left: 18,
                    right: 18,
                    bottom: 14,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                  }}
                >
                  <div
                    style={{
                      fontFamily: FONT_DISPLAY,
                      fontSize: 32,
                      fontWeight: 700,
                      letterSpacing: "0.05em",
                      color: PALETTE.textPrimary,
                    }}
                  >
                    {c.name}
                  </div>
                  <div
                    style={{
                      fontFamily: FONT_MONO,
                      fontSize: 15,
                      fontWeight: 700,
                      color: "#5eead4",
                      padding: "4px 10px",
                      backgroundColor: "rgba(6, 40, 38, 0.88)",
                      border: "1px solid #2dd4bf",
                    }}
                  >
                    SEALED
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </AbsoluteFill>
  );
};

/* ============================================================================
 * BEAT 6 (f878..f1016 | 29.27s..33.87s): Stark Solutions Pod Crashes
 * ============================================================================ */
export const Beat6StarkPodCrash: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const zoom = interpolate(frame, [0, 138], [1.02, 1.09], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill style={{ backgroundColor: PALETTE.bgDeep, overflow: "hidden" }}>
      <Img
        src={staticFile("images/cold_pod_crash.jpg")}
        style={{
          width: "100%",
          height: "100%",
          objectFit: "cover",
          willChange: "transform",
          transform: `scale(${zoom}) translateZ(0)`,
        }}
      />
      <VignetteOverlay strength={0.68} />

      <div
        style={{
          position: "absolute",
          left: 84,
          bottom: 100,
          backgroundColor: "rgba(8, 12, 18, 0.9)",
          border: `3px solid ${PALETTE.amber}`,
          padding: "24px 36px",
          boxShadow: "0 16px 40px rgba(0,0,0,0.75)",
          opacity: interpolate(frame, [10, 24], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
          transform: `translate3d(${interpolate(frame, [10, 26], [-32, 0], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.bezier(0.16, 1, 0.3, 1),
          })}px, 0px, 0px)`,
        }}
      >
        <div style={{ fontFamily: FONT_MONO, fontSize: 22, color: PALETTE.amber, fontWeight: 700, letterSpacing: "0.14em" }}>
          ORIGIN // EARTH-1438
        </div>
        <div style={{ fontFamily: FONT_DISPLAY, fontSize: 64, color: PALETTE.textPrimary, letterSpacing: "0.05em" }}>
          STARK SOLUTIONS POD
        </div>
        <div
          style={{
            marginTop: 8,
            fontFamily: FONT_MONO,
            fontSize: 22,
            color: PALETTE.emeraldBright,
            fontWeight: 700,
            opacity: interpolate(frame, [1.8 * fps, 2.2 * fps], [0, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            }),
          }}
        >
          MEMORIES: UNTOUCHED
        </div>
      </div>
    </AbsoluteFill>
  );
};

/* ============================================================================
 * BEAT 7 (f1016..f1290 | 33.87s..43.00s): 3-Evidence Forensic Pinboard
 * ============================================================================ */
export const Beat7EvidenceBoard: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const cards = [
    {
      tag: "CLUE 01 // FLASHBACK",
      title: "CHALKBOARD MATH",
      value: "2.0024",
      sub: "Shown twice before lab blast",
      color: PALETTE.crimsonBright,
      delay: 6,
    },
    {
      tag: "CLUE 02 // DEC 21 WIPE",
      title: "16 INSTAGRAM BIOS",
      value: "13 vs 2",
      sub: "13 Battleworld // Thor & Loki Valhalla",
      color: PALETTE.emeraldBright,
      delay: 52,
    },
    {
      tag: "CLUE 03 // SET LEAK",
      title: "CALL SHEET",
      value: "FRANKLIN",
      sub: "Noah Jupe (21) paired to Franklin",
      color: PALETTE.cyan,
      delay: 102,
    },
  ];

  const threadProgress = interpolate(frame, [165, 225], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.16, 1, 0.3, 1),
  });

  return (
    <AbsoluteFill style={{ backgroundColor: PALETTE.bgDeep, overflow: "hidden" }}>
      <BlueprintGridBackdrop accent={PALETTE.cyan} opacity={0.14} />
      <VignetteOverlay strength={0.68} />

      {/* Header Blueprint Banner */}
      <div
        style={{
          position: "absolute",
          top: 96,
          left: 84,
          right: 84,
          textAlign: "center",
          opacity: interpolate(frame, [168, 195], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
          transform: `scale(${interpolate(frame, [168, 200], [0.92, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.bezier(0.16, 1, 0.3, 1),
          })}) translateZ(0)`,
        }}
      >
        <div style={{ fontFamily: FONT_MONO, fontSize: 22, color: PALETTE.gold, letterSpacing: "0.2em", fontWeight: 700 }}>
          CROSS-REFERENCED BLUEPRINT
        </div>
        <div style={{ fontFamily: FONT_DISPLAY, fontSize: 78, color: PALETTE.textPrimary, letterSpacing: "0.06em" }}>
          THE SECRET WARS ARCHITECTURE
        </div>
      </div>

      {/* Connecting Thread SVG */}
      <svg viewBox="0 0 1920 1080" style={{ position: "absolute", inset: 0, width: "100%", height: "100%", pointerEvents: "none" }}>
        <path
          d="M 380 390 L 960 270 L 1540 390 M 960 270 L 960 390"
          fill="none"
          stroke={PALETTE.gold}
          strokeWidth="3.5"
          strokeDasharray="1600"
          strokeDashoffset={1600 * (1 - threadProgress)}
          opacity="0.8"
        />
      </svg>

      {/* 3 Evidence Cards */}
      <div
        style={{
          position: "absolute",
          left: 84,
          right: 84,
          top: 390,
          bottom: 110,
          display: "flex",
          flexDirection: "row",
          gap: 36,
        }}
      >
        {cards.map((c) => {
          const local = Math.max(0, frame - c.delay);
          return (
            <div
              key={c.tag}
              style={{
                flex: 1,
                backgroundColor: PALETTE.bgPanel,
                border: `2px solid ${c.color}`,
                padding: "36px 34px",
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
                boxShadow: "0 20px 44px rgba(0,0,0,0.7)",
                opacity: interpolate(local, [0, 0.25 * fps], [0, 1], {
                  extrapolateLeft: "clamp",
                  extrapolateRight: "clamp",
                }),
                transform: `translate3d(0px, ${interpolate(local, [0, 0.35 * fps], [36, 0], {
                  extrapolateLeft: "clamp",
                  extrapolateRight: "clamp",
                  easing: Easing.bezier(0.16, 1, 0.3, 1),
                })}px, 0px)`,
              }}
            >
              <div>
                <div style={{ fontFamily: FONT_MONO, fontSize: 20, fontWeight: 700, color: c.color, letterSpacing: "0.1em" }}>
                  {c.tag}
                </div>
                <div style={{ fontFamily: FONT_DISPLAY, fontSize: 44, color: PALETTE.textPrimary, marginTop: 10 }}>
                  {c.title}
                </div>
              </div>

              <div
                style={{
                  fontFamily: FONT_DISPLAY,
                  fontSize: 96,
                  fontWeight: 700,
                  color: c.color,
                  letterSpacing: "0.04em",
                }}
              >
                {c.value}
              </div>

              <div style={{ fontFamily: FONT_SANS, fontSize: 26, fontWeight: 600, color: PALETTE.textMuted, lineHeight: 1.35 }}>
                {c.sub}
              </div>
            </div>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};

/* ============================================================================
 * BEAT 8 (f1290..f1495 | 43.00s..49.83s): Countdown Ladder 5 -> 1
 * ============================================================================ */
export const Beat8CountdownTeaser: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const ranks = [
    { num: "05", title: "THE TEN-YEAR JUMP & MAGIC VAULT", delay: 8, highlight: false },
    { num: "04", title: "LOKI'S TIME-SLIPPING TRAP", delay: 22, highlight: false },
    { num: "03", title: "THE EARTH-1438 LIFE RAFT", delay: 36, highlight: false },
    { num: "02", title: "THE VALHALLA LOOPHOLE", delay: 50, highlight: false },
    { num: "01", title: "THE 2.0024 MISTAKE", delay: 78, highlight: true },
  ];

  return (
    <AbsoluteFill style={{ backgroundColor: PALETTE.bgDeep, overflow: "hidden" }}>
      <BlueprintGridBackdrop accent={PALETTE.gold} opacity={0.14} />
      <RisingEmbers colorMode="amber" />
      <VignetteOverlay strength={0.72} />

      <div
        style={{
          position: "absolute",
          inset: "100px 120px 88px 120px",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
        }}
      >
        {ranks.map((r) => {
          const local = Math.max(0, frame - r.delay);
          const isFocus = r.highlight && frame >= 100;
          const focusScale = isFocus
            ? interpolate(frame, [100, 118], [1.0, 1.03], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
                easing: Easing.spring({ damping: 14, stiffness: 200 }),
              })
            : 1;
          return (
            <div
              key={r.num}
              style={{
                display: "flex",
                flexDirection: "row",
                alignItems: "center",
                gap: 32,
                padding: "20px 34px",
                backgroundColor: isFocus ? "rgba(127, 29, 29, 0.42)" : PALETTE.bgPanel,
                border: `2px solid ${isFocus ? PALETTE.crimsonBright : PALETTE.borderSubtle}`,
                boxShadow: isFocus ? "0 0 36px rgba(239, 68, 68, 0.35)" : "0 10px 24px rgba(0,0,0,0.5)",
                opacity: interpolate(local, [0, 0.2 * fps], [0, 1], {
                  extrapolateLeft: "clamp",
                  extrapolateRight: "clamp",
                }),
                transform: `translate3d(${interpolate(local, [0, 0.3 * fps], [50, 0], {
                  extrapolateLeft: "clamp",
                  extrapolateRight: "clamp",
                  easing: Easing.bezier(0.16, 1, 0.3, 1),
                })}px, 0px, 0px) scale(${focusScale})`,
              }}
            >
              <div
                style={{
                  fontFamily: FONT_DISPLAY,
                  fontSize: 58,
                  fontWeight: 700,
                  color: r.highlight ? PALETTE.crimsonBright : PALETTE.gold,
                  minWidth: 82,
                }}
              >
                #{r.num}
              </div>
              <div
                style={{
                  fontFamily: FONT_DISPLAY,
                  fontSize: 46,
                  fontWeight: 700,
                  letterSpacing: "0.05em",
                  color: PALETTE.textPrimary,
                }}
              >
                {r.title}
              </div>
            </div>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};
