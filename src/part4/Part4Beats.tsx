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

/* Shared clean Yggdrasil TVA Metallic Keycard prop */
const TvaYggdrasilCard: React.FC<{ subtitle: string; badge: string }> = ({ subtitle, badge }) => (
  <div
    style={{
      background:
        "linear-gradient(135deg, rgba(34, 24, 14, 0.96) 0%, rgba(16, 22, 20, 0.96) 58%, rgba(28, 20, 12, 0.96) 100%)",
      border: `2px solid ${PALETTE.gold}`,
      borderRadius: 16,
      padding: "36px 40px",
      boxShadow: "0 24px 60px rgba(0,0,0,0.85), inset 0 0 36px rgba(251, 191, 36, 0.14)",
      display: "flex",
      flexDirection: "column",
      gap: 24,
    }}
  >
    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
      <div style={{ fontFamily: FONT_MONO, fontSize: 18, fontWeight: 700, color: PALETTE.gold, letterSpacing: "0.18em" }}>
        TIME VARIANCE AUTHORITY
      </div>
      <div
        style={{
          fontFamily: FONT_MONO,
          fontSize: 16,
          fontWeight: 700,
          color: PALETTE.emeraldBright,
          padding: "5px 12px",
          border: `1px solid ${PALETTE.emeraldBright}`,
          borderRadius: 6,
          backgroundColor: "rgba(6, 78, 59, 0.45)",
        }}
      >
        {badge}
      </div>
    </div>

    {/* Clean Engraved Yggdrasil Branching Tree Emblem */}
    <div
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "18px 0",
        borderTop: "1px solid rgba(251, 191, 36, 0.25)",
        borderBottom: "1px solid rgba(251, 191, 36, 0.25)",
      }}
    >
      <svg width="168" height="168" viewBox="0 0 120 120">
        <defs>
          <radialGradient id="tva-tree-glow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#34d399" stopOpacity="0.4" />
            <stop offset="100%" stopColor="#34d399" stopOpacity="0" />
          </radialGradient>
        </defs>
        <circle cx="60" cy="60" r="56" fill="url(#tva-tree-glow)" stroke="#fbbf24" strokeWidth="2.5" />
        {/* Trunk & Yggdrasil Branches */}
        <path
          d="M60 100 L60 22 M60 66 C44 58, 36 46, 26 36 M60 62 C76 54, 84 44, 94 34 M60 48 C48 40, 44 30, 38 20 M60 46 C72 38, 76 28, 82 18 M60 80 C45 84, 34 90, 26 98 M60 80 C75 84, 86 90, 94 98"
          fill="none"
          stroke="#34d399"
          strokeWidth="3.2"
          strokeLinecap="round"
        />
        <circle cx="60" cy="60" r="5" fill="#fbbf24" />
      </svg>
    </div>

    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end" }}>
      <div>
        <div style={{ fontFamily: FONT_MONO, fontSize: 16, color: PALETTE.textMuted }}>AUTHORIZATION SEAL</div>
        <div style={{ fontFamily: FONT_DISPLAY, fontSize: 42, fontWeight: 700, color: PALETTE.textPrimary }}>
          YGGDRASIL KEYCARD
        </div>
      </div>
      <div style={{ fontFamily: FONT_MONO, fontSize: 18, fontWeight: 700, color: PALETTE.gold }}>{subtitle}</div>
    </div>
  </div>
);

/* ============================================================================
 * BEAT 4.1 (f0..f80 | global f3654..f3734): #04 Title Card
 * "Number four. Loki's Time-Slipping Trap."
 * ============================================================================ */
export const P4Beat1TitleCard: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const zoom = interpolate(frame, [0, 80], [1.03, 1.09], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill style={{ backgroundColor: PALETTE.bgDeep, overflow: "hidden" }}>
      <BlueprintGridBackdrop accent={PALETTE.emeraldBright} opacity={0.14} />
      <Img
        src={staticFile("images/part4/loki_timeslip.jpg")}
        style={{
          width: "100%",
          height: "100%",
          objectFit: "cover",
          objectPosition: "50% 25%",
          willChange: "transform",
          transform: `scale(${zoom}) translateZ(0)`,
          opacity: 0.42,
        }}
      />
      <AbsoluteFill
        style={{
          background:
            "radial-gradient(circle at 50% 50%, rgba(16, 185, 129, 0.16) 0%, rgba(6, 10, 14, 0.88) 76%)",
        }}
      />
      <RisingEmbers colorMode="emerald" />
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
            color: PALETTE.emeraldBright,
            textShadow: "0 0 48px rgba(52, 211, 153, 0.35)",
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
          #04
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
            opacity: interpolate(frame, [Math.round(0.65 * fps), Math.round(1.05 * fps)], [0, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            }),
            transform: `translate3d(0px, ${interpolate(
              frame,
              [Math.round(0.65 * fps), Math.round(1.15 * fps)],
              [26, 0],
              { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.bezier(0.16, 1, 0.3, 1) },
            )}px, 0px)`,
          }}
        >
          LOKI&apos;S <span style={{ color: PALETTE.emeraldBright }}>TIME-SLIPPING</span>{" "}
          <span style={{ color: PALETTE.gold }}>TRAP</span>
        </div>
      </div>
    </AbsoluteFill>
  );
};

