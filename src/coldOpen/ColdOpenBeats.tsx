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
  TopDossierBadge,
  VignetteOverlay,
} from "../components/ForensicHud";

/* ============================================================================
 * BEAT 1 (f0..f196 | 0.00s..6.53s): Broken Worlds -> Real Doctor Doom
 * ============================================================================ */
export const Beat1DoomThrone: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const isDoomFace = frame >= 105;

  if (!isDoomFace) {
    return (
      <AbsoluteFill style={{ backgroundColor: PALETTE.bgDeep, overflow: "hidden" }}>
        <Img
          src={staticFile("images/cold_doom_throne.jpg")}
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            scale: `${interpolate(frame, [0, 105], [1.02, 1.08], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            })}`,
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
        <TopDossierBadge code="CASE 00" label="DOOMSDAY AFTERMATH" accent={PALETTE.emeraldBright} />

        <div style={{ position: "absolute", left: 84, bottom: 118, maxWidth: 820 }}>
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
  }

  const df = frame - 105;
  return (
    <AbsoluteFill style={{ backgroundColor: PALETTE.bgDeep, overflow: "hidden" }}>
      <Img
        src={staticFile("images/cold_doom_real.jpg")}
        style={{
          width: "100%",
          height: "100%",
          objectFit: "cover",
          objectPosition: "50% 25%",
          scale: `${interpolate(df, [0, 91], [1.01, 1.07], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          })}`,
        }}
      />
      <AbsoluteFill
        style={{
          background:
            "linear-gradient(180deg, rgba(6, 10, 14, 0.35) 0%, rgba(6, 10, 14, 0.1) 45%, rgba(6, 10, 14, 0.88) 100%)",
        }}
      />
      <RisingEmbers colorMode="emerald" />
      <VignetteOverlay strength={0.72} />
      <TopDossierBadge code="RULER // EARTH-828" label="VICTOR VON DOOM" accent={PALETTE.emeraldBright} />

      <div
        style={{
          position: "absolute",
          left: 84,
          bottom: 92,
          opacity: interpolate(df, [0, 10], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
          translate: `0px ${interpolate(df, [0, 12], [20, 0], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.bezier(0.16, 1, 0.3, 1),
          })}px`,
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
 * BEAT 2 (f196..f304 | 6.53s..10.13s): Real Thor Fallen + Real Loki World Heart
 * ============================================================================ */
export const Beat2ThorLokiFall: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const isLokiPhase = frame >= 36;

  if (!isLokiPhase) {
    const fadeGray = interpolate(frame, [10, 34], [0.1, 0.72], {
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
            filter: `grayscale(${fadeGray}) contrast(1.08)`,
            scale: `${interpolate(frame, [0, 36], [1.02, 1.08], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            })}`,
          }}
        />
        <AbsoluteFill
          style={{
            background:
              "linear-gradient(180deg, rgba(6,10,14,0.3) 0%, rgba(6,10,14,0.12) 50%, rgba(6,10,14,0.88) 100%)",
          }}
        />
        <VignetteOverlay strength={0.74} />
        <TopDossierBadge code="CASUALTY // 01" label="THOR ODINSON" accent={PALETTE.crimsonBright} />

        <div
          style={{
            position: "absolute",
            left: 84,
            bottom: 92,
            opacity: interpolate(frame, [2, 10], [0, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            }),
            translate: `0px ${interpolate(frame, [2, 12], [20, 0], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
              easing: Easing.bezier(0.16, 1, 0.3, 1),
            })}px`,
          }}
        >
          <div style={{ fontFamily: FONT_MONO, fontSize: 22, color: PALETTE.crimsonBright, fontWeight: 700, letterSpacing: "0.16em" }}>
            ODINFORCE EXTINGUISHED
          </div>
          <div style={{ fontFamily: FONT_DISPLAY, fontSize: 82, color: PALETTE.textPrimary, letterSpacing: "0.04em", lineHeight: 0.98 }}>
            THOR IS GONE
          </div>
        </div>
      </AbsoluteFill>
    );
  }

  const lf = frame - 36;
  const pullX = interpolate(lf, [10, 62], [960, 1340], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.16, 1, 0.3, 1),
  });
  const pullY = interpolate(lf, [10, 62], [790, 560], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.16, 1, 0.3, 1),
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
          scale: `${interpolate(lf, [0, 72], [1.02, 1.10], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          })}`,
        }}
      />
      <AbsoluteFill
        style={{
          background:
            "linear-gradient(90deg, rgba(6,10,14,0.78) 0%, rgba(6,10,14,0.14) 48%, rgba(6,10,14,0.35) 100%)",
        }}
      />

      {/* Animated Glowing World Heart Orb Ripped From Loki's Chest / Yggdrasil */}
      <svg
        viewBox="0 0 1920 1080"
        style={{ position: "absolute", inset: 0, width: "100%", height: "100%", pointerEvents: "none" }}
      >
        <defs>
          <radialGradient id="worldheart-orb" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#ffffff" stopOpacity="1" />
            <stop offset="35%" stopColor={PALETTE.gold} stopOpacity="0.95" />
            <stop offset="70%" stopColor={PALETTE.emeraldBright} stopOpacity="0.55" />
            <stop offset="100%" stopColor={PALETTE.emeraldBright} stopOpacity="0" />
          </radialGradient>
        </defs>
        {/* Fracture Cavity & Extraction Beam */}
        <line
          x1="960"
          y1="790"
          x2={pullX}
          y2={pullY}
          stroke={PALETTE.gold}
          strokeWidth="6"
          strokeDasharray="12 8"
          opacity={interpolate(lf, [10, 22], [0, 0.9], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })}
        />
        <circle cx="960" cy="790" r="36" fill="none" stroke={PALETTE.crimsonBright} strokeWidth="4" strokeDasharray="8 6" />
        {/* Extracted World Heart */}
        <g transform={`translate(${pullX}, ${pullY})`}>
          <circle r="110" fill="url(#worldheart-orb)" />
          <circle r="34" fill={PALETTE.gold} stroke="#ffffff" strokeWidth="4" />
        </g>
      </svg>

      <RisingEmbers colorMode="emerald" />
      <VignetteOverlay strength={0.7} />
      <TopDossierBadge code="YGGDRASIL BREACH" label="GOD OF STORIES // LOKI" accent={PALETTE.emeraldBright} />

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
            fontSize: 72,
            lineHeight: 0.98,
            color: PALETTE.textPrimary,
            textShadow: "0 10px 30px rgba(0,0,0,0.85)",
            opacity: interpolate(lf, [2, 12], [0, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            }),
            translate: `0px ${interpolate(lf, [2, 14], [22, 0], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
              easing: Easing.bezier(0.16, 1, 0.3, 1),
            })}px`,
          }}
        >
          LOKI&apos;S <span style={{ color: PALETTE.gold }}>WORLD HEART</span>
        </div>

        <KineticStamp
          text="RIPPED FROM THE WORLD TREE"
          color={PALETTE.emeraldBright}
          delayFrames={Math.round(0.42 * fps)}
          rotateDeg={-2}
        />
      </div>
    </AbsoluteFill>
  );
};

