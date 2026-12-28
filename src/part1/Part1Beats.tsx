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
 * BEAT 1.1 (f0..f260 | global f9977..f10237): #01 Title Card
 * "Number one. The 2.0024 Mistake and Worthy Nomad. This clue breaks Doom's
 * empire in half. And the camera showed it twice."
 * ============================================================================ */
export const P1Beat1TitleCard: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const zoom = interpolate(frame, [0, 260], [1.03, 1.1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const empireBreak = frame >= 140;
  const shownTwice = frame >= 218;

  return (
    <AbsoluteFill style={{ backgroundColor: PALETTE.bgDeep, overflow: "hidden" }}>
      <BlueprintGridBackdrop accent={PALETTE.amber} opacity={0.14} />
      <Img
        src={staticFile("images/part1/doom_chalkboard_lab.jpg")}
        style={{
          width: "100%",
          height: "100%",
          objectFit: "cover",
          objectPosition: "50% 45%",
          willChange: "transform",
          transform: `scale(${zoom}) translateZ(0)`,
          opacity: 0.42,
        }}
      />
      <AbsoluteFill
        style={{
          background:
            "radial-gradient(circle at 50% 48%, rgba(245, 158, 11, 0.16) 0%, rgba(6, 10, 14, 0.90) 76%)",
        }}
      />
      <RisingEmbers colorMode="mixed" />
      <VignetteOverlay strength={0.78} />

      <div
        style={{
          position: "absolute",
          inset: "0 110px",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          textAlign: "center",
          gap: 16,
        }}
      >
        <div
          style={{
            fontFamily: FONT_DISPLAY,
            fontSize: 152,
            fontWeight: 700,
            lineHeight: 0.88,
            color: PALETTE.gold,
            textShadow: "0 0 50px rgba(250, 204, 21, 0.4)",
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
          #01
        </div>

        <div
          style={{
            fontFamily: FONT_DISPLAY,
            fontSize: 96,
            fontWeight: 700,
            lineHeight: 0.96,
            letterSpacing: "0.02em",
            color: PALETTE.textPrimary,
            textShadow: "0 12px 36px rgba(0,0,0,0.92)",
            opacity: interpolate(frame, [26, 40], [0, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            }),
          }}
        >
          THE <span style={{ color: PALETTE.gold }}>2.0024 MISTAKE</span> &amp; WORTHY{" "}
          <span style={{ color: PALETTE.cyan }}>NOMAD</span>
        </div>

        <div
          style={{
            fontFamily: FONT_MONO,
            fontSize: 22,
            fontWeight: 700,
            letterSpacing: "0.18em",
            color: empireBreak ? PALETTE.crimsonBright : PALETTE.emeraldBright,
            opacity: interpolate(frame, [62, 76], [0, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            }),
          }}
        >
          {empireBreak
            ? "THIS CLUE BREAKS DOOM'S EMPIRE IN HALF"
            : "EARTH-828 CHALKBOARD PROOF // SECRET WARS CLIMAX"}
        </div>

        {shownTwice && (
          <div style={{ marginTop: 10 }}>
            <KineticStamp
              text="SHOWN TWICE ON CAMERA"
              color={PALETTE.amber}
              delayFrames={Math.round(0.03 * fps)}
              rotateDeg={-1.5}
              style={{ fontSize: 40, padding: "10px 26px" }}
            />
          </div>
        )}
      </div>
    </AbsoluteFill>
  );
};

/* ============================================================================
 * BEAT 1.2 (f260..f528 | global f10237..f10505): Doom's Grief & Accusation
 * "Doom's war against Steve Rogers rests on one belief—that Steve and Peggy
 * caused the explosion that killed his wife, Valeria, and son, Malachi."
 * ============================================================================ */
export const P1Beat2DoomAccusation: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const zoom = interpolate(frame, [0, 268], [1.02, 1.07], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const familyFocus = frame >= 150;

  return (
    <AbsoluteFill style={{ backgroundColor: PALETTE.bgDeep, overflow: "hidden" }}>
      <BlueprintGridBackdrop accent={PALETTE.crimson} opacity={0.14} />
      <RisingEmbers colorMode="mixed" />
      <VignetteOverlay strength={0.74} />

      <div
        style={{
          position: "absolute",
          inset: "64px 80px",
          display: "grid",
          gridTemplateColumns: "minmax(0, 1fr) minmax(0, 1.15fr)",
          gap: 28,
        }}
      >
        {/* Left: Steve & Peggy accused of triggering the surge */}
        <div
          style={{
            display: "grid",
            gridTemplateRows: "minmax(0, 1fr) auto",
            gap: 16,
            minHeight: 0,
          }}
        >
          <div
            style={{
              position: "relative",
              minHeight: 0,
              borderRadius: 14,
              overflow: "hidden",
              border: `2px solid ${PALETTE.crimsonBright}`,
              boxShadow: "0 20px 54px rgba(0,0,0,0.8)",
            }}
          >
            <Img
              src={staticFile("images/part4/steve_peggy.jpg")}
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
                  "linear-gradient(180deg, rgba(14,6,8,0.12) 48%, rgba(12,6,8,0.95) 100%)",
              }}
            />
            <div style={{ position: "absolute", left: 28, right: 28, bottom: 24 }}>
              <div style={{ fontFamily: FONT_MONO, fontSize: 17, fontWeight: 700, color: PALETTE.crimsonBright }}>
                DOOM&apos;S ACCUSATION
              </div>
              <div style={{ fontFamily: FONT_DISPLAY, fontSize: 48, fontWeight: 700, color: PALETTE.textPrimary, lineHeight: 1.02 }}>
                STEVE &amp; PEGGY BLAMED
              </div>
              <div style={{ fontFamily: FONT_SANS, fontSize: 21, color: PALETTE.textMuted, marginTop: 6 }}>
                Accused of triggering the multiversal energy surge in Latveria
              </div>
            </div>
          </div>

          <div
            style={{
              padding: "16px 22px",
              borderRadius: 12,
              backgroundColor: "rgba(10, 14, 20, 0.92)",
              border: `1px solid ${PALETTE.borderSubtle}`,
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
            }}
          >
            <span style={{ fontFamily: FONT_MONO, fontSize: 16, fontWeight: 700, color: PALETTE.amber }}>
              EARTH-828 // 12 YEARS BEFORE DOOMSDAY
            </span>
            <span style={{ fontFamily: FONT_MONO, fontSize: 16, fontWeight: 700, color: PALETTE.crimsonBright }}>
              REACTOR OVERLOAD
            </span>
          </div>
        </div>

        {/* Right: Reactor blast + Valeria & Malachi Von Doom */}
        <div
          style={{
            display: "grid",
            gridTemplateRows: "minmax(0, 0.95fr) minmax(0, 1.05fr)",
            gap: 20,
            minHeight: 0,
          }}
        >
          {/* Top: Reactor Explosion */}
          <div
            style={{
              position: "relative",
              minHeight: 0,
              borderRadius: 14,
              overflow: "hidden",
              border: `2px solid ${PALETTE.emeraldBright}`,
            }}
          >
            <Img
              src={staticFile("images/part1/doom_reactor_blast.jpg")}
              style={{
                width: "100%",
                height: "100%",
                objectFit: "cover",
                objectPosition: "50% 48%",
                willChange: "transform",
                transform: `scale(${zoom}) translateZ(0)`,
              }}
            />
            <AbsoluteFill
              style={{
                background:
                  "linear-gradient(180deg, rgba(6,12,10,0.08) 46%, rgba(6,10,12,0.94) 100%)",
              }}
            />
            <div style={{ position: "absolute", left: 26, right: 26, bottom: 18 }}>
              <div style={{ fontFamily: FONT_MONO, fontSize: 16, fontWeight: 700, color: PALETTE.emeraldBright }}>
                VICTOR&apos;S LABORATORY DETONATION
              </div>
              <div style={{ fontFamily: FONT_DISPLAY, fontSize: 38, fontWeight: 700, color: PALETTE.textPrimary }}>
                THE EXPLOSION THAT CREATED DOOM
              </div>
            </div>
          </div>

          {/* Bottom: Valeria & Malachi */}
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "minmax(0, 1fr) minmax(0, 1fr)",
              gap: 18,
              minHeight: 0,
            }}
          >
            <div
              style={{
                position: "relative",
                minHeight: 0,
                borderRadius: 14,
                overflow: "hidden",
                border: `2px solid ${familyFocus ? PALETTE.gold : PALETTE.borderSubtle}`,
              }}
            >
              <Img
                src={staticFile("images/part1/valeria_sandra_huller.jpg")}
                style={{
                  width: "100%",
                  height: "100%",
                  objectFit: "cover",
                  objectPosition: "50% 18%",
                }}
              />
              <AbsoluteFill
                style={{
                  background:
                    "linear-gradient(180deg, rgba(10,12,18,0) 52%, rgba(10,10,16,0.94) 100%)",
                }}
              />
              <div style={{ position: "absolute", left: 20, right: 20, bottom: 16 }}>
                <div style={{ fontFamily: FONT_MONO, fontSize: 15, fontWeight: 700, color: PALETTE.gold }}>
                  VICTOR&apos;S WIFE
                </div>
                <div style={{ fontFamily: FONT_DISPLAY, fontSize: 32, fontWeight: 700, color: PALETTE.textPrimary }}>
                  VALERIA VON DOOM
                </div>
              </div>
            </div>

            <div
              style={{
                position: "relative",
                minHeight: 0,
                borderRadius: 14,
                overflow: "hidden",
                border: `2px solid ${familyFocus ? PALETTE.crimsonBright : PALETTE.borderSubtle}`,
              }}
            >
              <Img
                src={staticFile("images/part1/doom_valeria_malachi.jpg")}
                style={{
                  width: "100%",
                  height: "100%",
                  objectFit: "cover",
                  objectPosition: "50% 18%",
                }}
              />
              <AbsoluteFill
                style={{
                  background:
                    "linear-gradient(180deg, rgba(10,12,18,0) 52%, rgba(10,10,16,0.94) 100%)",
                }}
              />
              <div style={{ position: "absolute", left: 20, right: 20, bottom: 16 }}>
                <div style={{ fontFamily: FONT_MONO, fontSize: 15, fontWeight: 700, color: PALETTE.crimsonBright }}>
                  VICTOR&apos;S SON // KILLED IN BLAST
                </div>
                <div style={{ fontFamily: FONT_DISPLAY, fontSize: 32, fontWeight: 700, color: PALETTE.textPrimary }}>
                  MALACHI VON DOOM
                </div>
              </div>
              {familyFocus && (
                <div style={{ position: "absolute", top: 14, right: 14 }}>
                  <KineticStamp
                    text="LOST IN BLAST"
                    color={PALETTE.crimsonBright}
                    delayFrames={Math.round(0.05 * fps)}
                    rotateDeg={2}
                    style={{ fontSize: 22, padding: "5px 12px" }}
                  />
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

/* ============================================================================
 * BEAT 1.3 (f528..f698 | global f10505..f10675): Mjolnir Denied & Guilt
 * "Doom mocked Steve as Mjolnir refused to lift, leaving his memories intact
 * to drown in guilt."
 * ============================================================================ */
export const P1Beat3MjolnirRefused: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const guiltLocked = frame >= 86;

  return (
    <AbsoluteFill style={{ backgroundColor: PALETTE.bgDeep, overflow: "hidden" }}>
      <BlueprintGridBackdrop accent={PALETTE.crimson} opacity={0.14} />
      <VignetteOverlay strength={0.76} />

      <div
        style={{
          position: "absolute",
          inset: "68px 80px",
          display: "grid",
          gridTemplateColumns: "minmax(0, 1fr) minmax(0, 1fr)",
          gap: 30,
        }}
      >
        {/* Left: Mjolnir immovable in mud */}
        <div
          style={{
            position: "relative",
            minHeight: 0,
            borderRadius: 14,
            overflow: "hidden",
            border: `2px solid ${PALETTE.crimsonBright}`,
          }}
        >
          <Img
            src={staticFile("images/cold_mjolnir_mud.jpg")}
            style={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
              objectPosition: "50% 50%",
              willChange: "transform",
              transform: `scale(${interpolate(frame, [0, 170], [1.02, 1.07], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
              })}) translateZ(0)`,
            }}
          />
          <AbsoluteFill
            style={{
              background:
                "linear-gradient(180deg, rgba(14,6,8,0.12) 45%, rgba(12,6,8,0.95) 100%)",
            }}
          />
          <div style={{ position: "absolute", left: 32, right: 32, bottom: 28 }}>
            <div style={{ marginBottom: 14 }}>
              <KineticStamp
                text="REFUSED TO LIFT"
                color={PALETTE.crimsonBright}
                delayFrames={Math.round(0.2 * fps)}
                rotateDeg={-2}
                style={{ fontSize: 38, padding: "8px 20px" }}
              />
            </div>
            <div style={{ fontFamily: FONT_MONO, fontSize: 18, fontWeight: 700, color: PALETTE.amber }}>
              DOOM MOCKED STEVE
            </div>
            <div style={{ fontFamily: FONT_DISPLAY, fontSize: 52, fontWeight: 700, color: PALETTE.textPrimary }}>
              MJOLNIR STAYED DEAD
            </div>
          </div>
        </div>

        {/* Right: Steve's memories left intact */}
        <div
          style={{
            position: "relative",
            minHeight: 0,
            borderRadius: 14,
            overflow: "hidden",
            border: `2px solid ${guiltLocked ? PALETTE.amber : PALETTE.borderSubtle}`,
          }}
        >
          <Img
            src={staticFile("images/cold_steve_real.jpg")}
            style={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
              objectPosition: "50% 22%",
            }}
          />
          <AbsoluteFill
            style={{
              background:
                "linear-gradient(180deg, rgba(8,10,14,0.15) 45%, rgba(8,10,14,0.96) 100%)",
            }}
          />
          <div style={{ position: "absolute", left: 32, right: 32, bottom: 28 }}>
            {guiltLocked && (
              <div style={{ marginBottom: 14 }}>
                <KineticStamp
                  text="MEMORIES LEFT INTACT"
                  color={PALETTE.amber}
                  delayFrames={Math.round(0.04 * fps)}
                  rotateDeg={1.5}
                  style={{ fontSize: 34, padding: "8px 18px" }}
                />
              </div>
            )}
            <div style={{ fontFamily: FONT_MONO, fontSize: 18, fontWeight: 700, color: PALETTE.cyan }}>
              PSYCHOLOGICAL PRISON
            </div>
            <div style={{ fontFamily: FONT_DISPLAY, fontSize: 50, fontWeight: 700, color: PALETTE.textPrimary }}>
              DROWN IN HIS OWN GUILT
            </div>
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

/* ============================================================================
 * BEAT 1.4 (f698..f965 | global f10675..f10942): Freeze Flashback & 2.0024
 * "Now freeze the flashback before Doom's machine detonates. Look at his
 * chalkboard. Written twice on camera is a physics constant. 2.0024."
 * ============================================================================ */
export const P1Beat4FreezeChalkboard: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const zoom = interpolate(frame, [0, 140], [1.03, 1.13], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const showBoards = frame >= 88;
  const showTwice = frame >= 120;
  const lockConstant = frame >= 204;

  return (
    <AbsoluteFill style={{ backgroundColor: PALETTE.bgDeep, overflow: "hidden" }}>
      <Img
        src={staticFile("images/part1/doom_chalkboard_lab.jpg")}
        style={{
          width: "100%",
          height: "100%",
          objectFit: "cover",
          objectPosition: "50% 45%",
          willChange: "transform",
          transform: `scale(${zoom}) translateZ(0)`,
          opacity: lockConstant ? 0.36 : 0.6,
        }}
      />
      <AbsoluteFill
        style={{
          background:
            "radial-gradient(circle at 50% 50%, rgba(16, 185, 129, 0.14) 0%, rgba(6, 10, 14, 0.90) 76%)",
        }}
      />
      <BlueprintGridBackdrop accent={PALETTE.amber} opacity={0.12} />
      <VignetteOverlay strength={0.78} />

      <div
        style={{
          position: "absolute",
          inset: "68px 90px",
          display: "grid",
          gridTemplateRows: "auto minmax(0, 1fr) auto",
          gap: 24,
        }}
      >
        {/* Header */}
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end" }}>
          <div>
            <div style={{ fontFamily: FONT_MONO, fontSize: 19, fontWeight: 700, color: PALETTE.cyan, letterSpacing: "0.14em" }}>
              FRAME FREEZE // PRE-DETONATION FLASHBACK
            </div>
            <div style={{ fontFamily: FONT_DISPLAY, fontSize: 64, fontWeight: 700, lineHeight: 0.96, color: PALETTE.textPrimary }}>
              LOOK AT <span style={{ color: PALETTE.gold }}>VICTOR&apos;S CHALKBOARD</span>
            </div>
          </div>
          <div
            style={{
              padding: "10px 20px",
              borderRadius: 10,
              backgroundColor: "rgba(6, 12, 18, 0.9)",
              border: `1.5px solid ${PALETTE.cyan}`,
              fontFamily: FONT_MONO,
              fontSize: 18,
              fontWeight: 700,
              color: PALETTE.cyan,
            }}
          >
            PAUSE // 00:00:00:01 BEFORE BLAST
          </div>
        </div>

        {/* Center Forensic Zoom on 2.0024 */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: showTwice ? "minmax(0, 1fr) minmax(0, 1fr)" : "minmax(0, 1fr)",
            gap: 28,
            minHeight: 0,
            alignItems: "center",
          }}
        >
          <div
            style={{
              height: "100%",
              maxHeight: 480,
              borderRadius: 18,
              backgroundColor: "rgba(8, 13, 18, 0.88)",
              border: `2.5px solid ${lockConstant ? PALETTE.amber : PALETTE.emeraldBright}`,
              boxShadow: "0 24px 64px rgba(0,0,0,0.8)",
              padding: "36px 40px",
              display: "flex",
              flexDirection: "column",
              justifyContent: "center",
              alignItems: "center",
              textAlign: "center",
              opacity: showBoards ? 1 : 0.72,
            }}
          >
            <div style={{ fontFamily: FONT_MONO, fontSize: 18, fontWeight: 700, color: PALETTE.emeraldBright, letterSpacing: "0.14em" }}>
              FLASHBACK FRAME #1 // CHALKBOARD UPPER RIGHT
            </div>
            <div
              style={{
                fontFamily: FONT_MONO,
                fontSize: lockConstant ? 114 : 92,
                fontWeight: 700,
                color: lockConstant ? PALETTE.gold : PALETTE.textPrimary,
                letterSpacing: "0.04em",
                margin: "18px 0",
                textShadow: lockConstant ? "0 0 38px rgba(250, 204, 21, 0.45)" : "none",
              }}
            >
              g = 2.0024
            </div>
            <div style={{ fontFamily: FONT_SANS, fontSize: 22, color: PALETTE.textMuted }}>
              Quantum spin-coupling term in Victor&apos;s reactor derivation
            </div>
          </div>

          {showTwice && (
            <div
              style={{
                height: "100%",
                maxHeight: 480,
                borderRadius: 18,
                backgroundColor: "rgba(8, 13, 18, 0.88)",
                border: `2.5px solid ${lockConstant ? PALETTE.crimsonBright : PALETTE.amber}`,
                boxShadow: "0 24px 64px rgba(0,0,0,0.8)",
                padding: "36px 40px",
                display: "flex",
                flexDirection: "column",
                justifyContent: "center",
                alignItems: "center",
                textAlign: "center",
              }}
            >
              <div style={{ fontFamily: FONT_MONO, fontSize: 18, fontWeight: 700, color: PALETTE.amber, letterSpacing: "0.14em" }}>
                FLASHBACK FRAME #2 // CHALKBOARD CENTER CLOSE-UP
              </div>
              <div
                style={{
                  fontFamily: FONT_MONO,
                  fontSize: lockConstant ? 114 : 92,
                  fontWeight: 700,
                  color: lockConstant ? PALETTE.crimsonBright : PALETTE.textPrimary,
                  letterSpacing: "0.04em",
                  margin: "18px 0",
                  textShadow: lockConstant ? "0 0 38px rgba(244, 63, 94, 0.45)" : "none",
                }}
              >
                g = 2.0024
              </div>
              <div style={{ fontFamily: FONT_SANS, fontSize: 22, color: PALETTE.textMuted }}>
                Repeated intentionally twice on camera by the Russo Brothers
              </div>
            </div>
          )}
        </div>

        {/* Footer callout */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            padding: "16px 28px",
            borderRadius: 12,
            backgroundColor: "rgba(10, 14, 20, 0.92)",
            border: `1.5px solid ${lockConstant ? PALETTE.crimsonBright : PALETTE.borderSubtle}`,
          }}
        >
          <span style={{ fontFamily: FONT_MONO, fontSize: 19, color: PALETTE.textMuted }}>
            TARGET VALUE ISOLATED: <strong style={{ color: PALETTE.gold }}>2.0024</strong>
          </span>
          {lockConstant && (
            <KineticStamp
              text="2.0024 // WRITTEN TWICE"
              color={PALETTE.amber}
              delayFrames={Math.round(0.03 * fps)}
              rotateDeg={0}
              style={{ fontSize: 28, padding: "6px 18px" }}
            />
          )}
        </div>
      </div>
    </AbsoluteFill>
  );
};

