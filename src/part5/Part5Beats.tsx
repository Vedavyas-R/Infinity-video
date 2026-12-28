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
 * BEAT 5.1 (f0..f92 | global f1495..f1587): #05 Title Reveal
 * "Number five. The Ten-Year Jump and the Vault Rebellion."
 * ============================================================================ */
export const P5Beat1TitleCard: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const zoom = interpolate(frame, [0, 92], [1.03, 1.09], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill style={{ backgroundColor: PALETTE.bgDeep, overflow: "hidden" }}>
      <BlueprintGridBackdrop accent={PALETTE.gold} opacity={0.14} />
      <Img
        src={staticFile("images/cold_battleworld_planet.jpg")}
        style={{
          width: "100%",
          height: "100%",
          objectFit: "cover",
          willChange: "transform",
          transform: `scale(${zoom}) translateZ(0)`,
          opacity: 0.42,
        }}
      />
      <AbsoluteFill
        style={{
          background:
            "radial-gradient(circle at 50% 50%, rgba(16, 185, 129, 0.14) 0%, rgba(6, 10, 14, 0.86) 76%)",
        }}
      />
      <RisingEmbers colorMode="amber" />
      <VignetteOverlay strength={0.75} />

      <div
        style={{
          position: "absolute",
          inset: "0 120px",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          textAlign: "center",
          gap: 18,
        }}
      >
        <div
          style={{
            fontFamily: FONT_DISPLAY,
            fontSize: 150,
            fontWeight: 700,
            lineHeight: 0.9,
            color: PALETTE.gold,
            textShadow: "0 0 48px rgba(251, 191, 36, 0.35)",
            opacity: interpolate(frame, [0, 10], [0, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            }),
            transform: `scale(${interpolate(frame, [0, 14], [0.85, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
              easing: Easing.bezier(0.16, 1, 0.3, 1),
            })}) translateZ(0)`,
          }}
        >
          #05
        </div>
        <div
          style={{
            fontFamily: FONT_DISPLAY,
            fontSize: 82,
            fontWeight: 700,
            letterSpacing: "0.05em",
            lineHeight: 1.02,
            color: PALETTE.textPrimary,
            textShadow: "0 12px 34px rgba(0,0,0,0.9)",
            opacity: interpolate(frame, [Math.round(0.75 * fps), Math.round(1.15 * fps)], [0, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            }),
            transform: `translate3d(0px, ${interpolate(
              frame,
              [Math.round(0.75 * fps), Math.round(1.25 * fps)],
              [26, 0],
              { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.bezier(0.16, 1, 0.3, 1) },
            )}px, 0px)`,
          }}
        >
          THE <span style={{ color: PALETTE.gold }}>TEN-YEAR JUMP</span> &amp;{" "}
          <span style={{ color: "#2dd4bf" }}>VAULT REBELLION</span>
        </div>
      </div>
    </AbsoluteFill>
  );
};

/* ============================================================================
 * BEAT 5.2 (f92..f346 | global f1587..f1841): Decade Time-Jump Scrubber
 * "Secret Wars might not pick up five minutes after Doomsday..."
 * ============================================================================ */
export const P5Beat2TimeJump: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const zoom = interpolate(frame, [0, 254], [1.01, 1.09], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // 0..85 -> +5 MIN; 85..170 -> sweeps 0.0 -> 10.0 YEARS; 170..254 -> locks at +10 YEARS
  const yearsProg = interpolate(frame, [88, 172], [0, 10], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.22, 1, 0.36, 1),
  });
  const displayYears = Math.min(10, Math.round(yearsProg));
  const isJumped = frame >= 92;
  const isLocked = frame >= 170;

  const progressPct = interpolate(frame, [88, 172], [4, 100], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.22, 1, 0.36, 1),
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
          opacity: 0.72,
        }}
      />
      <AbsoluteFill
        style={{
          background:
            "linear-gradient(180deg, rgba(6,10,14,0.68) 0%, rgba(6,10,14,0.34) 45%, rgba(6,10,14,0.92) 100%)",
        }}
      />
      <RisingEmbers colorMode="emerald" />
      <VignetteOverlay strength={0.72} />

      <div
        style={{
          position: "absolute",
          left: 110,
          right: 110,
          bottom: 100,
          display: "flex",
          flexDirection: "column",
          gap: 26,
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "baseline",
            justifyContent: "space-between",
          }}
        >
          <div>
            <div
              style={{
                fontFamily: FONT_MONO,
                fontSize: 22,
                fontWeight: 700,
                letterSpacing: "0.18em",
                color: isLocked ? PALETTE.gold : PALETTE.emeraldBright,
                marginBottom: 8,
              }}
            >
              {isLocked ? "BATTLEWORLD // DECADE ONE" : "TIMELINE DISCONTINUITY"}
            </div>
            <div
              style={{
                fontFamily: FONT_DISPLAY,
                fontSize: 84,
                fontWeight: 700,
                lineHeight: 0.98,
                color: PALETTE.textPrimary,
                textShadow: "0 10px 30px rgba(0,0,0,0.9)",
              }}
            >
              {!isJumped ? (
                <>
                  NOT <span style={{ color: PALETTE.crimsonBright }}>5 MINUTES</span> LATER
                </>
              ) : (
                <>
                  <span style={{ color: PALETTE.gold }}>+{displayYears} YEARS</span> OF DOOM&apos;S REIGN
                </>
              )}
            </div>
          </div>

          <div
            style={{
              fontFamily: FONT_DISPLAY,
              fontSize: 64,
              fontWeight: 700,
              color: isLocked ? PALETTE.gold : PALETTE.cyan,
              padding: "12px 30px",
              backgroundColor: "rgba(8, 13, 20, 0.9)",
              border: `2px solid ${isLocked ? PALETTE.gold : PALETTE.cyan}`,
              opacity: interpolate(frame, [4, 14], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
            }}
          >
            {!isJumped ? "+00Y 00M 05m" : `+${String(displayYears).padStart(2, "0")} YEARS`}
          </div>
        </div>

        {/* Sleek Timeline Bar */}
        <div
          style={{
            height: 16,
            backgroundColor: "rgba(15, 23, 42, 0.88)",
            border: "1px solid rgba(148, 163, 184, 0.35)",
            borderRadius: 999,
            overflow: "hidden",
            padding: 3,
          }}
        >
          <div
            style={{
              height: "100%",
              width: `${progressPct}%`,
              borderRadius: 999,
              background: isLocked
                ? "linear-gradient(90deg, #10b981 0%, #fbbf24 100%)"
                : "linear-gradient(90deg, #22d3ee 0%, #34d399 100%)",
              boxShadow: "0 0 18px rgba(251, 191, 36, 0.55)",
            }}
          />
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            fontFamily: FONT_MONO,
            fontSize: 20,
            color: PALETTE.textMuted,
            opacity: interpolate(frame, [Math.round(0.4 * fps), Math.round(0.9 * fps)], [0, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            }),
          }}
        >
          <span>AVENGERS: DOOMSDAY FINALE</span>
          <span style={{ color: isLocked ? PALETTE.gold : PALETTE.textMuted }}>
            SECRET WARS OPENING ERA (+10 YEARS)
          </span>
        </div>
      </div>
    </AbsoluteFill>
  );
};