/* ============================================================================
 * BEAT 4.2 (f80..f248 | global f3734..f3902): Off-Screen Death Doubt
 * "How did the God of Stories—guarding every timeline—get killed off-screen? Maybe he didn't."
 * ============================================================================ */
export const P4Beat2OffScreenDeath: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const zoom = interpolate(frame, [0, 168], [1.01, 1.09], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const maybeReveal = frame >= 126;

  return (
    <AbsoluteFill style={{ backgroundColor: PALETTE.bgDeep, overflow: "hidden" }}>
      <Img
        src={staticFile("images/part4/loki_throne_s2.jpg")}
        style={{
          width: "100%",
          height: "100%",
          objectFit: "cover",
          objectPosition: "50% 18%",
          willChange: "transform",
          transform: `scale(${zoom}) translateZ(0)`,
        }}
      />
      <AbsoluteFill
        style={{
          background:
            "linear-gradient(180deg, rgba(6,10,14,0.32) 0%, rgba(6,10,14,0.16) 46%, rgba(6,10,14,0.92) 100%)",
        }}
      />
      <RisingEmbers colorMode="emerald" />
      <VignetteOverlay strength={0.72} />

      <div
        style={{
          position: "absolute",
          left: 84,
          right: 84,
          bottom: 84,
          display: "flex",
          flexDirection: "row",
          alignItems: "flex-end",
          justifyContent: "space-between",
          gap: 32,
        }}
      >
        <div>
          <div
            style={{
              fontFamily: FONT_MONO,
              fontSize: 22,
              fontWeight: 700,
              letterSpacing: "0.16em",
              color: PALETTE.emeraldBright,
              marginBottom: 8,
            }}
          >
            GOD OF STORIES // EVERY TIMELINE
          </div>
          <div
            style={{
              fontFamily: FONT_DISPLAY,
              fontSize: 76,
              fontWeight: 700,
              lineHeight: 0.98,
              color: PALETTE.textPrimary,
              textShadow: "0 10px 30px rgba(0,0,0,0.9)",
            }}
          >
            KILLED <span style={{ color: PALETTE.crimsonBright }}>OFF-SCREEN</span>?
          </div>
        </div>

        {maybeReveal && (
          <KineticStamp
            text="MAYBE HE DIDN'T."
            color={PALETTE.gold}
            delayFrames={Math.round(0.05 * fps)}
            rotateDeg={-2}
          />
        )}
      </div>
    </AbsoluteFill>
  );
};

/* ============================================================================
 * BEAT 4.3 (f248..f488 | global f3902..f4142): Strange Time Stone Parallel
 * "Just like Doctor Strange surrendered the Time Stone to Thanos... Loki may have engineered Doom's rise on purpose."
 * ============================================================================ */