/* ============================================================================
 * BEAT 1.5 (f965..f1392 | global f10942..f11369): Real Quantum Proof
 * "In real quantum physics, the electron spin g-factor is 2.002319. Round to
 * four decimal places, and the fifth digit is a one. You round down to
 * 2.0023. Never 2.0024."
 * ============================================================================ */
export const P1Beat5QuantumProof: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const highlightDigit5 = frame >= 189; // 11131 - 10942
  const showRoundDown = frame >= 293; // 11235 - 10942
  const showNever20024 = frame >= 372; // 11314 - 10942

  const digits = [
    { ch: "2", role: "INT" },
    { ch: ".", role: "DOT" },
    { ch: "0", role: "1ST" },
    { ch: "0", role: "2ND" },
    { ch: "2", role: "3RD" },
    { ch: "3", role: "4TH" },
    { ch: "1", role: "5TH" },
    { ch: "9", role: "6TH" },
  ];

  return (
    <AbsoluteFill style={{ backgroundColor: PALETTE.bgDeep, overflow: "hidden" }}>
      <BlueprintGridBackdrop accent={PALETTE.cyan} opacity={0.16} />
      <VignetteOverlay strength={0.72} />

      <div
        style={{
          position: "absolute",
          inset: "62px 84px",
          display: "grid",
          gridTemplateRows: "auto minmax(0, 1fr) minmax(0, 0.95fr)",
          gap: 26,
        }}
      >
        {/* Header */}
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end" }}>
          <div>
            <div style={{ fontFamily: FONT_MONO, fontSize: 19, fontWeight: 700, color: PALETTE.cyan, letterSpacing: "0.14em" }}>
              QUANTUM ELECTRODYNAMICS // CODATA VALUE
            </div>
            <div style={{ fontFamily: FONT_DISPLAY, fontSize: 64, fontWeight: 700, color: PALETTE.textPrimary, lineHeight: 0.96 }}>
              ELECTRON SPIN <span style={{ color: PALETTE.emeraldBright }}>g-FACTOR</span>
            </div>
          </div>
          <div style={{ fontFamily: FONT_MONO, fontSize: 20, fontWeight: 700, color: PALETTE.gold }}>
            4-DECIMAL ROUNDING AUDIT
          </div>
        </div>

        {/* Digit Strip */}
        <div
          style={{
            borderRadius: 18,
            backgroundColor: "rgba(9, 14, 21, 0.92)",
            border: `2px solid ${highlightDigit5 ? PALETTE.cyan : PALETTE.borderSubtle}`,
            padding: "24px 36px",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            gap: 18,
            minHeight: 0,
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
            {digits.map((d, idx) => {
              const is5th = idx === 6;
              const is4th = idx === 5;
              const lit = (highlightDigit5 && is5th) || (showRoundDown && is4th);
              const color = is5th && highlightDigit5
                ? PALETTE.gold
                : is4th && showRoundDown
                  ? PALETTE.emeraldBright
                  : PALETTE.textPrimary;

              return (
                <div
                  key={`${d.role}-${idx}`}
                  style={{
                    minWidth: d.ch === "." ? 38 : 108,
                    padding: d.ch === "." ? "12px 0" : "16px 12px",
                    borderRadius: 14,
                    backgroundColor: lit ? "rgba(16, 185, 129, 0.16)" : "rgba(18, 25, 36, 0.85)",
                    border: `2.5px solid ${
                      is5th && highlightDigit5
                        ? PALETTE.gold
                        : is4th && showRoundDown
                          ? PALETTE.emeraldBright
                          : PALETTE.borderSubtle
                    }`,
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    transform: lit ? "translateY(-6px) scale(1.06)" : "none",
                  }}
                >
                  <span style={{ fontFamily: FONT_MONO, fontSize: 82, fontWeight: 700, lineHeight: 1, color }}>
                    {d.ch}
                  </span>
                  <span
                    style={{
                      fontFamily: FONT_MONO,
                      fontSize: 13,
                      fontWeight: 700,
                      color: is5th && highlightDigit5 ? PALETTE.gold : PALETTE.textMuted,
                      marginTop: 8,
                    }}
                  >
                    {d.role}
                  </span>
                </div>
              );
            })}
          </div>

          <div style={{ fontFamily: FONT_MONO, fontSize: 21, fontWeight: 700, color: highlightDigit5 ? PALETTE.gold : PALETTE.textMuted }}>
            {highlightDigit5
              ? "5TH DIGIT IS 1 (< 5)  →  CANNOT ROUND UP"
              : "MEASURED ELECTRON SPIN MAGNETIC MOMENT CONSTANT"}
          </div>
        </div>

        {/* Verdict Row */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "minmax(0, 1fr) minmax(0, 1fr)",
            gap: 28,
            minHeight: 0,
          }}
        >
          {/* Correct: 2.0023 */}
          <div
            style={{
              borderRadius: 16,
              backgroundColor: showRoundDown ? "rgba(6, 36, 26, 0.92)" : "rgba(10, 15, 22, 0.82)",
              border: `2.5px solid ${showRoundDown ? PALETTE.emeraldBright : PALETTE.borderSubtle}`,
              padding: "24px 32px",
              display: "flex",
              flexDirection: "column",
              justifyContent: "center",
              opacity: showRoundDown ? 1 : 0.45,
            }}
          >
            <div style={{ fontFamily: FONT_MONO, fontSize: 18, fontWeight: 700, color: PALETTE.emeraldBright }}>
              VALID QUANTUM PHYSICS
            </div>
            <div style={{ fontFamily: FONT_MONO, fontSize: 88, fontWeight: 700, color: PALETTE.emeraldBright, lineHeight: 1.05, margin: "8px 0" }}>
              2.0023
            </div>
            <div style={{ fontFamily: FONT_SANS, fontSize: 21, color: PALETTE.textMuted }}>
              Rounding 2.002319 to four decimals ALWAYS yields 2.0023
            </div>
          </div>

          {/* Wrong: 2.0024 */}
          <div
            style={{
              position: "relative",
              borderRadius: 16,
              backgroundColor: showNever20024 ? "rgba(42, 10, 16, 0.92)" : "rgba(10, 15, 22, 0.82)",
              border: `2.5px solid ${showNever20024 ? PALETTE.crimsonBright : PALETTE.borderSubtle}`,
              padding: "24px 32px",
              display: "flex",
              flexDirection: "column",
              justifyContent: "center",
              opacity: showNever20024 ? 1 : 0.55,
            }}
          >
            <div style={{ fontFamily: FONT_MONO, fontSize: 18, fontWeight: 700, color: PALETTE.crimsonBright }}>
              VICTOR&apos;S CHALKBOARD INPUT
            </div>
            <div style={{ fontFamily: FONT_MONO, fontSize: 88, fontWeight: 700, color: PALETTE.crimsonBright, lineHeight: 1.05, margin: "8px 0" }}>
              2.0024
            </div>
            <div style={{ fontFamily: FONT_SANS, fontSize: 21, color: PALETTE.textMuted }}>
              Critical +0.0001 miscalculation in reactor stability threshold
            </div>
            {showNever20024 && (
              <div style={{ position: "absolute", top: 22, right: 24 }}>
                <KineticStamp
                  text="NEVER 2.0024"
                  color={PALETTE.crimsonBright}
                  delayFrames={Math.round(0.03 * fps)}
                  rotateDeg={-4}
                  style={{ fontSize: 32, padding: "8px 18px" }}
                />
              </div>
            )}
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

/* ============================================================================
 * BEAT 1.6 (f1392..f1494 | global f11369..f11471): Victor's Own Math Did
 * "Steve didn't kill Doom's family. Victor's own math did."
 * ============================================================================ */
export const P1Beat6VictorsOwnMath: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const victorFault = frame >= 61; // 11430 - 11369

  return (
    <AbsoluteFill style={{ backgroundColor: PALETTE.bgDeep, overflow: "hidden" }}>
      <BlueprintGridBackdrop accent={PALETTE.amber} opacity={0.14} />
      <VignetteOverlay strength={0.74} />

      <div
        style={{
          position: "absolute",
          inset: "66px 80px",
          display: "grid",
          gridTemplateColumns: "minmax(0, 1fr) minmax(0, 1fr)",
          gap: 30,
        }}
      >
        {/* Left: Steve Cleared */}
        <div
          style={{
            position: "relative",
            minHeight: 0,
            borderRadius: 14,
            overflow: "hidden",
            border: `2px solid ${PALETTE.emeraldBright}`,
          }}
        >
          <Img
            src={staticFile("images/part1/nomad_doomsday.jpg")}
            style={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
              objectPosition: "22% 20%",
            }}
          />
          <AbsoluteFill
            style={{
              background:
                "linear-gradient(180deg, rgba(6,12,10,0.12) 48%, rgba(6,12,10,0.95) 100%)",
            }}
          />
          <div style={{ position: "absolute", left: 32, right: 32, bottom: 28 }}>
            <div style={{ marginBottom: 14 }}>
              <KineticStamp
                text="NOT GUILTY"
                color={PALETTE.emeraldBright}
                delayFrames={Math.round(0.1 * fps)}
                rotateDeg={-2}
                style={{ fontSize: 38, padding: "8px 20px" }}
              />
            </div>
            <div style={{ fontFamily: FONT_MONO, fontSize: 18, fontWeight: 700, color: PALETTE.emeraldBright }}>
              EVIDENCE AUDIT
            </div>
            <div style={{ fontFamily: FONT_DISPLAY, fontSize: 52, fontWeight: 700, color: PALETTE.textPrimary }}>
              STEVE DIDN&apos;T KILL THEM
            </div>
          </div>
        </div>

        {/* Right: Victor's Own Math */}
        <div
          style={{
            position: "relative",
            minHeight: 0,
            borderRadius: 14,
            overflow: "hidden",
            border: `2px solid ${victorFault ? PALETTE.crimsonBright : PALETTE.borderSubtle}`,
          }}
        >
          <Img
            src={staticFile("images/part1/victor_lab_rdj.jpg")}
            style={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
              objectPosition: "30% 18%",
            }}
          />
          <AbsoluteFill
            style={{
              background:
                "linear-gradient(180deg, rgba(16,6,8,0.14) 48%, rgba(12,6,8,0.96) 100%)",
            }}
          />
          <div style={{ position: "absolute", left: 32, right: 32, bottom: 28 }}>
            {victorFault && (
              <div style={{ marginBottom: 14 }}>
                <KineticStamp
                  text="SELF-INFLICTED"
                  color={PALETTE.crimsonBright}
                  delayFrames={Math.round(0.03 * fps)}
                  rotateDeg={2}
                  style={{ fontSize: 38, padding: "8px 20px" }}
                />
              </div>
            )}
            <div style={{ fontFamily: FONT_MONO, fontSize: 18, fontWeight: 700, color: PALETTE.crimsonBright }}>
              ROOT CAUSE // 2.0024 ERROR
            </div>
            <div style={{ fontFamily: FONT_DISPLAY, fontSize: 52, fontWeight: 700, color: PALETTE.textPrimary }}>
              VICTOR&apos;S OWN MATH DID
            </div>
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

/* ============================================================================
 * BEAT 1.7 (f1494..f1800 | global f11471..f11777): 1964 Comic Parallel
 * "Like the 1964 Fantastic Four comic where Victor ignored Reed Richards'
 * warning and blew up his own lab... Doom's pride caused the tragedy—and
 * his ego blamed Steve."
 * ============================================================================ */
export const P1Beat7ComicParallel1964: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const egoBlame = frame >= 192; // 11663 - 11471

  return (
    <AbsoluteFill style={{ backgroundColor: PALETTE.bgDeep, overflow: "hidden" }}>
      <BlueprintGridBackdrop accent={PALETTE.gold} opacity={0.14} />
      <VignetteOverlay strength={0.74} />

      <div
        style={{
          position: "absolute",
          inset: "64px 80px",
          display: "grid",
          gridTemplateColumns: "minmax(0, 1.15fr) minmax(0, 1fr)",
          gap: 28,
        }}
      >
        {/* Left: Real 1964 Fantastic Four Annual #2 Jack Kirby Comic Panels */}
        <div
          style={{
            display: "grid",
            gridTemplateRows: "auto minmax(0, 1fr) auto",
            gap: 14,
            minHeight: 0,
            padding: 20,
            borderRadius: 16,
            backgroundColor: "rgba(12, 16, 24, 0.94)",
            border: `2px solid ${PALETTE.gold}`,
          }}
        >
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <span style={{ fontFamily: FONT_MONO, fontSize: 17, fontWeight: 700, color: PALETTE.gold }}>
              FANTASTIC FOUR ANNUAL #2 // JULY 1964
            </span>
            <span style={{ fontFamily: FONT_MONO, fontSize: 15, color: PALETTE.textMuted }}>
              LEE &amp; KIRBY
            </span>
          </div>

          <div
            style={{
              position: "relative",
              minHeight: 0,
              borderRadius: 10,
              overflow: "hidden",
              backgroundColor: "#0a0e16",
              border: `1px solid ${PALETTE.borderSubtle}`,
            }}
          >
            <Img
              src={staticFile("images/part1/ff_annual2_explosion.jpg")}
              style={{
                width: "100%",
                height: "100%",
                objectFit: "contain",
              }}
            />
          </div>

          <div style={{ fontFamily: FONT_SANS, fontSize: 21, color: PALETTE.textPrimary, fontWeight: 600 }}>
            &ldquo;For Reed had been RIGHT! Von Doom&apos;s equations were a few decimals off...&rdquo;
          </div>
        </div>

        {/* Right: MCU Echo — Pride & Ego Blamed Steve */}
        <div
          style={{
            position: "relative",
            minHeight: 0,
            borderRadius: 16,
            overflow: "hidden",
            border: `2px solid ${egoBlame ? PALETTE.crimsonBright : PALETTE.emeraldBright}`,
          }}
        >
          <Img
            src={staticFile("images/part1/steve_doom_confrontation.jpg")}
            style={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
              objectPosition: "52% 20%",
              willChange: "transform",
              transform: `scale(${interpolate(frame, [0, 306], [1.02, 1.07], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
              })}) translateZ(0)`,
            }}
          />
          <AbsoluteFill
            style={{
              background:
                "linear-gradient(180deg, rgba(10,8,12,0.12) 48%, rgba(10,8,12,0.96) 100%)",
            }}
          />
          <div style={{ position: "absolute", left: 30, right: 30, bottom: 26 }}>
            {egoBlame && (
              <div style={{ marginBottom: 14 }}>
                <KineticStamp
                  text="EGO BLAMED STEVE"
                  color={PALETTE.crimsonBright}
                  delayFrames={Math.round(0.05 * fps)}
                  rotateDeg={-2}
                  style={{ fontSize: 36, padding: "8px 18px" }}
                />
              </div>
            )}
            <div style={{ fontFamily: FONT_MONO, fontSize: 18, fontWeight: 700, color: PALETTE.amber }}>
              60-YEAR COMIC PARALLEL
            </div>
            <div style={{ fontFamily: FONT_DISPLAY, fontSize: 48, fontWeight: 700, color: PALETTE.textPrimary, lineHeight: 1.02 }}>
              PRIDE CAUSED THE TRAGEDY
            </div>
            <div style={{ fontFamily: FONT_SANS, fontSize: 20, color: PALETTE.textMuted, marginTop: 6 }}>
              Victor refused to accept his own math error — and built a war around a lie.
            </div>
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

/* ============================================================================
 * BEAT 1.8 (f1800..f2002 | global f11777..f11979): Joe Russo's Quote
 * "Joe Russo even hinted at it, saying... 'Nobody's asked Doom yet for his
 * evidence on how Steve murdered his family.'"
 * ============================================================================ */
export const P1Beat8JoeRussoQuote: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const quoteIn = frame >= 75;
  const zeroProof = frame >= 120;

  return (
    <AbsoluteFill style={{ backgroundColor: PALETTE.bgDeep, overflow: "hidden" }}>
      <BlueprintGridBackdrop accent={PALETTE.amber} opacity={0.14} />
      <VignetteOverlay strength={0.74} />

      <div
        style={{
          position: "absolute",
          inset: "74px 86px",
          display: "grid",
          gridTemplateColumns: "minmax(0, 0.85fr) minmax(0, 1.35fr)",
          gap: 36,
        }}
      >
        {/* Left: Joe Russo Photo */}
        <div
          style={{
            position: "relative",
            minHeight: 0,
            borderRadius: 16,
            overflow: "hidden",
            border: `2px solid ${PALETTE.amber}`,
          }}
        >
          <Img
            src={staticFile("images/part3/joe_russo.jpg")}
            style={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
              objectPosition: "50% 18%",
              willChange: "transform",
              transform: `scale(${interpolate(frame, [0, 202], [1.02, 1.07], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
              })}) translateZ(0)`,
            }}
          />
          <AbsoluteFill
            style={{
              background:
                "linear-gradient(180deg, rgba(12,10,8,0.1) 52%, rgba(12,10,8,0.95) 100%)",
            }}
          />
          <div style={{ position: "absolute", left: 28, right: 28, bottom: 24 }}>
            <div style={{ fontFamily: FONT_MONO, fontSize: 17, fontWeight: 700, color: PALETTE.amber }}>
              DIRECTOR COMMENTARY
            </div>
            <div style={{ fontFamily: FONT_DISPLAY, fontSize: 48, fontWeight: 700, color: PALETTE.textPrimary }}>
              JOE RUSSO
            </div>
          </div>
        </div>

        {/* Right: Verbatim Quote Card */}
        <div
          style={{
            position: "relative",
            borderRadius: 18,
            backgroundColor: "rgba(11, 15, 22, 0.94)",
            border: `2px solid ${zeroProof ? PALETTE.crimsonBright : PALETTE.borderSubtle}`,
            padding: "48px 50px",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
          }}
        >
          <div style={{ fontFamily: FONT_MONO, fontSize: 19, fontWeight: 700, color: PALETTE.cyan, letterSpacing: "0.14em" }}>
            POST-DOOMSDAY INTERVIEW // THE TELLTALE HINT
          </div>

          <div
            style={{
              fontFamily: FONT_DISPLAY,
              fontSize: 60,
              fontWeight: 700,
              lineHeight: 1.08,
              color: PALETTE.textPrimary,
              opacity: quoteIn ? 1 : 0.45,
            }}
          >
            &ldquo;Nobody&apos;s asked Doom yet for his{" "}
            <span style={{ color: PALETTE.gold }}>evidence</span> on how Steve{" "}
            <span style={{ color: PALETTE.crimsonBright }}>murdered</span> his family.&rdquo;
          </div>

          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
            <span style={{ fontFamily: FONT_MONO, fontSize: 17, color: PALETTE.textMuted }}>
              CHECK THE CHALKBOARD EQUATIONS
            </span>
            {zeroProof && (
              <KineticStamp
                text="ZERO EVIDENCE"
                color={PALETTE.crimsonBright}
                delayFrames={Math.round(0.04 * fps)}
                rotateDeg={-2}
                style={{ fontSize: 32, padding: "8px 18px" }}
              />
            )}
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

/* ============================================================================
 * BEAT 1.9 (f2002..f2290 | global f11979..f12267): The Audit Shatters Doom
 * "Imagine the climax of Secret Wars. Reed or Tony audits Doom's Earth-828
 * equations and holds up that flawed number. Doom's myth shatters in an
 * instant."
 * ============================================================================ */
export const P1Beat9AuditShattersMyth: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const auditHeld = frame >= 80;
  const shattered = frame >= 226; // 12205 - 11979

  return (
    <AbsoluteFill style={{ backgroundColor: PALETTE.bgDeep, overflow: "hidden" }}>
      <BlueprintGridBackdrop accent={PALETTE.crimson} opacity={0.14} />
      <VignetteOverlay strength={0.76} />

      <div
        style={{
          position: "absolute",
          inset: "60px 76px",
          display: "grid",
          gridTemplateRows: "auto minmax(0, 1fr)",
          gap: 24,
        }}
      >
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end" }}>
          <div>
            <div style={{ fontFamily: FONT_MONO, fontSize: 19, fontWeight: 700, color: PALETTE.cyan, letterSpacing: "0.14em" }}>
              SECRET WARS CLIMAX // PUBLIC AUDIT
            </div>
            <div style={{ fontFamily: FONT_DISPLAY, fontSize: 60, fontWeight: 700, color: PALETTE.textPrimary, lineHeight: 0.96 }}>
              HOLDING UP <span style={{ color: PALETTE.gold }}>2.0024</span> BEFORE BATTLEWORLD
            </div>
          </div>
          {auditHeld && (
            <div
              style={{
                padding: "8px 18px",
                borderRadius: 10,
                backgroundColor: "rgba(244, 63, 94, 0.14)",
                border: `1.5px solid ${PALETTE.crimsonBright}`,
                fontFamily: FONT_MONO,
                fontSize: 19,
                fontWeight: 700,
                color: PALETTE.crimsonBright,
              }}
            >
              2.0024 ≠ 2.0023
            </div>
          )}
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "minmax(0, 1fr) minmax(0, 1fr) minmax(0, 1.08fr)",
            gap: 22,
            minHeight: 0,
          }}
        >
          {/* Card 1: Reed Richards Chalkboard */}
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
              src={staticFile("images/part1/reed_chalkboard_first_steps.jpg")}
              style={{
                width: "100%",
                height: "100%",
                objectFit: "cover",
                objectPosition: "94% 20%",
              }}
            />
            <AbsoluteFill
              style={{
                background:
                  "linear-gradient(180deg, rgba(6,12,18,0.08) 46%, rgba(6,12,18,0.95) 100%)",
              }}
            />
            <div style={{ position: "absolute", left: 24, right: 24, bottom: 22 }}>
              <div style={{ fontFamily: FONT_MONO, fontSize: 16, fontWeight: 700, color: PALETTE.cyan }}>
                AUDITOR 01 // EARTH-828
              </div>
              <div style={{ fontFamily: FONT_DISPLAY, fontSize: 40, fontWeight: 700, color: PALETTE.textPrimary }}>
                REED RICHARDS
              </div>
            </div>
          </div>

          {/* Card 2: Tony Stark */}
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
              src={staticFile("images/part3/tony_endgame.jpg")}
              style={{
                width: "100%",
                height: "100%",
                objectFit: "cover",
                objectPosition: "50% 18%",
              }}
            />
            <AbsoluteFill
              style={{
                background:
                  "linear-gradient(180deg, rgba(14,10,6,0.08) 46%, rgba(12,10,6,0.95) 100%)",
              }}
            />
            <div style={{ position: "absolute", left: 24, right: 24, bottom: 22 }}>
              <div style={{ fontFamily: FONT_MONO, fontSize: 16, fontWeight: 700, color: PALETTE.amber }}>
                AUDITOR 02 // EARTH-1438
              </div>
              <div style={{ fontFamily: FONT_DISPLAY, fontSize: 40, fontWeight: 700, color: PALETTE.textPrimary }}>
                TONY STARK
              </div>
            </div>
          </div>

          {/* Card 3: God Emperor Doom Shatters */}
          <div
            style={{
              position: "relative",
              minHeight: 0,
              borderRadius: 14,
              overflow: "hidden",
              border: `2.5px solid ${shattered ? PALETTE.crimsonBright : PALETTE.emeraldBright}`,
            }}
          >
            <Img
              src={staticFile("images/part2/god_emperor_doom_throne.jpg")}
              style={{
                width: "100%",
                height: "100%",
                objectFit: "cover",
                objectPosition: "50% 25%",
              }}
            />
            <AbsoluteFill
              style={{
                background:
                  "linear-gradient(180deg, rgba(16,6,8,0.12) 45%, rgba(12,6,8,0.96) 100%)",
              }}
            />
            <div style={{ position: "absolute", left: 24, right: 24, bottom: 22 }}>
              {shattered && (
                <div style={{ marginBottom: 12 }}>
                  <KineticStamp
                    text="MYTH SHATTERS"
                    color={PALETTE.crimsonBright}
                    delayFrames={Math.round(0.03 * fps)}
                    rotateDeg={-3}
                    style={{ fontSize: 34, padding: "8px 16px" }}
                  />
                </div>
              )}
              <div style={{ fontFamily: FONT_MONO, fontSize: 16, fontWeight: 700, color: PALETTE.crimsonBright }}>
                EMPIRE BUILT ON A LIE
              </div>
              <div style={{ fontFamily: FONT_DISPLAY, fontSize: 40, fontWeight: 700, color: PALETTE.textPrimary }}>
                GOD EMPEROR EXPOSED
              </div>
            </div>
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