/* ============================================================================
 * BEAT 5.3 (f346..f465 | global f1841..f1960): Age-Up Franklin Richards
 * "Four-year-old Franklin Richards has grown into a young man inside Doom's court."
 * ============================================================================ */
export const P5Beat3FranklinGrown: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const rightAppear = interpolate(frame, [Math.round(1.1 * fps), Math.round(1.6 * fps)], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const rightSlide = interpolate(frame, [Math.round(1.1 * fps), Math.round(1.7 * fps)], [40, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.16, 1, 0.3, 1),
  });

  return (
    <AbsoluteFill style={{ backgroundColor: PALETTE.bgDeep, overflow: "hidden" }}>
      <BlueprintGridBackdrop accent={PALETTE.cyan} opacity={0.14} />
      <VignetteOverlay strength={0.72} />

      <div
        style={{
          position: "absolute",
          inset: "84px 104px",
          display: "grid",
          gridTemplateColumns: "1fr 140px 1fr",
          alignItems: "center",
          gap: 24,
        }}
      >
        {/* Left: Young Franklin */}
        <div
          style={{
            position: "relative",
            height: "100%",
            borderRadius: 14,
            overflow: "hidden",
            border: `2px solid ${PALETTE.cyan}`,
            boxShadow: "0 20px 50px rgba(0,0,0,0.7)",
            opacity: interpolate(frame, [0, 12], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
          }}
        >
          <Img
            src={staticFile("images/part5/young_franklin.jpg")}
            style={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
              objectPosition: "50% 20%",
              willChange: "transform",
              transform: `scale(${interpolate(frame, [0, 119], [1.01, 1.06], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
              })}) translateZ(0)`,
            }}
          />
          <AbsoluteFill
            style={{
              background: "linear-gradient(180deg, rgba(6,10,14,0) 50%, rgba(6,10,14,0.94) 100%)",
            }}
          />
          <div style={{ position: "absolute", left: 32, right: 32, bottom: 28 }}>
            <div style={{ fontFamily: FONT_MONO, fontSize: 20, fontWeight: 700, color: PALETTE.cyan }}>
              DOOMSDAY // AGE 4
            </div>
            <div style={{ fontFamily: FONT_DISPLAY, fontSize: 54, fontWeight: 700, color: PALETTE.textPrimary }}>
              YOUNG FRANKLIN
            </div>
          </div>
        </div>

        {/* Center: +10 Years Progression Indicator */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            gap: 12,
            opacity: rightAppear,
          }}
        >
          <div
            style={{
              fontFamily: FONT_MONO,
              fontSize: 22,
              fontWeight: 700,
              color: PALETTE.gold,
              textAlign: "center",
            }}
          >
            +10 YRS
          </div>
          <div
            style={{
              fontFamily: FONT_DISPLAY,
              fontSize: 68,
              fontWeight: 700,
              color: PALETTE.gold,
              lineHeight: 1,
            }}
          >
            →
          </div>
        </div>

        {/* Right: Noah Jupe (Grown Franklin) */}
        <div
          style={{
            position: "relative",
            height: "100%",
            borderRadius: 14,
            overflow: "hidden",
            border: `2px solid ${PALETTE.gold}`,
            boxShadow: "0 20px 55px rgba(251, 191, 36, 0.2)",
            opacity: rightAppear,
            transform: `translate3d(${rightSlide}px, 0px, 0px)`,
          }}
        >
          <Img
            src={staticFile("images/part5/noah_jupe.jpg")}
            style={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
              objectPosition: "50% 18%",
              willChange: "transform",
              transform: `scale(${interpolate(frame, [0, 119], [1.01, 1.07], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
              })}) translateZ(0)`,
            }}
          />
          <AbsoluteFill
            style={{
              background: "linear-gradient(180deg, rgba(6,10,14,0) 50%, rgba(6,10,14,0.94) 100%)",
            }}
          />
          <div style={{ position: "absolute", left: 32, right: 32, bottom: 28 }}>
            <div style={{ fontFamily: FONT_MONO, fontSize: 20, fontWeight: 700, color: PALETTE.gold }}>
              DOOM&apos;S ROYAL COURT
            </div>
            <div style={{ fontFamily: FONT_DISPLAY, fontSize: 54, fontWeight: 700, color: PALETTE.textPrimary }}>
              GROWN FRANKLIN
            </div>
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

/* ============================================================================
 * BEAT 5.4 (f465..f688 | global f1960..f2183): Doom's Royal Court
 * "Sue Storm stands beside the throne in dark armor, Ben Grimm is black stone, and Reed Richards speaks as Doom's herald."
 * ============================================================================ */