export const P4Beat3StrangeParallel: React.FC = () => {
  const frame = useCurrentFrame();
  const lokiSideActive = frame >= 142;

  return (
    <AbsoluteFill style={{ backgroundColor: PALETTE.bgDeep, overflow: "hidden" }}>
      <BlueprintGridBackdrop accent={PALETTE.emeraldBright} opacity={0.14} />
      <VignetteOverlay strength={0.72} />

      <div
        style={{
          position: "absolute",
          inset: "74px 84px",
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: 36,
        }}
      >
        {/* Left: Doctor Strange & Thanos Precedent */}
        <div
          style={{
            position: "relative",
            borderRadius: 14,
            overflow: "hidden",
            border: `2px solid ${PALETTE.emeraldBright}`,
            boxShadow: "0 20px 50px rgba(0,0,0,0.75)",
            display: "flex",
            flexDirection: "column",
          }}
        >
          <div style={{ flex: 1, display: "grid", gridTemplateRows: "1fr 1fr" }}>
            <div style={{ position: "relative", overflow: "hidden" }}>
              <Img
                src={staticFile("images/captives/doctor_strange.jpg")}
                style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "50% 20%" }}
              />
            </div>
            <div style={{ position: "relative", overflow: "hidden" }}>
              <Img
                src={staticFile("images/part4/thanos_timestone.jpg")}
                style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "50% 25%" }}
              />
            </div>
          </div>
          <AbsoluteFill
            style={{ background: "linear-gradient(180deg, rgba(6,10,14,0.12) 48%, rgba(6,14,12,0.96) 100%)" }}
          />
          <div style={{ position: "absolute", left: 32, right: 32, bottom: 28 }}>
            <div style={{ fontFamily: FONT_MONO, fontSize: 19, fontWeight: 700, color: PALETTE.emeraldBright }}>
              INFINITY WAR // 14,000,605 FUTURES
            </div>
            <div style={{ fontFamily: FONT_DISPLAY, fontSize: 52, fontWeight: 700, color: PALETTE.textPrimary }}>
              SURRENDERED TO WIN
            </div>
          </div>
        </div>

        {/* Right: Loki & Doctor Doom */}
        <div
          style={{
            position: "relative",
            borderRadius: 14,
            overflow: "hidden",
            border: `2px solid ${lokiSideActive ? PALETTE.gold : PALETTE.borderSubtle}`,
            boxShadow: lokiSideActive ? "0 0 42px rgba(251, 191, 36, 0.25)" : "none",
            opacity: lokiSideActive
              ? interpolate(frame, [142, 160], [0.4, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })
              : 0.35,
            display: "flex",
            flexDirection: "column",
          }}
        >
          <div style={{ flex: 1, display: "grid", gridTemplateRows: "1fr 1fr" }}>
            <div style={{ position: "relative", overflow: "hidden" }}>
              <Img
                src={staticFile("images/cold_loki_real.jpg")}
                style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "50% 20%" }}
              />
            </div>
            <div style={{ position: "relative", overflow: "hidden" }}>
              <Img
                src={staticFile("images/cold_doom_real.jpg")}
                style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "50% 22%" }}
              />
            </div>
          </div>
          <AbsoluteFill
            style={{ background: "linear-gradient(180deg, rgba(6,10,14,0.12) 48%, rgba(14,12,6,0.96) 100%)" }}
          />
          <div style={{ position: "absolute", left: 32, right: 32, bottom: 28 }}>
            <div style={{ fontFamily: FONT_MONO, fontSize: 19, fontWeight: 700, color: PALETTE.gold }}>
              SECRET WARS // ENDGAME GAMBIT
            </div>
            <div style={{ fontFamily: FONT_DISPLAY, fontSize: 52, fontWeight: 700, color: PALETTE.textPrimary }}>
              ENGINEERED DOOM&apos;S RISE
            </div>
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

/* ============================================================================
 * BEAT 4.4 (f488..f668 | global f4142..f4322): Knocking on Steve's Door + TVA Card
 * "Think back to when Loki knocked on Steve Rogers' door. His TVA card already carried the Yggdrasil emblem."
 * ============================================================================ */
export const P4Beat4TvaYggdrasilCard: React.FC = () => {
  const frame = useCurrentFrame();
  const cardShow = frame >= 84;

  return (
    <AbsoluteFill style={{ backgroundColor: PALETTE.bgDeep, overflow: "hidden" }}>
      <BlueprintGridBackdrop accent={PALETTE.gold} opacity={0.14} />
      <VignetteOverlay strength={0.72} />

      <div
        style={{
          position: "absolute",
          inset: "88px 92px",
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: 44,
          alignItems: "center",
        }}
      >
        {/* Left: Loki knocking on Steve's door */}
        <div
          style={{
            position: "relative",
            height: "100%",
            borderRadius: 14,
            overflow: "hidden",
            border: `2px solid ${PALETTE.gold}`,
            boxShadow: "0 20px 50px rgba(0,0,0,0.75)",
          }}
        >
          <Img
            src={staticFile("images/part4/loki_door_doomsday.jpg")}
            style={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
              objectPosition: "50% 25%",
              willChange: "transform",
              transform: `scale(${interpolate(frame, [0, 180], [1.01, 1.07], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
              })}) translateZ(0)`,
            }}
          />
          <AbsoluteFill
            style={{ background: "linear-gradient(180deg, rgba(6,10,14,0) 52%, rgba(6,10,14,0.95) 100%)" }}
          />
          <div style={{ position: "absolute", left: 30, right: 30, bottom: 28 }}>
            <div style={{ fontFamily: FONT_MONO, fontSize: 19, fontWeight: 700, color: PALETTE.gold }}>
              AVENGERS: DOOMSDAY // OPENING CLUE
            </div>
            <div style={{ fontFamily: FONT_DISPLAY, fontSize: 52, fontWeight: 700, color: PALETTE.textPrimary }}>
              AT STEVE ROGERS&apos; DOOR
            </div>
          </div>
        </div>

        {/* Right: TVA Yggdrasil Keycard */}
        <div
          style={{
            opacity: cardShow
              ? interpolate(frame, [84, 100], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })
              : 0.25,
            transform: `translate3d(0px, ${
              cardShow
                ? interpolate(frame, [84, 104], [26, 0], {
                    extrapolateLeft: "clamp",
                    extrapolateRight: "clamp",
                    easing: Easing.bezier(0.16, 1, 0.3, 1),
                  })
                : 26
            }px, 0px)`,
          }}
        >
          <TvaYggdrasilCard badge="POST-SEASON 2 EMBLEM" subtitle="WORLD TREE SEAL" />
        </div>
      </div>
    </AbsoluteFill>
  );
};