/* ============================================================================
 * BEAT 1.10 (f2290..f2530 | global f12267..f12507): Worthy Nomad & Mjolnir
 * "The guilt holding Steve back vanishes. Across Battleworld's dirt, Nomad
 * opens his hand... and Mjolnir finally flies home."
 * ============================================================================ */
export const P1Beat10MjolnirFliesHome: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const phaseOpenHand = frame >= 87; // 12354 - 12267
  const fliesHome = frame >= 180; // ~12447

  return (
    <AbsoluteFill style={{ backgroundColor: PALETTE.bgDeep, overflow: "hidden" }}>
      <BlueprintGridBackdrop accent={fliesHome ? PALETTE.cyan : PALETTE.gold} opacity={0.16} />
      <RisingEmbers colorMode={fliesHome ? "mixed" : "amber"} />
      <VignetteOverlay strength={0.74} />

      {!fliesHome ? (
        <div
          style={{
            position: "absolute",
            inset: "68px 80px",
            display: "grid",
            gridTemplateColumns: "minmax(0, 1fr) minmax(0, 1fr)",
            gap: 28,
          }}
        >
          {/* Left: Guilt Vanishes */}
          <div
            style={{
              position: "relative",
              minHeight: 0,
              borderRadius: 14,
              overflow: "hidden",
              border: `2px solid ${PALETTE.emeraldBright}`,
            }}
          >
            <Img
              src={staticFile("images/part1/nomad_doomsday.jpg")}
              style={{
                width: "100%",
                height: "100%",
                objectFit: "cover",
                objectPosition: "22% 20%",
              }}
            />
            <AbsoluteFill
              style={{
                background:
                  "linear-gradient(180deg, rgba(6,12,10,0.08) 48%, rgba(6,12,10,0.95) 100%)",
              }}
            />
            <div style={{ position: "absolute", left: 30, right: 30, bottom: 26 }}>
              <div style={{ marginBottom: 14 }}>
                <KineticStamp
                  text="GUILT BROKEN"
                  color={PALETTE.emeraldBright}
                  delayFrames={Math.round(0.1 * fps)}
                  rotateDeg={-2}
                  style={{ fontSize: 36, padding: "8px 18px" }}
                />
              </div>
              <div style={{ fontFamily: FONT_MONO, fontSize: 18, fontWeight: 700, color: PALETTE.emeraldBright }}>
                INNOCENCE PROVEN
              </div>
              <div style={{ fontFamily: FONT_DISPLAY, fontSize: 50, fontWeight: 700, color: PALETTE.textPrimary }}>
                THE WEIGHT VANISHES
              </div>
            </div>
          </div>

          {/* Right: Nomad Opens His Hand */}
          <div
            style={{
              position: "relative",
              minHeight: 0,
              borderRadius: 14,
              overflow: "hidden",
              border: `2.5px solid ${phaseOpenHand ? PALETTE.gold : PALETTE.borderSubtle}`,
            }}
          >
            <Img
              src={staticFile("images/part1/steve_mjolnir_doomsday.jpg")}
              style={{
                width: "100%",
                height: "100%",
                objectFit: "cover",
                objectPosition: "42% 24%",
                willChange: "transform",
                transform: `scale(${interpolate(frame, [0, 180], [1.02, 1.09], {
                  extrapolateLeft: "clamp",
                  extrapolateRight: "clamp",
                })}) translateZ(0)`,
              }}
            />
            <AbsoluteFill
              style={{
                background:
                  "linear-gradient(180deg, rgba(10,12,16,0.08) 46%, rgba(8,10,14,0.95) 100%)",
              }}
            />
            <div style={{ position: "absolute", left: 30, right: 30, bottom: 26 }}>
              <div style={{ fontFamily: FONT_MONO, fontSize: 18, fontWeight: 700, color: PALETTE.gold }}>
                BATTLEWORLD&apos;S DIRT
              </div>
              <div style={{ fontFamily: FONT_DISPLAY, fontSize: 50, fontWeight: 700, color: PALETTE.textPrimary }}>
                NOMAD OPENS HIS HAND...
              </div>
            </div>
          </div>
        </div>
      ) : (
        /* Full Heroic Climax: Mjolnir Flies Home */
        <div
          style={{
            position: "absolute",
            inset: "58px 80px",
            display: "grid",
            gridTemplateColumns: "minmax(0, 1.45fr) minmax(0, 0.85fr)",
            gap: 24,
          }}
        >
          <div
            style={{
              position: "relative",
              minHeight: 0,
              borderRadius: 16,
              overflow: "hidden",
              border: `3px solid ${PALETTE.cyan}`,
              boxShadow: "0 0 60px rgba(34, 211, 238, 0.32)",
            }}
          >
            <Img
              src={staticFile("images/part1/cap_mjolnir_endgame.jpg")}
              style={{
                width: "100%",
                height: "100%",
                objectFit: "cover",
                objectPosition: "50% 35%",
                willChange: "transform",
                transform: `scale(${interpolate(frame, [180, 240], [1.02, 1.09], {
                  extrapolateLeft: "clamp",
                  extrapolateRight: "clamp",
                })}) translateZ(0)`,
              }}
            />
            <AbsoluteFill
              style={{
                background:
                  "linear-gradient(180deg, rgba(6,12,18,0.06) 50%, rgba(6,12,18,0.94) 100%)",
              }}
            />
            <div style={{ position: "absolute", left: 32, right: 32, bottom: 26 }}>
              <div style={{ marginBottom: 14 }}>
                <KineticStamp
                  text="WORTHY AGAIN"
                  color={PALETTE.cyan}
                  delayFrames={Math.round(0.03 * fps)}
                  rotateDeg={-2}
                  style={{ fontSize: 44, padding: "10px 24px" }}
                />
              </div>
              <div style={{ fontFamily: FONT_DISPLAY, fontSize: 62, fontWeight: 700, color: PALETTE.textPrimary }}>
                MJOLNIR FLIES HOME
              </div>
            </div>
          </div>

          <div
            style={{
              position: "relative",
              minHeight: 0,
              borderRadius: 16,
              overflow: "hidden",
              border: `2.5px solid ${PALETTE.gold}`,
            }}
          >
            <Img
              src={staticFile("images/part1/nomad_steve_iw.jpg")}
              style={{
                width: "100%",
                height: "100%",
                objectFit: "cover",
                objectPosition: "92% 16%",
              }}
            />
            <AbsoluteFill
              style={{
                background:
                  "linear-gradient(180deg, rgba(6,10,14,0.08) 54%, rgba(6,10,14,0.94) 100%)",
              }}
            />
            <div style={{ position: "absolute", left: 26, right: 26, bottom: 24 }}>
              <div style={{ fontFamily: FONT_MONO, fontSize: 17, fontWeight: 700, color: PALETTE.gold }}>
                THE WORTHY NOMAD
              </div>
              <div style={{ fontFamily: FONT_DISPLAY, fontSize: 44, fontWeight: 700, color: PALETTE.textPrimary }}>
                BACK IN BATTLE
              </div>
            </div>
          </div>
        </div>
      )}
    </AbsoluteFill>
  );
};