/* ============================================================================
 * BEAT 3 (f304..f414 | 10.13s..13.80s): Real Steve Rogers -> Mjolnir Denied
 * ============================================================================ */
export const Beat3NomadMjolnir: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const isDenied = frame >= 66;

  if (!isDenied) {
    return (
      <AbsoluteFill style={{ backgroundColor: PALETTE.bgDeep, overflow: "hidden" }}>
        <Img
          src={staticFile("images/cold_steve_real.jpg")}
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            objectPosition: "50% 25%",
            scale: `${interpolate(frame, [0, 66], [1.01, 1.07], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            })}`,
          }}
        />
        <AbsoluteFill
          style={{
            background:
              "linear-gradient(180deg, rgba(6,10,14,0.3) 0%, rgba(6,10,14,0.12) 55%, rgba(6,10,14,0.82) 100%)",
          }}
        />
        <VignetteOverlay strength={0.72} />
        <TopDossierBadge code="MJOLNIR LOG" label="STEVE ROGERS // HELIOS" accent={PALETTE.cyan} />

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
            backgroundColor: "rgba(7, 11, 15, 0.85)",
            border: `2px solid ${PALETTE.cyan}`,
          }}
        >
          RESPONSE VELOCITY: 0.00 m/s
        </div>
      </AbsoluteFill>
    );
  }

  const df = frame - 66;
  return (
    <AbsoluteFill style={{ backgroundColor: PALETTE.bgDeep, overflow: "hidden" }}>
      <Img
        src={staticFile("images/cold_mjolnir_mud.jpg")}
        style={{
          width: "100%",
          height: "100%",
          objectFit: "cover",
          scale: `${interpolate(df, [0, 44], [1.03, 1.08], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          })}`,
        }}
      />
      <VignetteOverlay strength={0.72} />
      <TopDossierBadge code="MJOLNIR LOG" label="STEVE ROGERS // HELIOS" accent={PALETTE.crimsonBright} />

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
            backgroundColor: "rgba(7, 11, 15, 0.85)",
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
 * BEAT 4 (f414..f708 | 13.80s..23.60s): Incursion Fusion -> Battleworld
 * ============================================================================ */
export const Beat4IncursionBattleworld: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const mergeT = interpolate(frame, [0, 112], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.4, 0, 0.2, 1),
  });
  const e616X = interpolate(mergeT, [0, 1], [520, 960]);
  const e828X = interpolate(mergeT, [0, 1], [1400, 960]);
  const preMergeOpacity = interpolate(frame, [106, 120], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const postMergeScale = interpolate(frame, [112, 145], [0.78, 1.0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.spring({ damping: 14, stiffness: 180 }),
  });
  const postMergeOpacity = interpolate(frame, [110, 122], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const domains = [
    { label: "CASTLE DOOM", x: 1350, y: 290, ax: 1110, ay: 405, delay: 142, color: PALETTE.emeraldBright },
    { label: "HELIOS ARENA", x: 310, y: 410, ax: 810, ay: 470, delay: 175, color: PALETTE.gold },
    { label: "SAVAGE GREENLAND", x: 1350, y: 690, ax: 1105, ay: 640, delay: 210, color: PALETTE.crimsonBright },
  ];

  return (
    <AbsoluteFill style={{ backgroundColor: PALETTE.bgDeep, overflow: "hidden" }}>
      <BlueprintGridBackdrop accent={PALETTE.emerald} opacity={0.14} />
      <VignetteOverlay strength={0.7} />
      <TopDossierBadge
        code={frame < 112 ? "INCURSION ALERT" : "NEW WORLD"}
        label={frame < 112 ? "EARTH-616 × EARTH-828" : "BATTLEWORLD PATCHWORK"}
        accent={frame < 112 ? PALETTE.amber : PALETTE.emeraldBright}
      />

      {/* Pre-collision orbiting spheres */}
      <svg
        viewBox="0 0 1920 1080"
        style={{ position: "absolute", inset: 0, width: "100%", height: "100%", opacity: preMergeOpacity }}
      >
        <ellipse
          cx="960"
          cy="540"
          rx={560 - mergeT * 280}
          ry={210 - mergeT * 90}
          fill="none"
          stroke={PALETTE.amber}
          strokeWidth="2.5"
          strokeDasharray="10 8"
          opacity="0.5"
        />
        <g transform={`translate(${e616X}, 540)`}>
          <circle r="165" fill="#7f1d1d" stroke={PALETTE.crimsonBright} strokeWidth="5" />
          <circle r="195" fill="none" stroke={PALETTE.amber} strokeWidth="2" opacity="0.5" />
          <text
            x="0"
            y="-8"
            textAnchor="middle"
            fill={PALETTE.textPrimary}
            fontFamily={FONT_DISPLAY}
            fontSize="44"
            fontWeight="700"
          >
            EARTH-616
          </text>
          <text
            x="0"
            y="34"
            textAnchor="middle"
            fill={PALETTE.amber}
            fontFamily={FONT_MONO}
            fontSize="20"
            fontWeight="700"
          >
            COLLISION VECTOR
          </text>
        </g>
        <g transform={`translate(${e828X}, 540)`}>
          <circle r="165" fill="#0c4a6e" stroke={PALETTE.cyan} strokeWidth="5" />
          <circle r="195" fill="none" stroke={PALETTE.cyan} strokeWidth="2" opacity="0.5" />
          <text
            x="0"
            y="-8"
            textAnchor="middle"
            fill={PALETTE.textPrimary}
            fontFamily={FONT_DISPLAY}
            fontSize="44"
            fontWeight="700"
          >
            EARTH-828
          </text>
          <text
            x="0"
            y="34"
            textAnchor="middle"
            fill={PALETTE.cyan}
            fontFamily={FONT_MONO}
            fontSize="20"
            fontWeight="700"
          >
            COLLISION VECTOR
          </text>
        </g>
      </svg>

      {/* Post-collision Battleworld Patchwork Globe */}
      <svg
        viewBox="0 0 1920 1080"
        style={{
          position: "absolute",
          inset: 0,
          width: "100%",
          height: "100%",
          opacity: postMergeOpacity,
          scale: `${postMergeScale}`,
        }}
      >
        <defs>
          <clipPath id="bw-globe-clip">
            <circle cx="960" cy="540" r="245" />
          </clipPath>
          <radialGradient id="bw-glow" cx="50%" cy="50%" r="55%">
            <stop offset="0%" stopColor={PALETTE.emeraldBright} stopOpacity="0.32" />
            <stop offset="100%" stopColor={PALETTE.bgDeep} stopOpacity="0" />
          </radialGradient>
          <radialGradient id="bw-sphere-shade" cx="35%" cy="30%" r="70%">
            <stop offset="0%" stopColor="#ffffff" stopOpacity="0.14" />
            <stop offset="55%" stopColor="#000000" stopOpacity="0" />
            <stop offset="100%" stopColor="#000000" stopOpacity="0.55" />
          </radialGradient>
        </defs>
        <circle cx="960" cy="540" r="360" fill="url(#bw-glow)" />

        <g clipPath="url(#bw-globe-clip)">
          <circle cx="960" cy="540" r="245" fill="#0b151e" />
          {/* Multi-plate Jigsaw Tectonic Domains */}
          <polygon points="710,300 940,290 910,440 780,475 700,420" fill="#1e293b" stroke={PALETTE.cyan} strokeWidth="3.5" />
          <polygon points="940,290 1190,320 1210,470 1020,490 910,440" fill="#064e3b" stroke={PALETTE.emeraldBright} strokeWidth="3.5" />
          <polygon points="700,420 780,475 910,440 945,595 810,645 700,590" fill="#451a03" stroke={PALETTE.gold} strokeWidth="3.5" />
          <polygon points="910,440 1020,490 1055,615 945,595" fill="#0f766e" stroke={PALETTE.emeraldBright} strokeWidth="3" />
          <polygon points="1020,490 1210,470 1220,660 1055,615" fill="#7f1d1d" stroke={PALETTE.crimsonBright} strokeWidth="3.5" />
          <polygon points="700,590 810,645 945,595 975,795 730,775" fill="#1e1b4b" stroke={PALETTE.cyan} strokeWidth="3.5" />
          <polygon points="945,595 1055,615 1220,660 1165,795 975,795" fill="#3b0764" stroke={PALETTE.amber} strokeWidth="3.5" />
          {/* Subtle Tectonic Contour Lines */}
          <path d="M 755 385 Q 830 375 880 410 M 990 365 Q 1085 385 1135 440 M 760 545 Q 845 535 895 570 M 1060 550 Q 1125 565 1165 605" stroke="rgba(255,255,255,0.18)" strokeWidth="2" fill="none" />
          <circle cx="960" cy="540" r="245" fill="url(#bw-sphere-shade)" />
        </g>

        <circle cx="960" cy="540" r="245" fill="none" stroke={PALETTE.emeraldBright} strokeWidth="6" />
        <circle
          cx="960"
          cy="540"
          r="276"
          fill="none"
          stroke={PALETTE.gold}
          strokeWidth="2"
          strokeDasharray="12 10"
          transform={`rotate(${interpolate(frame, [112, 294], [0, 38])} 960 540)`}
        />

        {/* Leader lines from Domain Tags to Tectonic Plates */}
        {domains.map((d) => {
          const lineOpacity = interpolate(frame, [d.delay, d.delay + 12], [0, 0.9], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          });
          const tagEdgeX = d.x < 960 ? d.x + 220 : d.x;
          const tagMidY = d.y + 24;
          return (
            <g key={`line-${d.label}`} opacity={lineOpacity}>
              <polyline
                points={`${tagEdgeX},${tagMidY} ${d.x < 960 ? d.ax - 45 : d.ax + 45},${d.ay} ${d.ax},${d.ay}`}
                fill="none"
                stroke={d.color}
                strokeWidth="2.5"
                strokeDasharray="6 4"
              />
              <circle cx={d.ax} cy={d.ay} r="7" fill={d.color} stroke="#070b0f" strokeWidth="2.5" />
            </g>
          );
        })}

        <text
          x="960"
          y="878"
          textAnchor="middle"
          fill={PALETTE.textPrimary}
          fontFamily={FONT_DISPLAY}
          fontSize="74"
          fontWeight="700"
          letterSpacing="0.08em"
        >
          BATTLEWORLD
        </text>
      </svg>

      {/* Domain Callout Tags */}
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
              backgroundColor: PALETTE.bgPanel,
              border: `2px solid ${d.color}`,
              fontFamily: FONT_MONO,
              fontSize: 22,
              fontWeight: 700,
              color: d.color,
              boxShadow: "0 10px 24px rgba(0,0,0,0.65)",
              opacity: interpolate(local, [0, 0.25 * fps], [0, 1], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
              }),
              translate: `0px ${interpolate(local, [0, 0.25 * fps], [16, 0], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
                easing: Easing.bezier(0.16, 1, 0.3, 1),
              })}px`,
            }}
          >
            {d.label}
          </div>
        );
      })}
    </AbsoluteFill>
  );
};