/* ============================================================================
 * BEAT 4.5 (f668..f956 | global f4322..f4610): Rehearsed 100 Time-Loops
 * "He knew where Steve was standing, handed Peggy a plant, and told them both to sit—with the exact rehearsed rhythm from Loki Season 2, when he looped conversations a hundred times."
 * ============================================================================ */
export const P4Beat5RehearsedLoops: React.FC = () => {
  const frame = useCurrentFrame();

  const loops = Math.min(
    100,
    Math.max(
      1,
      Math.round(
        interpolate(frame, [160, 265], [1, 100], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
          easing: Easing.bezier(0.16, 1, 0.3, 1),
        }),
      ),
    ),
  );

  const cues = [
    { label: "01 // KNEW STEVE'S EXACT POSITION", at: 4 },
    { label: "02 // HANDED PEGGY A PLANT", at: 58 },
    { label: "03 // TOLD THEM BOTH TO SIT ON CUE", at: 108 },
  ];

  return (
    <AbsoluteFill style={{ backgroundColor: PALETTE.bgDeep, overflow: "hidden" }}>
      <BlueprintGridBackdrop accent={PALETTE.amber} opacity={0.14} />
      <VignetteOverlay strength={0.72} />

      <div
        style={{
          position: "absolute",
          inset: "80px 88px",
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gridTemplateRows: "minmax(0, 1fr)",
          gap: 40,
          alignItems: "stretch",
        }}
      >
        {/* Left: Real Time-Slipping Loki + Steve & Peggy */}
        <div
          style={{
            height: "100%",
            minHeight: 0,
            overflow: "hidden",
            display: "grid",
            gridTemplateRows: "minmax(0, 1.1fr) minmax(0, 0.9fr)",
            gap: 22,
          }}
        >
          <div
            style={{
              position: "relative",
              minHeight: 0,
              borderRadius: 14,
              overflow: "hidden",
              border: `2px solid ${PALETTE.amber}`,
            }}
          >
            <Img
              src={staticFile("images/part4/loki_timeslip.jpg")}
              style={{
                width: "100%",
                height: "100%",
                objectFit: "cover",
                objectPosition: "50% 25%",
                willChange: "transform",
                transform: `scale(${interpolate(frame, [0, 288], [1.01, 1.07], {
                  extrapolateLeft: "clamp",
                  extrapolateRight: "clamp",
                })}) translateZ(0)`,
              }}
            />
            <AbsoluteFill
              style={{ background: "linear-gradient(180deg, rgba(6,10,14,0) 55%, rgba(6,10,14,0.92) 100%)" }}
            />
            <div style={{ position: "absolute", left: 26, bottom: 20 }}>
              <div style={{ fontFamily: FONT_MONO, fontSize: 17, fontWeight: 700, color: PALETTE.amber }}>
                LOKI SEASON 2 ABILITY
              </div>
              <div style={{ fontFamily: FONT_DISPLAY, fontSize: 42, color: PALETTE.textPrimary }}>
                TIME-SLIPPING MASTERY
              </div>
            </div>
          </div>

          <div
            style={{
              position: "relative",
              minHeight: 0,
              borderRadius: 14,
              overflow: "hidden",
              border: `2px solid ${PALETTE.cyan}`,
            }}
          >
            <Img
              src={staticFile("images/part4/steve_peggy.jpg")}
              style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "50% 20%" }}
            />
            <AbsoluteFill
              style={{ background: "linear-gradient(180deg, rgba(6,10,14,0) 55%, rgba(6,10,14,0.92) 100%)" }}
            />
            <div style={{ position: "absolute", left: 26, bottom: 20 }}>
              <div style={{ fontFamily: FONT_DISPLAY, fontSize: 38, color: PALETTE.textPrimary }}>
                STEVE &amp; PEGGY // SCRIPTED MOMENT
              </div>
            </div>
          </div>
        </div>

        {/* Right: Loop Telemetry Counter + 3 Rehearsed Cues */}
        <div
          style={{
            height: "100%",
            minHeight: 0,
            backgroundColor: "rgba(10, 15, 24, 0.92)",
            border: `2px solid ${PALETTE.gold}`,
            borderRadius: 14,
            padding: "32px 36px",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
          }}
        >
          <div>
            <div style={{ fontFamily: FONT_MONO, fontSize: 20, fontWeight: 700, color: PALETTE.amber }}>
              REHEARSED RHYTHM DETECTED
            </div>
            <div
              style={{
                marginTop: 8,
                fontFamily: FONT_DISPLAY,
                fontSize: 96,
                fontWeight: 700,
                lineHeight: 0.95,
                color: PALETTE.gold,
              }}
            >
              LOOP #{String(loops).padStart(3, "0")}
            </div>
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
            {cues.map((c) => {
              const active = frame >= c.at;
              return (
                <div
                  key={c.label}
                  style={{
                    padding: "20px 24px",
                    backgroundColor: active ? "rgba(6, 78, 59, 0.55)" : "rgba(15, 23, 42, 0.65)",
                    border: `2px solid ${active ? PALETTE.emeraldBright : PALETTE.borderSubtle}`,
                    borderRadius: 10,
                    fontFamily: FONT_MONO,
                    fontSize: 22,
                    fontWeight: 700,
                    color: active ? PALETTE.textPrimary : PALETTE.textMuted,
                    opacity: active ? 1 : 0.35,
                  }}
                >
                  {c.label}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

/* ============================================================================
 * BEAT 4.6A (f956..f1072 | global f4610..f4726): Push Steve Onto Earth-828
 * "Why push Steve onto Earth-828 right when Doom's lab exploded?"
 * ============================================================================ */
export const P4Beat6aPushEarth828: React.FC = () => {
  const frame = useCurrentFrame();
  const zoom = interpolate(frame, [0, 116], [1.02, 1.09], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill style={{ backgroundColor: PALETTE.bgDeep, overflow: "hidden" }}>
      <Img
        src={staticFile("images/part4/steve_doomsday.jpg")}
        style={{
          width: "100%",
          height: "100%",
          objectFit: "cover",
          objectPosition: "50% 20%",
          willChange: "transform",
          transform: `scale(${zoom}) translateZ(0)`,
        }}
      />
      <AbsoluteFill
        style={{
          background:
            "linear-gradient(180deg, rgba(6,10,14,0.28) 0%, rgba(6,10,14,0.14) 45%, rgba(6,10,14,0.92) 100%)",
        }}
      />
      <VignetteOverlay strength={0.72} />

      <div style={{ position: "absolute", left: 84, right: 84, bottom: 90 }}>
        <div style={{ fontFamily: FONT_MONO, fontSize: 22, fontWeight: 700, color: PALETTE.amber, letterSpacing: "0.18em" }}>
          TIMELINE INSERTION // EARTH-828
        </div>
        <div
          style={{
            marginTop: 8,
            fontFamily: FONT_DISPLAY,
            fontSize: 78,
            fontWeight: 700,
            lineHeight: 0.98,
            color: PALETTE.textPrimary,
            textShadow: "0 10px 30px rgba(0,0,0,0.92)",
          }}
        >
          EXACT SECOND <span style={{ color: PALETTE.amber }}>DOOM&apos;S LAB</span> EXPLODED
        </div>
      </div>
    </AbsoluteFill>
  );
};

/* ============================================================================
 * BEAT 4.6B (f1072..f1186 | global f4726..f4840): Council of Kangs Threat
 * "Because the Council of Kangs was about to spark an unwinnable war."
 * ============================================================================ */
export const P4Beat6bCouncilOfKangs: React.FC = () => {
  const frame = useCurrentFrame();
  const zoom = interpolate(frame, [0, 114], [1.01, 1.08], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill style={{ backgroundColor: PALETTE.bgDeep, overflow: "hidden" }}>
      <Img
        src={staticFile("images/part4/council_kangs_comic.jpg")}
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
            "linear-gradient(180deg, rgba(16,6,8,0.28) 0%, rgba(16,6,8,0.16) 45%, rgba(12,6,8,0.94) 100%)",
        }}
      />
      <VignetteOverlay strength={0.72} />

      <div style={{ position: "absolute", left: 84, right: 84, bottom: 90 }}>
        <div
          style={{
            fontFamily: FONT_MONO,
            fontSize: 22,
            fontWeight: 700,
            color: PALETTE.crimsonBright,
            letterSpacing: "0.18em",
          }}
        >
          THREAT VECTOR // INFINITE VARIANTS
        </div>
        <div
          style={{
            marginTop: 8,
            fontFamily: FONT_DISPLAY,
            fontSize: 78,
            fontWeight: 700,
            lineHeight: 0.98,
            color: PALETTE.textPrimary,
            textShadow: "0 10px 30px rgba(0,0,0,0.92)",
          }}
        >
          COUNCIL OF KANGS: <span style={{ color: PALETTE.crimsonBright }}>UNWINNABLE WAR</span>
        </div>
      </div>
    </AbsoluteFill>
  );
};

/* ============================================================================
 * BEAT 4.7 (f1186..f1355 | global f4840..f5009): Cracked Kang Helmet Trophy
 * "Letting Doom rise got Doom to wipe out the Kangs—explaining that cracked Kang helmet in his trophies."
 * ============================================================================ */
export const P4Beat7CrackedKangTrophy: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const eliminated = frame >= 48;

  return (
    <AbsoluteFill style={{ backgroundColor: PALETTE.bgDeep, overflow: "hidden" }}>
      <BlueprintGridBackdrop accent={PALETTE.emeraldBright} opacity={0.14} />
      <VignetteOverlay strength={0.74} />

      <div
        style={{
          position: "absolute",
          inset: "84px 88px",
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: 36,
        }}
      >
        {/* Left: Doctor Doom */}
        <div
          style={{
            position: "relative",
            borderRadius: 14,
            overflow: "hidden",
            border: `2px solid ${PALETTE.emeraldBright}`,
          }}
        >
          <Img
            src={staticFile("images/cold_doom_real.jpg")}
            style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "50% 25%" }}
          />
          <AbsoluteFill
            style={{ background: "linear-gradient(180deg, rgba(6,10,14,0.12) 50%, rgba(6,14,10,0.95) 100%)" }}
          />
          <div style={{ position: "absolute", left: 32, bottom: 28 }}>
            <div style={{ fontFamily: FONT_MONO, fontSize: 19, fontWeight: 700, color: PALETTE.emeraldBright }}>
              APEX ENFORCER
            </div>
            <div style={{ fontFamily: FONT_DISPLAY, fontSize: 54, fontWeight: 700, color: PALETTE.textPrimary }}>
              DOOM WIPED THEM OUT
            </div>
          </div>
        </div>

        {/* Right: Kang / Cracked Helmet Trophy */}
        <div
          style={{
            position: "relative",
            borderRadius: 14,
            overflow: "hidden",
            border: `2px solid ${PALETTE.crimsonBright}`,
          }}
        >
          <Img
            src={staticFile("images/part4/kang_conqueror.jpg")}
            style={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
              objectPosition: "50% 20%",
              opacity: eliminated ? 0.58 : 0.9,
            }}
          />
          <AbsoluteFill
            style={{ background: "linear-gradient(180deg, rgba(16,6,8,0.18) 45%, rgba(16,6,8,0.96) 100%)" }}
          />
          <div style={{ position: "absolute", left: 32, right: 32, bottom: 28 }}>
            {eliminated && (
              <div style={{ marginBottom: 14, display: "inline-block" }}>
                <KineticStamp
                  text="KANG TROPHY // CRACKED"
                  color={PALETTE.crimsonBright}
                  delayFrames={Math.round(0.05 * fps)}
                  rotateDeg={-2}
                />
              </div>
            )}
            <div style={{ fontFamily: FONT_DISPLAY, fontSize: 52, fontWeight: 700, color: PALETTE.textPrimary }}>
              DYNASTY NEUTRALIZED
            </div>
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