/* ============================================================================
 * BEAT 1.11 (f2530..f2715 | global f12507..f12692): Who Deserves Final Blow?
 * "Who deserves the final blow against Doom—Earth-1438 Tony and Nomad,
 * or Reed Richards and Franklin?"
 * ============================================================================ */
export const P1Beat11FinalBlowChoice: React.FC = () => {
  const frame = useCurrentFrame();
  const teamAFocus = frame < 95;

  return (
    <AbsoluteFill style={{ backgroundColor: PALETTE.bgDeep, overflow: "hidden" }}>
      <BlueprintGridBackdrop accent={PALETTE.gold} opacity={0.14} />
      <VignetteOverlay strength={0.76} />

      <div
        style={{
          position: "absolute",
          inset: "58px 76px",
          display: "grid",
          gridTemplateRows: "auto minmax(0, 1fr)",
          gap: 24,
        }}
      >
        <div style={{ textAlign: "center" }}>
          <div style={{ fontFamily: FONT_MONO, fontSize: 19, fontWeight: 700, color: PALETTE.amber, letterSpacing: "0.16em" }}>
            THE SECRET WARS QUESTION
          </div>
          <div style={{ fontFamily: FONT_DISPLAY, fontSize: 66, fontWeight: 700, color: PALETTE.textPrimary, lineHeight: 0.96 }}>
            WHO DESERVES THE <span style={{ color: PALETTE.gold }}>FINAL BLOW</span> AGAINST DOOM?
          </div>
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "minmax(0, 1fr) auto minmax(0, 1fr)",
            gap: 22,
            minHeight: 0,
            alignItems: "stretch",
          }}
        >
          {/* Team A: Earth-1438 Tony & Nomad */}
          <div
            style={{
              display: "grid",
              gridTemplateRows: "minmax(0, 1fr) auto",
              gap: 14,
              padding: 18,
              borderRadius: 16,
              backgroundColor: "rgba(10, 15, 22, 0.92)",
              border: `2.5px solid ${teamAFocus ? PALETTE.cyan : PALETTE.borderSubtle}`,
              minHeight: 0,
            }}
          >
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "minmax(0, 1fr) minmax(0, 1fr)",
                gap: 12,
                minHeight: 0,
              }}
            >
              <div style={{ position: "relative", minHeight: 0, borderRadius: 10, overflow: "hidden" }}>
                <Img
                  src={staticFile("images/part3/ironman_616.jpg")}
                  style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "50% 20%" }}
                />
              </div>
              <div style={{ position: "relative", minHeight: 0, borderRadius: 10, overflow: "hidden" }}>
                <Img
                  src={staticFile("images/cold_steve_real.jpg")}
                  style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "50% 18%" }}
                />
              </div>
            </div>
            <div>
              <div style={{ fontFamily: FONT_MONO, fontSize: 16, fontWeight: 700, color: PALETTE.cyan }}>
                OPTION A // MCU ORIGINS
              </div>
              <div style={{ fontFamily: FONT_DISPLAY, fontSize: 44, fontWeight: 700, color: PALETTE.textPrimary }}>
                EARTH-1438 TONY &amp; NOMAD
              </div>
            </div>
          </div>

          {/* Center OR Divider */}
          <div style={{ display: "flex", alignItems: "center", justifyContent: "center" }}>
            <div
              style={{
                width: 78,
                height: 78,
                borderRadius: "50%",
                backgroundColor: "rgba(250, 204, 21, 0.14)",
                border: `2px solid ${PALETTE.gold}`,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontFamily: FONT_DISPLAY,
                fontSize: 38,
                fontWeight: 700,
                color: PALETTE.gold,
              }}
            >
              OR
            </div>
          </div>

          {/* Team B: Reed Richards & Franklin */}
          <div
            style={{
              display: "grid",
              gridTemplateRows: "minmax(0, 1fr) auto",
              gap: 14,
              padding: 18,
              borderRadius: 16,
              backgroundColor: "rgba(10, 15, 22, 0.92)",
              border: `2.5px solid ${!teamAFocus ? PALETTE.emeraldBright : PALETTE.borderSubtle}`,
              minHeight: 0,
            }}
          >
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "minmax(0, 1fr) minmax(0, 1fr)",
                gap: 12,
                minHeight: 0,
              }}
            >
              <div style={{ position: "relative", minHeight: 0, borderRadius: 10, overflow: "hidden" }}>
                <Img
                  src={staticFile("images/part5/reed_richards.jpg")}
                  style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "50% 18%" }}
                />
              </div>
              <div style={{ position: "relative", minHeight: 0, borderRadius: 10, overflow: "hidden" }}>
                <Img
                  src={staticFile("images/part5/noah_jupe.jpg")}
                  style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "50% 18%" }}
                />
              </div>
            </div>
            <div>
              <div style={{ fontFamily: FONT_MONO, fontSize: 16, fontWeight: 700, color: PALETTE.emeraldBright }}>
                OPTION B // FANTASTIC FOUR LEGACY
              </div>
              <div style={{ fontFamily: FONT_DISPLAY, fontSize: 44, fontWeight: 700, color: PALETTE.textPrimary }}>
                REED RICHARDS &amp; FRANKLIN
              </div>
            </div>
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