/* ============================================================================
 * BEAT 5 (f708..f878 | 23.60s..29.27s): Memory Wipe + Frozen Trophy Vault
 * ============================================================================ */
export const Beat5MemoryVault: React.FC = () => {
  const frame = useCurrentFrame();

  const isVaultPhase = frame >= 86;

  const mindSubjects = [
    { name: "REED RICHARDS", flipAt: 10 },
    { name: "SUE STORM", flipAt: 22 },
    { name: "BEN GRIMM", flipAt: 34 },
    { name: "MS. MARVEL", flipAt: 46 },
    { name: "HAWKEYE", flipAt: 58 },
    { name: "SHANG-CHI", flipAt: 68 },
  ];

  const vaultCaptives = [
    "SCARLET WITCH",
    "DOCTOR STRANGE",
    "SPIDER-MAN",
    "HULK",
    "CAPTAIN MARVEL",
    "MONICA RAMBEAU",
  ];

  if (!isVaultPhase) {
    return (
      <AbsoluteFill style={{ backgroundColor: PALETTE.bgDeep, overflow: "hidden" }}>
        <BlueprintGridBackdrop accent={PALETTE.emerald} opacity={0.14} />
        <VignetteOverlay strength={0.68} />
        <TopDossierBadge code="MIND PROTOCOL" label="MEMORY OVERRIDE ACTIVE" accent={PALETTE.emeraldBright} />

        <div
          style={{
            position: "absolute",
            inset: "160px 84px 100px 84px",
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            gap: 28,
          }}
        >
          <div style={{ fontFamily: FONT_DISPLAY, fontSize: 64, color: PALETTE.textPrimary, letterSpacing: "0.05em" }}>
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
                    backgroundColor: flipped ? "rgba(6, 78, 59, 0.55)" : PALETTE.bgPanel,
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
  }

  const vf = frame - 86;
  return (
    <AbsoluteFill style={{ backgroundColor: PALETTE.bgDeep, overflow: "hidden" }}>
      <Img
        src={staticFile("images/cold_frozen_vault.jpg")}
        style={{
          width: "100%",
          height: "100%",
          objectFit: "cover",
          scale: `${interpolate(vf, [0, 84], [1.01, 1.07], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          })}`,
        }}
      />
      <AbsoluteFill
        style={{
          background:
            "linear-gradient(180deg, rgba(6,10,14,0.4) 0%, rgba(6,10,14,0.2) 55%, rgba(6,10,14,0.88) 100%)",
        }}
      />
      <VignetteOverlay strength={0.68} />
      <TopDossierBadge code="LATVERIAN VAULT" label="STASIS SIPHON ACTIVE" accent={PALETTE.cyan} />

      <div
        style={{
          position: "absolute",
          left: 84,
          right: 84,
          bottom: 84,
          display: "flex",
          flexDirection: "row",
          flexWrap: "wrap",
          gap: 16,
          justifyContent: "center",
        }}
      >
        {vaultCaptives.map((c, idx) => (
          <div
            key={c}
            style={{
              padding: "12px 22px",
              backgroundColor: "rgba(7, 13, 20, 0.9)",
              border: `2px solid ${PALETTE.cyan}`,
              fontFamily: FONT_MONO,
              fontSize: 22,
              fontWeight: 700,
              color: PALETTE.textPrimary,
              opacity: interpolate(vf, [idx * 5, idx * 5 + 10], [0, 1], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
              }),
            }}
          >
            {c}
          </div>
        ))}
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

  return (
    <AbsoluteFill style={{ backgroundColor: PALETTE.bgDeep, overflow: "hidden" }}>
      <Img
        src={staticFile("images/cold_pod_crash.jpg")}
        style={{
          width: "100%",
          height: "100%",
          objectFit: "cover",
          scale: `${interpolate(frame, [0, 138], [1.02, 1.09], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          })}`,
        }}
      />
      <VignetteOverlay strength={0.68} />
      <TopDossierBadge code="ANOMALY" label="UNREGISTERED REENTRY" accent={PALETTE.amber} />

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
          translate: `${interpolate(frame, [10, 26], [-32, 0], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.bezier(0.16, 1, 0.3, 1),
          })}px 0px`,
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
      <TopDossierBadge code="FORENSIC AUDIT" label="THREE INDEPENDENT SIGNALS" accent={PALETTE.cyan} />

      {/* Header Blueprint Banner */}
      <div
        style={{
          position: "absolute",
          top: 150,
          left: 84,
          right: 84,
          textAlign: "center",
          opacity: interpolate(frame, [168, 195], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
          scale: `${interpolate(frame, [168, 200], [0.92, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.bezier(0.16, 1, 0.3, 1),
          })}`,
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
          d="M 380 430 L 960 310 L 1540 430 M 960 310 L 960 430"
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
          top: 430,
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
                translate: `0px ${interpolate(local, [0, 0.35 * fps], [36, 0], {
                  extrapolateLeft: "clamp",
                  extrapolateRight: "clamp",
                  easing: Easing.bezier(0.16, 1, 0.3, 1),
                })}px`,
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
    { num: "05", title: "THE TEN-YEAR JUMP & FROZEN VAULT", delay: 8, highlight: false },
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
      <TopDossierBadge code="RANDROP" label="TOP 5 SECRET WARS THEORIES" accent={PALETTE.gold} />

      <div
        style={{
          position: "absolute",
          inset: "152px 120px 88px 120px",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
        }}
      >
        {ranks.map((r) => {
          const local = Math.max(0, frame - r.delay);
          const isFocus = r.highlight && frame >= 100;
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
                translate: `${interpolate(local, [0, 0.3 * fps], [50, 0], {
                  extrapolateLeft: "clamp",
                  extrapolateRight: "clamp",
                  easing: Easing.bezier(0.16, 1, 0.3, 1),
                })}px 0px`,
                scale: isFocus
                  ? `${interpolate(frame, [100, 118], [1.0, 1.03], {
                      extrapolateLeft: "clamp",
                      extrapolateRight: "clamp",
                      easing: Easing.spring({ damping: 14, stiffness: 200 }),
                    })}`
                  : "1",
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