/* ============================================================================
 * BEAT 4.8 (f1355..f1526 | global f5009..f5180): Steve Memories + Pocket Keycard
 * "Targeting Steve also tricked Doom into leaving Steve's memories intact with a TVA keycard in his pocket."
 * ============================================================================ */
export const P4Beat8SteveKeycardPocket: React.FC = () => {
  const frame = useCurrentFrame();

  return (
    <AbsoluteFill style={{ backgroundColor: PALETTE.bgDeep, overflow: "hidden" }}>
      <BlueprintGridBackdrop accent={PALETTE.cyan} opacity={0.14} />
      <VignetteOverlay strength={0.72} />

      <div
        style={{
          position: "absolute",
          inset: "88px 92px",
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: 44,
          alignItems: "center",
        }}
      >
        <div
          style={{
            position: "relative",
            height: "100%",
            borderRadius: 14,
            overflow: "hidden",
            border: `2px solid ${PALETTE.cyan}`,
          }}
        >
          <Img
            src={staticFile("images/cold_steve_real.jpg")}
            style={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
              objectPosition: "50% 25%",
              willChange: "transform",
              transform: `scale(${interpolate(frame, [0, 171], [1.01, 1.07], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
              })}) translateZ(0)`,
            }}
          />
          <AbsoluteFill
            style={{ background: "linear-gradient(180deg, rgba(6,10,14,0) 50%, rgba(6,10,14,0.95) 100%)" }}
          />
          <div style={{ position: "absolute", left: 32, right: 32, bottom: 28 }}>
            <div style={{ fontFamily: FONT_MONO, fontSize: 19, fontWeight: 700, color: PALETTE.emeraldBright }}>
              DOOM&apos;S BLIND SPOT
            </div>
            <div style={{ fontFamily: FONT_DISPLAY, fontSize: 52, fontWeight: 700, color: PALETTE.textPrimary }}>
              MEMORIES KEPT INTACT
            </div>
          </div>
        </div>

        <TvaYggdrasilCard badge="IN STEVE'S POCKET" subtitle="ACTIVE EXTRACTION KEY" />
      </div>
    </AbsoluteFill>
  );
};