export const P5Beat4DoomCourt: React.FC = () => {
  const frame = useCurrentFrame();

  const members = [
    {
      name: "SUE STORM",
      role: "STANDS BESIDE THE THRONE IN DARK ARMOR",
      img: "images/part5/sue_storm.jpg",
      accent: PALETTE.emeraldBright,
      revealAt: 4,
      tint: "linear-gradient(180deg, rgba(16, 20, 28, 0.35) 0%, rgba(6, 10, 14, 0.94) 100%)",
    },
    {
      name: "BEN GRIMM",
      role: "TRANSFORMED INTO BLACK STONE",
      img: "images/part5/ben_grimm.jpg",
      accent: PALETTE.amber,
      revealAt: 64,
      tint: "linear-gradient(180deg, rgba(10, 12, 16, 0.55) 0%, rgba(5, 7, 10, 0.96) 100%)",
    },
    {
      name: "REED RICHARDS",
      role: "SPEAKS AS DOOM'S HERALD",
      img: "images/part5/reed_richards.jpg",
      accent: PALETTE.crimsonBright,
      revealAt: 132,
      tint: "linear-gradient(180deg, rgba(18, 12, 16, 0.38) 0%, rgba(6, 10, 14, 0.94) 100%)",
    },
  ];

  return (
    <AbsoluteFill style={{ backgroundColor: PALETTE.bgDeep, overflow: "hidden" }}>
      <BlueprintGridBackdrop accent={PALETTE.emerald} opacity={0.12} />
      <VignetteOverlay strength={0.74} />

      <div
        style={{
          position: "absolute",
          inset: "74px 84px",
          display: "flex",
          flexDirection: "column",
          gap: 24,
        }}
      >
        <div
          style={{
            textAlign: "center",
            fontFamily: FONT_DISPLAY,
            fontSize: 60,
            fontWeight: 700,
            letterSpacing: "0.06em",
            color: PALETTE.textPrimary,
          }}
        >
          INSIDE <span style={{ color: PALETTE.emeraldBright }}>GOD EMPEROR DOOM&apos;S</span> COURT
        </div>

        <div
          style={{
            flex: 1,
            display: "grid",
            gridTemplateColumns: "1fr 1fr 1fr",
            gap: 28,
          }}
        >
          {members.map((m) => {
            const local = Math.max(0, frame - m.revealAt);
            const active = frame >= m.revealAt;
            const opacity = active
              ? interpolate(local, [0, 14], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })
              : 0.22;
            const slideY = active
              ? interpolate(local, [0, 18], [26, 0], {
                  extrapolateLeft: "clamp",
                  extrapolateRight: "clamp",
                  easing: Easing.bezier(0.16, 1, 0.3, 1),
                })
              : 26;
            const zoom = interpolate(frame, [0, 223], [1.01, 1.07], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            });

            return (
              <div
                key={m.name}
                style={{
                  position: "relative",
                  borderRadius: 12,
                  overflow: "hidden",
                  border: `2px solid ${active ? m.accent : PALETTE.borderSubtle}`,
                  boxShadow: active ? "0 18px 46px rgba(0,0,0,0.8)" : "none",
                  opacity,
                  transform: `translate3d(0px, ${slideY}px, 0px)`,
                }}
              >
                <Img
                  src={staticFile(m.img)}
                  style={{
                    width: "100%",
                    height: "100%",
                    objectFit: "cover",
                    objectPosition: "50% 20%",
                    willChange: "transform",
                    transform: `scale(${zoom}) translateZ(0)`,
                  }}
                />
                <AbsoluteFill style={{ background: m.tint }} />

                <div style={{ position: "absolute", left: 26, right: 26, bottom: 26 }}>
                  <div
                    style={{
                      fontFamily: FONT_DISPLAY,
                      fontSize: 48,
                      fontWeight: 700,
                      color: PALETTE.textPrimary,
                    }}
                  >
                    {m.name}
                  </div>
                  <div
                    style={{
                      marginTop: 8,
                      fontFamily: FONT_MONO,
                      fontSize: 18,
                      fontWeight: 700,
                      color: m.accent,
                      lineHeight: 1.35,
                    }}
                  >
                    {m.role}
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
 * BEAT 5.5 (f688..f770 | global f2183..f2265): Beneath the Fortress
 * "Yet beneath the fortress sits a frozen vault."
 * ============================================================================ */
export const P5Beat5BeneathFortress: React.FC = () => {
  const frame = useCurrentFrame();
  const zoom = interpolate(frame, [0, 82], [1.02, 1.1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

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
            "linear-gradient(180deg, rgba(5,10,14,0.35) 0%, rgba(5,10,14,0.18) 50%, rgba(5,10,14,0.9) 100%)",
        }}
      />
      <VignetteOverlay strength={0.7} />

      <div
        style={{
          position: "absolute",
          left: 84,
          bottom: 92,
          opacity: interpolate(frame, [4, 16], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
          transform: `translate3d(0px, ${interpolate(frame, [4, 18], [24, 0], {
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
            fontWeight: 700,
            letterSpacing: "0.18em",
            color: "#2dd4bf",
            marginBottom: 8,
          }}
        >
          CASTLE DOOM // SUB-LEVEL CHAMBER
        </div>
        <div
          style={{
            fontFamily: FONT_DISPLAY,
            fontSize: 82,
            fontWeight: 700,
            lineHeight: 0.98,
            color: PALETTE.textPrimary,
            textShadow: "0 10px 30px rgba(0,0,0,0.92)",
          }}
        >
          BENEATH THE <span style={{ color: "#2dd4bf" }}>FORTRESS</span>
        </div>
      </div>
    </AbsoluteFill>
  );
};

/* ============================================================================
 * BEAT 5.6A (f770..f975 | global f2265..f2470): Six Captives Are Alive
 * "Scarlet Witch, Doctor Strange, Spider-Man, Hulk, Captain Marvel, and Monica Rambeau aren't dead."
 * ============================================================================ */
export const P5Beat6aCaptiveRoster: React.FC = () => {
  const frame = useCurrentFrame();
  const zoom = interpolate(frame, [0, 205], [1.01, 1.07], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Matches exact timing of each spoken name within f770..f975
  const captives = [
    { name: "SCARLET WITCH", img: "images/captives/scarlet_witch.jpg", at: 2 },
    { name: "DOCTOR STRANGE", img: "images/captives/doctor_strange.jpg", at: 28 },
    { name: "SPIDER-MAN", img: "images/captives/spider_man.jpg", at: 54 },
    { name: "HULK", img: "images/captives/hulk.jpg", at: 78 },
    { name: "CAPTAIN MARVEL", img: "images/captives/captain_marvel.jpg", at: 102 },
    { name: "MONICA RAMBEAU", img: "images/captives/monica_rambeau.jpg", at: 128 },
  ];

  const aliveBanner = frame >= 158;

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
            "radial-gradient(circle at 50% 50%, rgba(8, 38, 42, 0.38) 0%, rgba(5, 10, 14, 0.88) 100%)",
        }}
      />
      <VignetteOverlay strength={0.68} />

      <div
        style={{
          position: "absolute",
          inset: "68px 84px 72px 84px",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          gap: 22,
        }}
      >
        <div
          style={{
            textAlign: "center",
            fontFamily: FONT_DISPLAY,
            fontSize: 62,
            fontWeight: 700,
            letterSpacing: "0.06em",
            color: PALETTE.textPrimary,
            textShadow: "0 6px 28px rgba(0, 212, 180, 0.45)",
          }}
        >
          {aliveBanner ? (
            <>
              STASIS PRISONERS // <span style={{ color: "#2dd4bf" }}>NOT DEAD — ALIVE</span>
            </>
          ) : (
            <>
              ARCANE CONTAINMENT // <span style={{ color: "#2dd4bf" }}>6 CAPTIVES</span>
            </>
          )}
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr 1fr",
            gap: 24,
            flex: 1,
          }}
        >
          {captives.map((c) => {
            const lit = frame >= c.at;
            const local = Math.max(0, frame - c.at);
            return (
              <div
                key={c.name}
                style={{
                  position: "relative",
                  overflow: "hidden",
                  borderRadius: 12,
                  border: `2px solid ${lit ? "#2dd4bf" : "rgba(45, 212, 191, 0.28)"}`,
                  boxShadow: lit
                    ? "0 0 32px rgba(45, 212, 191, 0.42), inset 0 0 28px rgba(16, 185, 129, 0.45)"
                    : "none",
                  backgroundColor: "rgba(6, 18, 22, 0.88)",
                  opacity: lit
                    ? interpolate(local, [0, 10], [0.4, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })
                    : 0.28,
                }}
              >
                <Img
                  src={staticFile(c.img)}
                  style={{
                    width: "100%",
                    height: "100%",
                    objectFit: "cover",
                    objectPosition: "50% 24%",
                    opacity: 0.92,
                  }}
                />
                <AbsoluteFill
                  style={{
                    background:
                      "radial-gradient(circle at 50% 45%, rgba(45, 212, 191, 0.08) 35%, rgba(13, 148, 136, 0.5) 100%)",
                    pointerEvents: "none",
                  }}
                />
                <AbsoluteFill
                  style={{
                    background:
                      "linear-gradient(180deg, rgba(4,14,18,0) 45%, rgba(4,14,18,0.94) 100%)",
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
                      color: aliveBanner ? PALETTE.emeraldBright : "#5eead4",
                      padding: "4px 10px",
                      backgroundColor: "rgba(6, 40, 38, 0.9)",
                      border: "1px solid #2dd4bf",
                    }}
                  >
                    {aliveBanner ? "ALIVE" : "SEALED"}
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
 * BEAT 5.6B (f975..f1138 | global f2470..f2633): Power Batteries for Battleworld
 * "Doom kept them alive on ice, draining their power like batteries to hold Battleworld together."
 * ============================================================================ */
export const P5Beat6bPowerSiphon: React.FC = () => {
  const frame = useCurrentFrame();
  const zoom = interpolate(frame, [0, 163], [1.02, 1.09], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const batteries = [
    { name: "WANDA MAXIMOFF", energy: "CHAOS MAGIC", pct: 98 },
    { name: "DOCTOR STRANGE", energy: "ELDRITCH ARTS", pct: 92 },
    { name: "CAPTAIN MARVEL", energy: "COSMIC BINARY", pct: 95 },
    { name: "MONICA RAMBEAU", energy: "SPECTRUM RIFT", pct: 89 },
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
            "linear-gradient(90deg, rgba(6,10,16,0.92) 0%, rgba(6,10,16,0.65) 54%, rgba(6,10,16,0.25) 100%)",
        }}
      />
      <VignetteOverlay strength={0.68} />

      <div
        style={{
          position: "absolute",
          left: 84,
          top: 110,
          bottom: 110,
          width: 780,
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          gap: 24,
        }}
      >
        <div
          style={{
            fontFamily: FONT_MONO,
            fontSize: 22,
            fontWeight: 700,
            letterSpacing: "0.18em",
            color: "#2dd4bf",
          }}
        >
          ARCANE STASIS SIPHON
        </div>
        <div
          style={{
            fontFamily: FONT_DISPLAY,
            fontSize: 70,
            fontWeight: 700,
            lineHeight: 0.98,
            color: PALETTE.textPrimary,
          }}
        >
          HOLDING <span style={{ color: "#2dd4bf" }}>BATTLEWORLD</span> TOGETHER
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 18, marginTop: 10 }}>
          {batteries.map((b, i) => {
            const fill = interpolate(frame, [i * 10, i * 10 + 36], [10, b.pct], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
              easing: Easing.bezier(0.16, 1, 0.3, 1),
            });
            return (
              <div
                key={b.name}
                style={{
                  backgroundColor: "rgba(8, 15, 22, 0.9)",
                  border: "1px solid rgba(45, 212, 191, 0.45)",
                  padding: "16px 22px",
                  borderRadius: 10,
                }}
              >
                <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 10 }}>
                  <span style={{ fontFamily: FONT_DISPLAY, fontSize: 30, color: PALETTE.textPrimary }}>
                    {b.name}
                  </span>
                  <span style={{ fontFamily: FONT_MONO, fontSize: 18, fontWeight: 700, color: "#5eead4" }}>
                    {b.energy} // {Math.round(fill)}%
                  </span>
                </div>
                <div style={{ height: 10, backgroundColor: "rgba(15, 23, 42, 0.9)", borderRadius: 999 }}>
                  <div
                    style={{
                      height: "100%",
                      width: `${fill}%`,
                      borderRadius: 999,
                      background: "linear-gradient(90deg, #0d9488 0%, #2dd4bf 60%, #a7f3d0 100%)",
                    }}
                  />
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
 * BEAT 5.7 (f1138..f1384 | global f2633..f2879): December Leaked Call Sheet
 * "In December, Sebastian Stan's stunt double accidentally leaked a call sheet pairing twenty-one-year-old Noah Jupe with one name. Franklin."
 * ============================================================================ */
export const P5Beat7LeakedCallSheet: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // "Franklin." hits at global f2852 -> local f219 within beat (f1138+219 = f1357)
  const isFranklinReveal = frame >= 200;

  return (
    <AbsoluteFill style={{ backgroundColor: PALETTE.bgDeep, overflow: "hidden" }}>
      <BlueprintGridBackdrop accent={PALETTE.cyan} opacity={0.14} />
      <VignetteOverlay strength={0.72} />

      <div
        style={{
          position: "absolute",
          inset: "88px 96px",
          display: "grid",
          gridTemplateColumns: "520px 1fr",
          gap: 48,
          alignItems: "center",
        }}
      >
        {/* Left: Real Portrait of Noah Jupe (21) */}
        <div
          style={{
            position: "relative",
            height: "100%",
            borderRadius: 14,
            overflow: "hidden",
            border: `2px solid ${isFranklinReveal ? PALETTE.gold : PALETTE.cyan}`,
            boxShadow: "0 24px 60px rgba(0,0,0,0.75)",
          }}
        >
          <Img
            src={staticFile("images/part5/noah_jupe.jpg")}
            style={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
              objectPosition: "50% 15%",
              willChange: "transform",
              transform: `scale(${interpolate(frame, [0, 246], [1.01, 1.07], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
              })}) translateZ(0)`,
            }}
          />
          <AbsoluteFill
            style={{
              background: "linear-gradient(180deg, rgba(6,10,14,0) 55%, rgba(6,10,14,0.94) 100%)",
            }}
          />
          <div style={{ position: "absolute", left: 28, right: 28, bottom: 26 }}>
            <div style={{ fontFamily: FONT_MONO, fontSize: 18, fontWeight: 700, color: PALETTE.cyan }}>
              CAST // AGE 21
            </div>
            <div style={{ fontFamily: FONT_DISPLAY, fontSize: 54, fontWeight: 700, color: PALETTE.textPrimary }}>
              NOAH JUPE
            </div>
          </div>
        </div>

        {/* Right: Forensic Call Sheet Document */}
        <div
          style={{
            backgroundColor: "rgba(9, 14, 22, 0.94)",
            border: `2px solid ${isFranklinReveal ? PALETTE.gold : PALETTE.borderSubtle}`,
            borderRadius: 14,
            padding: "44px 48px",
            boxShadow: isFranklinReveal
              ? "0 0 48px rgba(251, 191, 36, 0.28)"
              : "0 22px 50px rgba(0,0,0,0.75)",
            display: "flex",
            flexDirection: "column",
            gap: 28,
          }}
        >
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <div style={{ fontFamily: FONT_MONO, fontSize: 20, fontWeight: 700, color: PALETTE.crimsonBright }}>
              DECEMBER SET LEAK // DELETED STORY
            </div>
            <div style={{ fontFamily: FONT_MONO, fontSize: 18, color: PALETTE.textMuted }}>
              SOURCE: STUNT CALL SHEET
            </div>
          </div>

          <div
            style={{
              borderTop: "1px solid rgba(148, 163, 184, 0.22)",
              borderBottom: "1px solid rgba(148, 163, 184, 0.22)",
              padding: "24px 0",
              display: "flex",
              flexDirection: "column",
              gap: 18,
            }}
          >
            <div style={{ display: "flex", justifyContent: "space-between", fontFamily: FONT_MONO, fontSize: 24 }}>
              <span style={{ color: PALETTE.textMuted }}>PRODUCTION:</span>
              <span style={{ color: PALETTE.textPrimary, fontWeight: 700 }}>AVENGERS: SECRET WARS</span>
            </div>
            <div style={{ display: "flex", justifyContent: "space-between", fontFamily: FONT_MONO, fontSize: 24 }}>
              <span style={{ color: PALETTE.textMuted }}>ACTOR PAIRING:</span>
              <span style={{ color: PALETTE.cyan, fontWeight: 700 }}>NOAH JUPE (21)</span>
            </div>
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
            <div style={{ fontFamily: FONT_MONO, fontSize: 20, color: PALETTE.gold, fontWeight: 700 }}>
              LISTED CHARACTER NAME:
            </div>
            <div
              style={{
                fontFamily: FONT_DISPLAY,
                fontSize: 112,
                fontWeight: 700,
                lineHeight: 0.95,
                letterSpacing: "0.06em",
                color: isFranklinReveal ? PALETTE.gold : "rgba(148, 163, 184, 0.18)",
                transform: isFranklinReveal
                  ? `scale(${interpolate(frame, [200, 218], [0.9, 1], {
                      extrapolateLeft: "clamp",
                      extrapolateRight: "clamp",
                      easing: Easing.spring({ damping: 14, stiffness: 220 }),
                    })}) translateZ(0)`
                  : "none",
              }}
            >
              {isFranklinReveal ? "FRANKLIN" : "REDACTED"}
            </div>
          </div>

          {isFranklinReveal && (
            <KineticStamp
              text="CONFIRMED AGED-UP REED/STORM HEIR?"
              color={PALETTE.emeraldBright}
              delayFrames={Math.round(0.1 * fps)}
              rotateDeg={-1}
            />
          )}
        </div>
      </div>
    </AbsoluteFill>
  );
};

/* ============================================================================
 * BEAT 5.8 (f1384..f1546 | global f2879..f3041): Joe Russo on Wanda
 * "Joe Russo also confirmed Doom collected those heroes for a reason, calling Wanda pivotal..."
 * ============================================================================ */
export const P5Beat8RussoWanda: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const wandaHighlight = frame >= 92;

  return (
    <AbsoluteFill style={{ backgroundColor: PALETTE.bgDeep, overflow: "hidden" }}>
      <BlueprintGridBackdrop accent={PALETTE.crimsonBright} opacity={0.12} />
      <VignetteOverlay strength={0.74} />

      <div
        style={{
          position: "absolute",
          inset: "84px 92px",
          display: "grid",
          gridTemplateColumns: "1.1fr 0.9fr",
          gap: 36,
          alignItems: "stretch",
        }}
      >
        {/* Left: Russo Brothers + Doom Still + Quote */}
        <div
          style={{
            position: "relative",
            borderRadius: 14,
            overflow: "hidden",
            border: `2px solid ${PALETTE.gold}`,
            boxShadow: "0 22px 54px rgba(0,0,0,0.75)",
          }}
        >
          <Img
            src={staticFile("images/part5/russos_doom.jpg")}
            style={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
              willChange: "transform",
              transform: `scale(${interpolate(frame, [0, 162], [1.01, 1.07], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
              })}) translateZ(0)`,
            }}
          />
          <AbsoluteFill
            style={{
              background: "linear-gradient(180deg, rgba(6,10,14,0.12) 40%, rgba(6,10,14,0.94) 100%)",
            }}
          />
          <div style={{ position: "absolute", left: 32, right: 32, bottom: 28 }}>
            <div style={{ fontFamily: FONT_MONO, fontSize: 20, fontWeight: 700, color: PALETTE.gold }}>
              JOE RUSSO // DIRECTOR CONFIRMATION
            </div>
            <div
              style={{
                marginTop: 8,
                fontFamily: FONT_DISPLAY,
                fontSize: 48,
                fontWeight: 700,
                lineHeight: 1.05,
                color: PALETTE.textPrimary,
              }}
            >
              &ldquo;COLLECTED FOR A REASON&rdquo;
            </div>
          </div>
        </div>

        {/* Right: Scarlet Witch — PIVOTAL */}
        <div
          style={{
            position: "relative",
            borderRadius: 14,
            overflow: "hidden",
            border: `2px solid ${wandaHighlight ? PALETTE.crimsonBright : PALETTE.borderSubtle}`,
            boxShadow: wandaHighlight ? "0 0 42px rgba(239, 68, 68, 0.35)" : "0 18px 40px rgba(0,0,0,0.7)",
            opacity: interpolate(frame, [12, 28], [0.55, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            }),
          }}
        >
          <Img
            src={staticFile("images/captives/scarlet_witch.jpg")}
            style={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
              objectPosition: "50% 25%",
              willChange: "transform",
              transform: `scale(${interpolate(frame, [0, 162], [1.02, 1.09], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
              })}) translateZ(0)`,
            }}
          />
          <AbsoluteFill
            style={{
              background: "linear-gradient(180deg, rgba(6,10,14,0.15) 40%, rgba(16,6,8,0.94) 100%)",
            }}
          />
          <div style={{ position: "absolute", left: 32, right: 32, bottom: 28 }}>
            <div style={{ fontFamily: FONT_DISPLAY, fontSize: 56, fontWeight: 700, color: PALETTE.textPrimary }}>
              SCARLET WITCH
            </div>
            <div style={{ marginTop: 12 }}>
              <KineticStamp
                text="CALLED: PIVOTAL"
                color={PALETTE.crimsonBright}
                delayFrames={Math.round(2.8 * fps)}
                rotateDeg={-2}
              />
            </div>
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

/* ============================================================================
 * BEAT 5.9 (f1546..f1780 | global f3041..f3275): Kevin Feige's 2028 Reset
 * "...while Kevin Feige promised Secret Wars resets the MCU into one universe for 2028's X-Men, Ghost Rider, and Black Panther 3."
 * ============================================================================ */
export const P5Beat9FeigeResetSlate: React.FC = () => {
  const frame = useCurrentFrame();

  const slate = [
    {
      title: "X-MEN",
      date: "MAY 5, 2028",
      img: "images/part5/xmen_2028.jpg",
      accent: PALETTE.crimsonBright,
      at: 96,
    },
    {
      title: "GHOST RIDER",
      date: "JULY 28, 2028",
      img: "images/part5/ghostrider_2028.jpg",
      accent: PALETTE.amber,
      at: 132,
    },
    {
      title: "BLACK PANTHER 3",
      date: "DEC 15, 2028",
      img: "images/part5/blackpanther_2028.jpg",
      accent: PALETTE.cyan,
      at: 168,
    },
  ];

  return (
    <AbsoluteFill style={{ backgroundColor: PALETTE.bgDeep, overflow: "hidden" }}>
      <BlueprintGridBackdrop accent={PALETTE.gold} opacity={0.14} />
      <VignetteOverlay strength={0.72} />

      <div
        style={{
          position: "absolute",
          inset: "68px 84px 74px 84px",
          display: "flex",
          flexDirection: "column",
          gap: 32,
        }}
      >
        {/* Top Banner: Kevin Feige Portrait + Reset Statement */}
        <div
          style={{
            display: "flex",
            flexDirection: "row",
            alignItems: "center",
            gap: 36,
            padding: "24px 32px",
            backgroundColor: "rgba(10, 16, 26, 0.92)",
            border: `2px solid ${PALETTE.gold}`,
            borderRadius: 14,
          }}
        >
          <div
            style={{
              width: 170,
              height: 170,
              borderRadius: 12,
              overflow: "hidden",
              border: `2px solid ${PALETTE.gold}`,
              flexShrink: 0,
            }}
          >
            <Img
              src={staticFile("images/part5/kevin_feige.jpg")}
              style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "50% 15%" }}
            />
          </div>
          <div>
            <div style={{ fontFamily: FONT_MONO, fontSize: 20, fontWeight: 700, color: PALETTE.gold, letterSpacing: "0.14em" }}>
              KEVIN FEIGE // MCU RESET CONFIRMED
            </div>
            <div
              style={{
                marginTop: 6,
                fontFamily: FONT_DISPLAY,
                fontSize: 64,
                fontWeight: 700,
                lineHeight: 1.0,
                color: PALETTE.textPrimary,
              }}
            >
              ONE SIMPLIFIED UNIVERSE FOR <span style={{ color: PALETTE.cyan }}>2028</span>
            </div>
          </div>
        </div>

        {/* Bottom 3 Real 2028 Slate Cards */}
        <div
          style={{
            flex: 1,
            display: "grid",
            gridTemplateColumns: "1fr 1fr 1fr",
            gap: 28,
          }}
        >
          {slate.map((s) => {
            const active = frame >= s.at;
            const local = Math.max(0, frame - s.at);
            return (
              <div
                key={s.title}
                style={{
                  position: "relative",
                  borderRadius: 14,
                  overflow: "hidden",
                  border: `2px solid ${active ? s.accent : PALETTE.borderSubtle}`,
                  boxShadow: active ? "0 18px 44px rgba(0,0,0,0.8)" : "none",
                  opacity: active
                    ? interpolate(local, [0, 12], [0.25, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })
                    : 0.2,
                  transform: active
                    ? `translate3d(0px, ${interpolate(local, [0, 16], [22, 0], {
                        extrapolateLeft: "clamp",
                        extrapolateRight: "clamp",
                        easing: Easing.bezier(0.16, 1, 0.3, 1),
                      })}px, 0px)`
                    : "translate3d(0px, 16px, 0px)",
                }}
              >
                <Img
                  src={staticFile(s.img)}
                  style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "50% 25%" }}
                />
                <AbsoluteFill
                  style={{
                    background: "linear-gradient(180deg, rgba(6,10,14,0.12) 35%, rgba(6,10,14,0.94) 100%)",
                  }}
                />
                <div style={{ position: "absolute", left: 26, right: 26, bottom: 24 }}>
                  <div style={{ fontFamily: FONT_MONO, fontSize: 18, fontWeight: 700, color: s.accent }}>
                    {s.date}
                  </div>
                  <div style={{ fontFamily: FONT_DISPLAY, fontSize: 48, fontWeight: 700, color: PALETTE.textPrimary }}>
                    {s.title}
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
 * BEAT 5.10A (f1780..f1895 | global f3275..f3390): Inside Rebellion
 * "If Strange works inside as a double agent while Vision awakens Wanda..."
 * ============================================================================ */
export const P5Beat10aInsideRebellion: React.FC = () => {
  const frame = useCurrentFrame();
  const visionActive = frame >= 48;

  return (
    <AbsoluteFill style={{ backgroundColor: PALETTE.bgDeep, overflow: "hidden" }}>
      <BlueprintGridBackdrop accent={PALETTE.emeraldBright} opacity={0.14} />
      <VignetteOverlay strength={0.72} />

      <div
        style={{
          position: "absolute",
          inset: "84px 88px",
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: 36,
        }}
      >
        {/* Left: Doctor Strange Double Agent */}
        <div
          style={{
            position: "relative",
            borderRadius: 14,
            overflow: "hidden",
            border: `2px solid ${PALETTE.cyan}`,
            boxShadow: "0 20px 50px rgba(0,0,0,0.75)",
          }}
        >
          <Img
            src={staticFile("images/captives/doctor_strange.jpg")}
            style={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
              objectPosition: "50% 20%",
              willChange: "transform",
              transform: `scale(${interpolate(frame, [0, 115], [1.01, 1.07], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
              })}) translateZ(0)`,
            }}
          />
          <AbsoluteFill
            style={{ background: "linear-gradient(180deg, rgba(6,10,14,0.12) 45%, rgba(6,10,14,0.95) 100%)" }}
          />
          <div style={{ position: "absolute", left: 32, right: 32, bottom: 28 }}>
            <div style={{ fontFamily: FONT_MONO, fontSize: 20, fontWeight: 700, color: PALETTE.cyan }}>
              UNDERCOVER INSIDE CASTLE DOOM
            </div>
            <div style={{ fontFamily: FONT_DISPLAY, fontSize: 54, fontWeight: 700, color: PALETTE.textPrimary }}>
              STRANGE: DOUBLE AGENT
            </div>
          </div>
        </div>

        {/* Right: Vision Awakens Wanda */}
        <div
          style={{
            position: "relative",
            borderRadius: 14,
            overflow: "hidden",
            border: `2px solid ${visionActive ? PALETTE.crimsonBright : PALETTE.borderSubtle}`,
            boxShadow: visionActive ? "0 0 38px rgba(239, 68, 68, 0.35)" : "none",
            opacity: visionActive
              ? interpolate(frame, [48, 62], [0.4, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })
              : 0.35,
          }}
        >
          <Img
            src={staticFile("images/part5/vision.jpg")}
            style={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
              objectPosition: "50% 20%",
              willChange: "transform",
              transform: `scale(${interpolate(frame, [0, 115], [1.01, 1.07], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
              })}) translateZ(0)`,
            }}
          />
          <AbsoluteFill
            style={{ background: "linear-gradient(180deg, rgba(6,10,14,0.12) 45%, rgba(16,6,8,0.95) 100%)" }}
          />
          <div style={{ position: "absolute", left: 32, right: 32, bottom: 28 }}>
            <div style={{ fontFamily: FONT_MONO, fontSize: 20, fontWeight: 700, color: PALETTE.crimsonBright }}>
              BREAKING THE MIND-WIPE
            </div>
            <div style={{ fontFamily: FONT_DISPLAY, fontSize: 54, fontWeight: 700, color: PALETTE.textPrimary }}>
              VISION AWAKENS WANDA
            </div>
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

/* ============================================================================
 * BEAT 5.10B (f1895..f2010 | global f3390..f3505): Shatter Battleworld -> New Earth
 * "Franklin and Scarlet Witch could shatter Battleworld to build that new Earth."
 * ============================================================================ */
export const P5Beat10bShatterBattleworld: React.FC = () => {
  const frame = useCurrentFrame();
  const zoom = interpolate(frame, [0, 115], [1.01, 1.09], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill style={{ backgroundColor: PALETTE.bgDeep, overflow: "hidden" }}>
      <Img
        src={staticFile("images/part5_new_earth_reset.jpg")}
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
            "linear-gradient(180deg, rgba(6,10,14,0.4) 0%, rgba(6,10,14,0.08) 45%, rgba(6,10,14,0.92) 100%)",
        }}
      />
      <VignetteOverlay strength={0.68} />

      {/* Dual Architects Flanking Badges */}
      <div
        style={{
          position: "absolute",
          left: 84,
          right: 84,
          bottom: 74,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: 32,
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 18,
            padding: "14px 22px",
            backgroundColor: "rgba(8, 13, 20, 0.9)",
            border: `2px solid ${PALETTE.gold}`,
            borderRadius: 12,
          }}
        >
          <Img
            src={staticFile("images/part5/noah_jupe.jpg")}
            style={{ width: 84, height: 84, borderRadius: 10, objectFit: "cover", objectPosition: "50% 15%" }}
          />
          <div>
            <div style={{ fontFamily: FONT_MONO, fontSize: 16, fontWeight: 700, color: PALETTE.gold }}>
              POWER COSMIC
            </div>
            <div style={{ fontFamily: FONT_DISPLAY, fontSize: 36, color: PALETTE.textPrimary }}>FRANKLIN</div>
          </div>
        </div>

        <div style={{ textAlign: "center" }}>
          <div style={{ fontFamily: FONT_MONO, fontSize: 20, fontWeight: 700, color: PALETTE.emeraldBright }}>
            UNIVERSE REBORN
          </div>
          <div style={{ fontFamily: FONT_DISPLAY, fontSize: 64, fontWeight: 700, color: PALETTE.textPrimary }}>
            SHATTER <span style={{ color: PALETTE.gold }}>BATTLEWORLD</span>
          </div>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 18,
            padding: "14px 22px",
            backgroundColor: "rgba(8, 13, 20, 0.9)",
            border: `2px solid ${PALETTE.crimsonBright}`,
            borderRadius: 12,
          }}
        >
          <div style={{ textAlign: "right" }}>
            <div style={{ fontFamily: FONT_MONO, fontSize: 16, fontWeight: 700, color: PALETTE.crimsonBright }}>
              CHAOS MAGIC
            </div>
            <div style={{ fontFamily: FONT_DISPLAY, fontSize: 36, color: PALETTE.textPrimary }}>SCARLET WITCH</div>
          </div>
          <Img
            src={staticFile("images/captives/scarlet_witch.jpg")}
            style={{ width: 84, height: 84, borderRadius: 10, objectFit: "cover", objectPosition: "50% 20%" }}
          />
        </div>
      </div>
    </AbsoluteFill>
  );
};

/* ============================================================================
 * BEAT 5.11 (f2010..f2159 | global f3505..f3654): The Catch
 * "The catch? Noah Jupe might be an alternate-universe Franklin—skipping the time jump altogether."
 * ============================================================================ */
export const P5Beat11TheCatch: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const altReveal = frame >= 26;

  return (
    <AbsoluteFill style={{ backgroundColor: PALETTE.bgDeep, overflow: "hidden" }}>
      <BlueprintGridBackdrop accent={PALETTE.crimsonBright} opacity={0.14} />
      <RisingEmbers colorMode="amber" />
      <VignetteOverlay strength={0.74} />

      <div
        style={{
          position: "absolute",
          inset: "88px 104px",
          display: "grid",
          gridTemplateColumns: "1fr 480px",
          gap: 44,
          alignItems: "center",
        }}
      >
        <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-start", gap: 28 }}>
          <KineticStamp text="THE CATCH?" color={PALETTE.crimsonBright} delayFrames={0} rotateDeg={-2} />

          <div
            style={{
              width: "100%",
              display: "flex",
              flexDirection: "column",
              gap: 20,
              opacity: altReveal
                ? interpolate(frame, [26, 40], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })
                : 0,
              transform: `translate3d(0px, ${
                altReveal
                  ? interpolate(frame, [26, 44], [24, 0], {
                      extrapolateLeft: "clamp",
                      extrapolateRight: "clamp",
                      easing: Easing.bezier(0.16, 1, 0.3, 1),
                    })
                  : 24
              }px, 0px)`,
            }}
          >
            <div
              style={{
                padding: "22px 28px",
                backgroundColor: "rgba(15, 23, 42, 0.72)",
                border: "1px solid rgba(148, 163, 184, 0.25)",
                borderRadius: 12,
                textDecoration: "line-through",
                color: PALETTE.textMuted,
                fontFamily: FONT_DISPLAY,
                fontSize: 40,
              }}
            >
              OPTION A: +10 YEAR BATTLEWORLD TIME JUMP
            </div>

            <div
              style={{
                padding: "28px 32px",
                backgroundColor: "rgba(127, 29, 29, 0.36)",
                border: `2px solid ${PALETTE.crimsonBright}`,
                borderRadius: 12,
                boxShadow: "0 0 38px rgba(239, 68, 68, 0.28)",
              }}
            >
              <div style={{ fontFamily: FONT_MONO, fontSize: 18, fontWeight: 700, color: PALETTE.gold }}>
                OPTION B // NO TIME JUMP NEEDED
              </div>
              <div
                style={{
                  marginTop: 8,
                  fontFamily: FONT_DISPLAY,
                  fontSize: 52,
                  fontWeight: 700,
                  lineHeight: 1.04,
                  color: PALETTE.textPrimary,
                }}
              >
                ALTERNATE-UNIVERSE <span style={{ color: PALETTE.crimsonBright }}>FRANKLIN</span>
              </div>
              <div style={{ marginTop: 10, fontFamily: FONT_SANS, fontSize: 24, color: PALETTE.textMuted }}>
                Another Earth&apos;s grown-up Franklin Richards skips the decade jump completely.
              </div>
            </div>
          </div>
        </div>

        {/* Right: Noah Jupe */}
        <div
          style={{
            position: "relative",
            height: "100%",
            borderRadius: 14,
            overflow: "hidden",
            border: `2px solid ${PALETTE.crimsonBright}`,
            opacity: interpolate(frame, [0, Math.round(0.4 * fps)], [0.4, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            }),
          }}
        >
          <Img
            src={staticFile("images/part5/noah_jupe.jpg")}
            style={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
              objectPosition: "50% 15%",
            }}
          />
          <AbsoluteFill
            style={{ background: "linear-gradient(180deg, rgba(6,10,14,0) 55%, rgba(20,6,8,0.94) 100%)" }}
          />
          <div style={{ position: "absolute", left: 26, right: 26, bottom: 24 }}>
            <div style={{ fontFamily: FONT_MONO, fontSize: 18, fontWeight: 700, color: PALETTE.crimsonBright }}>
              VARIANT OR TIME-SKIPPED?
            </div>
            <div style={{ fontFamily: FONT_DISPLAY, fontSize: 48, color: PALETTE.textPrimary }}>NOAH JUPE</div>
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};