/* ============================================================================
 * BEAT 1.12 (f2715..f2827 | global f12692..f12804): randrop Outro
 * "Tell me in the comments, and subscribe to randrop for what we uncover next."
 * ============================================================================ */
export const P1Beat12RandropOutro: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const ctaOpacity = interpolate(frame, [0, 14], [0.25, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const ctaScale = interpolate(frame, [0, 18], [0.96, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.16, 1, 0.3, 1),
  });

  const recap = [
    { num: "#05", label: "TIME JUMP", img: "images/part5/young_franklin.jpg" },
    { num: "#04", label: "LOKI'S TRAP", img: "images/part4/loki_throne_s2.jpg" },
    { num: "#03", label: "EARTH-1438", img: "images/part3/ironman_616.jpg" },
    { num: "#02", label: "VALHALLA", img: "images/part2/rune_king_thor_ravens.jpg" },
    { num: "#01", label: "2.0024 PROOF", img: "images/part1/cap_mjolnir_endgame.jpg" },
  ];

  return (
    <AbsoluteFill style={{ backgroundColor: PALETTE.bgDeep, overflow: "hidden" }}>
      <BlueprintGridBackdrop accent={PALETTE.emeraldBright} opacity={0.18} />
      <RisingEmbers colorMode="emerald" />
      <VignetteOverlay strength={0.78} />

      <div
        style={{
          position: "absolute",
          inset: "68px 86px",
          display: "grid",
          gridTemplateRows: "minmax(0, 1fr) auto",
          gap: 32,
        }}
      >
        {/* Main Subscribe CTA */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            textAlign: "center",
            gap: 18,
            opacity: ctaOpacity,
            transform: `scale(${ctaScale}) translateZ(0)`,
          }}
        >
          <div style={{ fontFamily: FONT_MONO, fontSize: 22, fontWeight: 700, color: PALETTE.amber, letterSpacing: "0.2em" }}>
            DROP YOUR THEORY IN THE COMMENTS
          </div>

          <div
            style={{
              fontFamily: FONT_DISPLAY,
              fontSize: 108,
              fontWeight: 700,
              lineHeight: 0.94,
              color: PALETTE.textPrimary,
              textShadow: "0 12px 42px rgba(0,0,0,0.85)",
            }}
          >
            SUBSCRIBE TO <span style={{ color: PALETTE.emeraldBright }}>RANDROP</span>
          </div>

          <div style={{ marginTop: 6 }}>
            <KineticStamp
              text="FOR WHAT WE UNCOVER NEXT"
              color={PALETTE.gold}
              delayFrames={Math.round(0.15 * fps)}
              rotateDeg={0}
              style={{ fontSize: 34, padding: "10px 26px" }}
            />
          </div>
        </div>

        {/* 5-Part Series Strip */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(5, minmax(0, 1fr))",
            gap: 16,
            height: 210,
          }}
        >
          {recap.map((item) => (
            <div
              key={item.num}
              style={{
                position: "relative",
                minHeight: 0,
                borderRadius: 12,
                overflow: "hidden",
                border: `1.5px solid ${item.num === "#01" ? PALETTE.gold : PALETTE.borderSubtle}`,
              }}
            >
              <Img
                src={staticFile(item.img)}
                style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "50% 25%" }}
              />
              <AbsoluteFill
                style={{
                  background:
                    "linear-gradient(180deg, rgba(6,10,14,0.12) 30%, rgba(6,10,14,0.95) 100%)",
                }}
              />
              <div style={{ position: "absolute", left: 16, right: 16, bottom: 14 }}>
                <div style={{ fontFamily: FONT_MONO, fontSize: 15, fontWeight: 700, color: PALETTE.gold }}>
                  {item.num}
                </div>
                <div style={{ fontFamily: FONT_DISPLAY, fontSize: 28, fontWeight: 700, color: PALETTE.textPrimary }}>
                  {item.label}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </AbsoluteFill>
  );
};