/* ============================================================================
 * BEAT 4.9 (f1526..f1708 | global f5180..f5362): World Heart & Thor's Dreams
 * "And while Loki's World Heart still beats inside Battleworld's core and his voice whispers in Thor's dreams..."
 * ============================================================================ */
export const P4Beat9CoreAndThorDreams: React.FC = () => {
  const frame = useCurrentFrame();
  const thorActive = frame >= 82;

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
        {/* Left: World Heart Inside Battleworld Core */}
        <div
          style={{
            position: "relative",
            borderRadius: 14,
            overflow: "hidden",
            border: `2px solid ${PALETTE.emeraldBright}`,
          }}
        >
          <Img
            src={staticFile("images/cold_battleworld_planet.jpg")}
            style={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
              willChange: "transform",
              transform: `scale(${interpolate(frame, [0, 182], [1.02, 1.1], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
              })}) translateZ(0)`,
            }}
          />
          <AbsoluteFill
            style={{ background: "linear-gradient(180deg, rgba(6,10,14,0.18) 45%, rgba(6,16,12,0.95) 100%)" }}
          />
          <div style={{ position: "absolute", left: 32, right: 32, bottom: 28 }}>
            <div style={{ fontFamily: FONT_MONO, fontSize: 19, fontWeight: 700, color: PALETTE.emeraldBright }}>
              STILL BEATING AT THE CENTER
            </div>
            <div style={{ fontFamily: FONT_DISPLAY, fontSize: 52, fontWeight: 700, color: PALETTE.textPrimary }}>
              WORLD HEART IN THE CORE
            </div>
          </div>
        </div>

        {/* Right: Whispers in Thor's Dreams */}
        <div
          style={{
            position: "relative",
            borderRadius: 14,
            overflow: "hidden",
            border: `2px solid ${thorActive ? PALETTE.cyan : PALETTE.borderSubtle}`,
            opacity: thorActive
              ? interpolate(frame, [82, 100], [0.4, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })
              : 0.35,
          }}
        >
          <Img
            src={staticFile("images/cold_thor_real.jpg")}
            style={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
              objectPosition: "50% 25%",
            }}
          />
          <AbsoluteFill
            style={{ background: "linear-gradient(180deg, rgba(6,10,14,0.18) 45%, rgba(6,12,18,0.95) 100%)" }}
          />
          <div style={{ position: "absolute", left: 32, right: 32, bottom: 28 }}>
            <div style={{ fontFamily: FONT_MONO, fontSize: 19, fontWeight: 700, color: PALETTE.cyan }}>
              SIGNAL FROM BEYOND DEATH
            </div>
            <div style={{ fontFamily: FONT_DISPLAY, fontSize: 52, fontWeight: 700, color: PALETTE.textPrimary }}>
              WHISPERS IN THOR&apos;S DREAMS
            </div>
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

/* ============================================================================
 * BEAT 4.10 (f1708..f1800 | global f5362..f5454): Inside the Machine
 * "Loki isn't dead. He's inside the machine."
 * ============================================================================ */
export const P4Beat10InsideTheMachine: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const zoom = interpolate(frame, [0, 92], [1.02, 1.1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const machineStamp = frame >= 44;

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
            "radial-gradient(circle at 50% 45%, rgba(16, 185, 129, 0.16) 0%, rgba(6, 10, 14, 0.88) 100%)",
        }}
      />
      <RisingEmbers colorMode="emerald" />
      <VignetteOverlay strength={0.72} />

      <div
        style={{
          position: "absolute",
          left: 84,
          bottom: 92,
          display: "flex",
          flexDirection: "column",
          alignItems: "flex-start",
          gap: 18,
        }}
      >
        <div
          style={{
            fontFamily: FONT_DISPLAY,
            fontSize: 84,
            fontWeight: 700,
            lineHeight: 0.98,
            color: PALETTE.textPrimary,
            textShadow: "0 10px 30px rgba(0,0,0,0.92)",
          }}
        >
          LOKI <span style={{ color: PALETTE.emeraldBright }}>ISN&apos;T DEAD.</span>
        </div>

        {machineStamp && (
          <KineticStamp
            text="HE'S INSIDE THE MACHINE."
            color={PALETTE.gold}
            delayFrames={Math.round(0.05 * fps)}
            rotateDeg={-1.5}
          />
        )}
      </div>
    </AbsoluteFill>
  );
};

/* ============================================================================
 * BEAT 4.11 (f1800..f2057 | global f5454..f5711): The Catch
 * "The catch? Kevin Feige admitted Steve's opening was a late rewrite—meaning those clues could be a masterplan, or just seams left over from dropping Kang."
 * ============================================================================ */
export const P4Beat11TheCatch: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const showOptions = frame >= 30;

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
        <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-start", gap: 26 }}>
          <KineticStamp text="THE CATCH?" color={PALETTE.crimsonBright} delayFrames={0} rotateDeg={-2} />

          <div
            style={{
              width: "100%",
              display: "flex",
              flexDirection: "column",
              gap: 20,
              opacity: showOptions
                ? interpolate(frame, [30, 44], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })
                : 0,
              transform: `translate3d(0px, ${
                showOptions
                  ? interpolate(frame, [30, 48], [24, 0], {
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
                backgroundColor: "rgba(6, 78, 59, 0.32)",
                border: `2px solid ${PALETTE.emeraldBright}`,
                borderRadius: 12,
              }}
            >
              <div style={{ fontFamily: FONT_MONO, fontSize: 18, fontWeight: 700, color: PALETTE.emeraldBright }}>
                POSSIBILITY A // LOKI&apos;S TIME TRAP
              </div>
              <div style={{ marginTop: 6, fontFamily: FONT_DISPLAY, fontSize: 44, color: PALETTE.textPrimary }}>
                4D CHESS MASTERPLAN
              </div>
            </div>

            <div
              style={{
                padding: "26px 30px",
                backgroundColor: "rgba(127, 29, 29, 0.36)",
                border: `2px solid ${PALETTE.crimsonBright}`,
                borderRadius: 12,
                boxShadow: "0 0 38px rgba(239, 68, 68, 0.25)",
              }}
            >
              <div style={{ fontFamily: FONT_MONO, fontSize: 18, fontWeight: 700, color: PALETTE.gold }}>
                POSSIBILITY B // LATE REWRITE
              </div>
              <div
                style={{
                  marginTop: 6,
                  fontFamily: FONT_DISPLAY,
                  fontSize: 48,
                  fontWeight: 700,
                  lineHeight: 1.04,
                  color: PALETTE.textPrimary,
                }}
              >
                SEAMS FROM <span style={{ color: PALETTE.crimsonBright }}>DROPPING KANG</span>
              </div>
              <div style={{ marginTop: 10, fontFamily: FONT_SANS, fontSize: 23, color: PALETTE.textMuted }}>
                Steve&apos;s opening scene was written late after pivoting away from The Kang Dynasty.
              </div>
            </div>
          </div>
        </div>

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
            src={staticFile("images/part5/kevin_feige.jpg")}
            style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "50% 15%" }}
          />
          <AbsoluteFill
            style={{ background: "linear-gradient(180deg, rgba(6,10,14,0) 55%, rgba(20,6,8,0.94) 100%)" }}
          />
          <div style={{ position: "absolute", left: 26, right: 26, bottom: 24 }}>
            <div style={{ fontFamily: FONT_MONO, fontSize: 18, fontWeight: 700, color: PALETTE.crimsonBright }}>
              ADMITTED LATE REWRITE
            </div>
            <div style={{ fontFamily: FONT_DISPLAY, fontSize: 48, color: PALETTE.textPrimary }}>KEVIN FEIGE</div>
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};
