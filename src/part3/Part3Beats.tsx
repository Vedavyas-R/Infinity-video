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
 * BEAT 3.1 (f0..f101 | global f5711..f5812): #03 Title Card
 * "Number three. The Earth-1438 Life Raft."
 * ============================================================================ */
export const P3Beat1TitleCard: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  return (
    <AbsoluteFill style={{ backgroundColor: PALETTE.bgDeep, overflow: "hidden" }}>
      <BlueprintGridBackdrop accent={PALETTE.cyan} opacity={0.14} />
      <Img
        src={staticFile("images/cold_pod_crash.jpg")}
        style={{
          width: "100%",
          height: "100%",
          objectFit: "cover",
          objectPosition: "50% 45%",
          willChange: "transform",
          scale: interpolate(frame, [0, 101], [1.03, 1.1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
          opacity: 0.44,
        }}
      />
      <AbsoluteFill
        style={{
          background:
            "radial-gradient(circle at 50% 50%, rgba(56, 189, 248, 0.16) 0%, rgba(6, 10, 14, 0.88) 76%)",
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
            color: PALETTE.cyan,
            textShadow: "0 0 48px rgba(56, 189, 248, 0.38)",
            opacity: interpolate(frame, [0, 10], [0, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            }),
            scale: interpolate(frame, [0, 14], [0.85, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
              easing: Easing.bezier(0.16, 1, 0.3, 1),
              output: "perceptual-scale",
            }),
          }}
        >
          #03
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
            opacity: interpolate(
              frame,
              [Math.round(0.7 * fps), Math.round(1.1 * fps)],
              [0, 1],
              { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
            ),
            translate: `0px ${interpolate(
              frame,
              [Math.round(0.7 * fps), Math.round(1.2 * fps)],
              [26, 0],
              {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
                easing: Easing.bezier(0.16, 1, 0.3, 1),
              },
            )}px`,
          }}
        >
          THE <span style={{ color: PALETTE.cyan }}>EARTH-1438</span>{" "}
          <span style={{ color: PALETTE.gold }}>LIFE RAFT</span>
        </div>
      </div>
    </AbsoluteFill>
  );
};

/* ============================================================================
 * BEAT 3.2 (f101..f192 | global f5812..f5903): Slipped Past The Spell
 * "Every rebellion needs someone who slipped past the spell."
 * ============================================================================ */
export const P3Beat2SlippedPastSpell: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const stampShow = frame >= 42;

  return (
    <AbsoluteFill style={{ backgroundColor: PALETTE.bgDeep, overflow: "hidden" }}>
      <Img
        src={staticFile("images/cold_battleworld_planet.jpg")}
        style={{
          width: "100%",
          height: "100%",
          objectFit: "cover",
          willChange: "transform",
          scale: interpolate(frame, [0, 91], [1.02, 1.09], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
        }}
      />
      <AbsoluteFill
        style={{
          background:
            "linear-gradient(180deg, rgba(6,10,14,0.34) 0%, rgba(6,10,14,0.18) 44%, rgba(6,10,14,0.92) 100%)",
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
            REBELLION CATALYST // OUTSIDER VARIABLE
          </div>
          <div
            style={{
              fontFamily: FONT_DISPLAY,
              fontSize: 76,
              fontWeight: 700,
              lineHeight: 0.98,
              color: PALETTE.textPrimary,
              textShadow: "0 10px 30px rgba(0,0,0,0.92)",
            }}
          >
            OUTSIDE DOOM&apos;S <span style={{ color: PALETTE.cyan }}>MEMORY WIPE</span>
          </div>
        </div>

        {stampShow && (
          <KineticStamp
            text="SLIPPED PAST THE SPELL"
            color={PALETTE.cyan}
            delayFrames={Math.round(0.05 * fps)}
            rotateDeg={-2}
          />
        )}
      </div>
    </AbsoluteFill>
  );
};

/* ============================================================================
 * BEAT 3.3 (f192..f324 | global f5903..f6035): AC/DC Cue
 * "In Doomsday's final shot, AC/DC announces who survived."
 * ============================================================================ */
const EQ_BARS = [0.42, 0.85, 0.63, 0.96, 0.54, 0.88, 0.72, 0.92, 0.48, 0.79, 0.65, 0.9];

export const P3Beat3AcdcCue: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const stampShow = frame >= 48;

  return (
    <AbsoluteFill style={{ backgroundColor: PALETTE.bgDeep, overflow: "hidden" }}>
      <BlueprintGridBackdrop accent={PALETTE.amber} opacity={0.14} />
      <VignetteOverlay strength={0.72} />

      <div
        style={{
          position: "absolute",
          inset: "82px 88px",
          display: "grid",
          gridTemplateColumns: "1.2fr 0.8fr",
          gridTemplateRows: "minmax(0, 1fr)",
          gap: 36,
          alignItems: "stretch",
        }}
      >
        {/* Left: Real AC/DC Live Stadium Photo */}
        <div
          style={{
            position: "relative",
            minHeight: 0,
            borderRadius: 14,
            overflow: "hidden",
            border: `2px solid ${PALETTE.amber}`,
            boxShadow: "0 20px 50px rgba(0,0,0,0.75)",
          }}
        >
          <Img
            src={staticFile("images/part3/acdc_concert.jpg")}
            style={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
              objectPosition: "50% 35%",
              willChange: "transform",
              scale: interpolate(frame, [0, 132], [1.01, 1.07], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
              }),
            }}
          />
          <AbsoluteFill
            style={{
              background:
                "linear-gradient(180deg, rgba(6,10,14,0.12) 48%, rgba(12,8,4,0.95) 100%)",
            }}
          />
          <div style={{ position: "absolute", left: 32, right: 32, bottom: 28 }}>
            <div style={{ fontFamily: FONT_MONO, fontSize: 19, fontWeight: 700, color: PALETTE.amber }}>
              DOOMSDAY FINAL SHOT // SONIC SIGNATURE
            </div>
            <div style={{ fontFamily: FONT_DISPLAY, fontSize: 54, fontWeight: 700, color: PALETTE.textPrimary }}>
              AC/DC ANNOUNCES THE SURVIVOR
            </div>
          </div>
        </div>

        {/* Right: Back in Black Album Art + Equalizer */}
        <div
          style={{
            position: "relative",
            minHeight: 0,
            borderRadius: 14,
            overflow: "hidden",
            border: `2px solid ${PALETTE.gold}`,
            backgroundColor: "#0a0c10",
            display: "grid",
            gridTemplateRows: "minmax(0, 1fr) auto",
            padding: 28,
            gap: 20,
          }}
        >
          <div
            style={{
              minHeight: 0,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              gap: 14,
            }}
          >
            <div
              style={{
                position: "relative",
                height: "100%",
                maxHeight: 490,
                aspectRatio: "1 / 1",
                borderRadius: 10,
                overflow: "hidden",
                border: "2px solid rgba(250, 204, 21, 0.35)",
                boxShadow: "0 16px 36px rgba(0,0,0,0.7)",
              }}
            >
              <Img
                src={staticFile("images/part3/acdc_back_in_black.jpg")}
                style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "50% 42%" }}
              />
            </div>
            <div style={{ fontFamily: FONT_MONO, fontSize: 18, fontWeight: 700, color: PALETTE.amber, letterSpacing: "0.14em" }}>
              IRON MAN (2008) // DOOMSDAY NEEDLE DROP
            </div>
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: 14, alignItems: "center" }}>
            <div
              style={{
                width: "100%",
                height: 64,
                display: "flex",
                alignItems: "flex-end",
                justifyContent: "space-between",
                gap: 8,
                padding: "0 8px",
              }}
            >
              {EQ_BARS.map((base, idx) => {
                const wave = 0.45 + 0.55 * Math.abs(Math.sin(frame * 0.28 + idx * 0.9));
                const hPct = Math.round(base * wave * 100);
                return (
                  <div
                    key={idx}
                    style={{
                      flex: 1,
                      height: `${Math.max(18, hPct)}%`,
                      borderRadius: 4,
                      background: idx % 2 === 0 ? PALETTE.amber : PALETTE.gold,
                    }}
                  />
                );
              })}
            </div>

            {stampShow && (
              <KineticStamp
                text="BACK IN BLACK"
                color={PALETTE.gold}
                delayFrames={Math.round(0.05 * fps)}
                rotateDeg={-1.5}
              />
            )}
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

/* ============================================================================
 * BEAT 3.4 (f324..f454 | global f6035..f6165): Not Earth-616's Iron Man
 * "That battered Stark Solutions pod didn't carry Earth-616's Iron Man."
 * ============================================================================ */
export const P3Beat4Not616: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const denied = frame >= 62;

  return (
    <AbsoluteFill style={{ backgroundColor: PALETTE.bgDeep, overflow: "hidden" }}>
      <BlueprintGridBackdrop accent={PALETTE.crimsonBright} opacity={0.14} />
      <VignetteOverlay strength={0.72} />

      <div
        style={{
          position: "absolute",
          inset: "84px 88px",
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gridTemplateRows: "minmax(0, 1fr)",
          gap: 36,
        }}
      >
        {/* Left: Battered Stark Solutions Pod */}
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
            src={staticFile("images/cold_pod_crash.jpg")}
            style={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
              willChange: "transform",
              scale: interpolate(frame, [0, 130], [1.01, 1.08], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
              }),
            }}
          />
          <AbsoluteFill
            style={{ background: "linear-gradient(180deg, rgba(6,10,14,0.12) 50%, rgba(6,10,14,0.95) 100%)" }}
          />
          <div style={{ position: "absolute", left: 32, right: 32, bottom: 28 }}>
            <div style={{ fontFamily: FONT_MONO, fontSize: 19, fontWeight: 700, color: PALETTE.cyan }}>
              HULL MARKING // STARK SOLUTIONS
            </div>
            <div style={{ fontFamily: FONT_DISPLAY, fontSize: 52, fontWeight: 700, color: PALETTE.textPrimary }}>
              BATTERED ESCAPE POD
            </div>
          </div>
        </div>

        {/* Right: Earth-616 Iron Man */}
        <div
          style={{
            position: "relative",
            minHeight: 0,
            borderRadius: 14,
            overflow: "hidden",
            border: `2px solid ${denied ? PALETTE.crimsonBright : PALETTE.borderSubtle}`,
          }}
        >
          <Img
            src={staticFile("images/part3/ironman_616.jpg")}
            style={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
              objectPosition: "50% 18%",
              opacity: denied ? 0.55 : 0.92,
            }}
          />
          <AbsoluteFill
            style={{ background: "linear-gradient(180deg, rgba(16,6,8,0.14) 46%, rgba(16,6,8,0.96) 100%)" }}
          />
          <div style={{ position: "absolute", left: 32, right: 32, bottom: 28 }}>
            {denied && (
              <div style={{ marginBottom: 14, display: "inline-block" }}>
                <KineticStamp
                  text="NOT EARTH-616"
                  color={PALETTE.crimsonBright}
                  delayFrames={Math.round(0.05 * fps)}
                  rotateDeg={-2}
                />
              </div>
            )}
            <div style={{ fontFamily: FONT_DISPLAY, fontSize: 50, fontWeight: 700, color: PALETTE.textPrimary }}>
              EARTH-616&apos;S IRON MAN
            </div>
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

/* ============================================================================
 * BEAT 3.5 (f454..f549 | global f6165..f6260): Earth-1438 Variant
 * "It carried a Tony Stark variant from Earth-1438."
 * ============================================================================ */
export const P3Beat5Earth1438Variant: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const stampShow = frame >= 34;

  return (
    <AbsoluteFill style={{ backgroundColor: PALETTE.bgDeep, overflow: "hidden" }}>
      <Img
        src={staticFile("images/part3/tony_endgame.jpg")}
        style={{
          width: "100%",
          height: "100%",
          objectFit: "cover",
          objectPosition: "50% 20%",
          willChange: "transform",
          scale: interpolate(frame, [0, 95], [1.01, 1.09], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
        }}
      />
      <AbsoluteFill
        style={{
          background:
            "linear-gradient(180deg, rgba(6,10,14,0.28) 0%, rgba(6,10,14,0.14) 46%, rgba(6,10,14,0.94) 100%)",
        }}
      />
      <RisingEmbers colorMode="amber" />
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
              color: PALETTE.cyan,
              marginBottom: 8,
            }}
          >
            PASSENGER IDENTIFIED // MULTIVERSE VARIANT
          </div>
          <div
            style={{
              fontFamily: FONT_DISPLAY,
              fontSize: 78,
              fontWeight: 700,
              lineHeight: 0.98,
              color: PALETTE.textPrimary,
              textShadow: "0 10px 30px rgba(0,0,0,0.92)",
            }}
          >
            TONY STARK <span style={{ color: PALETTE.gold }}>OF EARTH-1438</span>
          </div>
        </div>

        {stampShow && (
          <KineticStamp
            text="EARTH-1438"
            color={PALETTE.cyan}
            delayFrames={Math.round(0.05 * fps)}
            rotateDeg={-2}
          />
        )}
      </div>
    </AbsoluteFill>
  );
};

/* ============================================================================
 * BEAT 3.6 (f549..f684 | global f6260..f6395): Thousands of Starks Buried
 * "Doom boasted about burying thousands of Starks—so how did this one escape?"
 * ============================================================================ */
export const P3Beat6ThousandsOfStarks: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const escaped = frame >= 76;

  const buriedCount = Math.min(
    2400,
    Math.max(
      1,
      Math.round(
        interpolate(frame, [4, 58], [1, 2400], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
          easing: Easing.bezier(0.16, 1, 0.3, 1),
        }),
      ),
    ),
  );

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
          gridTemplateRows: "minmax(0, 1fr)",
          gap: 36,
        }}
      >
        {/* Left: Doctor Doom */}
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
            src={staticFile("images/part3/doom_witches.jpg")}
            style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "50% 18%" }}
          />
          <AbsoluteFill
            style={{ background: "linear-gradient(180deg, rgba(6,10,14,0.14) 48%, rgba(6,14,10,0.95) 100%)" }}
          />
          <div style={{ position: "absolute", left: 32, right: 32, bottom: 28 }}>
            <div style={{ fontFamily: FONT_MONO, fontSize: 20, fontWeight: 700, color: PALETTE.emeraldBright }}>
              DOOM&apos;S BOAST // STARK VARIANTS BURIED: {buriedCount.toLocaleString()}+
            </div>
            <div style={{ fontFamily: FONT_DISPLAY, fontSize: 52, fontWeight: 700, color: PALETTE.textPrimary }}>
              THOUSANDS ELIMINATED
            </div>
          </div>
        </div>

        {/* Right: Iron Man Graveyard -> How Did One Escape? */}
        <div
          style={{
            position: "relative",
            minHeight: 0,
            borderRadius: 14,
            overflow: "hidden",
            border: `2px solid ${escaped ? PALETTE.gold : PALETTE.crimsonBright}`,
          }}
        >
          <Img
            src={staticFile("images/part3/ironman_graveyard.jpg")}
            style={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
              objectPosition: "50% 20%",
            }}
          />
          <AbsoluteFill
            style={{ background: "linear-gradient(180deg, rgba(14,6,8,0.18) 46%, rgba(10,12,16,0.96) 100%)" }}
          />
          <div style={{ position: "absolute", left: 32, right: 32, bottom: 28 }}>
            {escaped && (
              <div style={{ marginBottom: 14, display: "inline-block" }}>
                <KineticStamp
                  text="ONE SURVIVED"
                  color={PALETTE.gold}
                  delayFrames={Math.round(0.05 * fps)}
                  rotateDeg={-2}
                />
              </div>
            )}
            <div style={{ fontFamily: FONT_DISPLAY, fontSize: 50, fontWeight: 700, color: PALETTE.textPrimary }}>
              HOW DID THIS ONE ESCAPE?
            </div>
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

/* ============================================================================
 * BEAT 3.7 (f684..f788 | global f6395..f6499): Quit Being Iron Man
 * "On Earth-1438, Tony had quit being Iron Man."
 * ============================================================================ */
export const P3Beat7QuitIronMan: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const retired = frame >= 36;

  return (
    <AbsoluteFill style={{ backgroundColor: PALETTE.bgDeep, overflow: "hidden" }}>
      <BlueprintGridBackdrop accent={PALETTE.cyan} opacity={0.14} />
      <VignetteOverlay strength={0.72} />

      <div
        style={{
          position: "absolute",
          inset: "84px 88px",
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gridTemplateRows: "minmax(0, 1fr)",
          gap: 36,
        }}
      >
        {/* Left: Empty Iron Man Suit Retired */}
        <div
          style={{
            position: "relative",
            minHeight: 0,
            borderRadius: 14,
            overflow: "hidden",
            border: `2px solid ${retired ? PALETTE.crimsonBright : PALETTE.borderSubtle}`,
          }}
        >
          <Img
            src={staticFile("images/part3/im_empty_suit.jpg")}
            style={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
              objectPosition: "55% 25%",
              opacity: retired ? 0.5 : 0.92,
            }}
          />
          <AbsoluteFill
            style={{ background: "linear-gradient(180deg, rgba(6,10,14,0.16) 46%, rgba(14,6,8,0.95) 100%)" }}
          />
          <div style={{ position: "absolute", left: 32, right: 32, bottom: 28 }}>
            {retired && (
              <div style={{ marginBottom: 14, display: "inline-block" }}>
                <KineticStamp
                  text="ARMOR RETIRED"
                  color={PALETTE.crimsonBright}
                  delayFrames={Math.round(0.05 * fps)}
                  rotateDeg={-2}
                />
              </div>
            )}
            <div style={{ fontFamily: FONT_DISPLAY, fontSize: 50, fontWeight: 700, color: PALETTE.textPrimary }}>
              NO IRON MAN SUIT
            </div>
          </div>
        </div>

        {/* Right: Suitless Tony Looking at Retired Helmet */}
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
            src={staticFile("images/part3/tony_retired_helmet.jpg")}
            style={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
              objectPosition: "50% 40%",
              willChange: "transform",
              scale: interpolate(frame, [0, 104], [1.01, 1.07], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
              }),
            }}
          />
          <AbsoluteFill
            style={{ background: "linear-gradient(180deg, rgba(6,10,14,0.12) 48%, rgba(6,10,14,0.95) 100%)" }}
          />
          <div style={{ position: "absolute", left: 32, right: 32, bottom: 28 }}>
            <div style={{ fontFamily: FONT_MONO, fontSize: 19, fontWeight: 700, color: PALETTE.cyan }}>
              EARTH-1438 TIMELINE
            </div>
            <div style={{ fontFamily: FONT_DISPLAY, fontSize: 50, fontWeight: 700, color: PALETTE.textPrimary }}>
              WALKED AWAY FOR GOOD
            </div>
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

/* ============================================================================
 * BEAT 3.8 (f788..f957 | global f6499..f6668): Stark Solutions Off The Grid
 * "He launched Stark Solutions, shut it down, and vanished off the grid with no armor signature."
 * ============================================================================ */
export const P3Beat8StarkSolutionsOffGrid: React.FC = () => {
  const frame = useCurrentFrame();

  const steps = [
    { label: "01 // LAUNCHED STARK SOLUTIONS", at: 6 },
    { label: "02 // SHUT THE COMPANY DOWN", at: 54 },
    { label: "03 // VANISHED OFF THE GRID", at: 102 },
  ];
  const noSig = frame >= 124;

  return (
    <AbsoluteFill style={{ backgroundColor: PALETTE.bgDeep, overflow: "hidden" }}>
      <BlueprintGridBackdrop accent={PALETTE.cyan} opacity={0.14} />
      <VignetteOverlay strength={0.72} />

      <div
        style={{
          position: "absolute",
          inset: "82px 88px",
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gridTemplateRows: "minmax(0, 1fr)",
          gap: 40,
          alignItems: "stretch",
        }}
      >
        {/* Left: Stark Tower / Stark Solutions */}
        <div
          style={{
            position: "relative",
            minHeight: 0,
            borderRadius: 14,
            overflow: "hidden",
            border: `2px solid ${PALETTE.cyan}`,
            boxShadow: "0 20px 50px rgba(0,0,0,0.75)",
          }}
        >
          <Img
            src={staticFile("images/part3/stark_tower.jpg")}
            style={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
              objectPosition: "50% 25%",
              willChange: "transform",
              scale: interpolate(frame, [0, 169], [1.01, 1.08], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
              }),
            }}
          />
          <AbsoluteFill
            style={{ background: "linear-gradient(180deg, rgba(6,10,14,0.12) 50%, rgba(6,10,14,0.95) 100%)" }}
          />
          <div style={{ position: "absolute", left: 32, right: 32, bottom: 28 }}>
            <div style={{ fontFamily: FONT_MONO, fontSize: 19, fontWeight: 700, color: PALETTE.cyan }}>
              PRIVATE VENTURE // SHUT DOWN
            </div>
            <div style={{ fontFamily: FONT_DISPLAY, fontSize: 54, fontWeight: 700, color: PALETTE.textPrimary }}>
              STARK SOLUTIONS
            </div>
          </div>
        </div>

        {/* Right: 3-step Off-The-Grid Telemetry */}
        <div
          style={{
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
            <div style={{ fontFamily: FONT_MONO, fontSize: 20, fontWeight: 700, color: PALETTE.cyan }}>
              DOOM&apos;S SCANNER BLIND SPOT
            </div>
            <div
              style={{
                marginTop: 8,
                fontFamily: FONT_DISPLAY,
                fontSize: 64,
                fontWeight: 700,
                lineHeight: 0.98,
                color: PALETTE.textPrimary,
              }}
            >
              OFF THE <span style={{ color: PALETTE.gold }}>GRID</span>
            </div>
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
            {steps.map((s) => {
              const active = frame >= s.at;
              return (
                <div
                  key={s.label}
                  style={{
                    padding: "18px 22px",
                    backgroundColor: active ? "rgba(14, 116, 144, 0.32)" : "rgba(15, 23, 42, 0.65)",
                    border: `2px solid ${active ? PALETTE.cyan : PALETTE.borderSubtle}`,
                    borderRadius: 10,
                    fontFamily: FONT_MONO,
                    fontSize: 21,
                    fontWeight: 700,
                    color: active ? PALETTE.textPrimary : PALETTE.textMuted,
                    opacity: active ? 1 : 0.35,
                  }}
                >
                  {s.label}
                </div>
              );
            })}
          </div>

          <div
            style={{
              padding: "16px 22px",
              borderRadius: 10,
              backgroundColor: noSig ? "rgba(6, 78, 59, 0.55)" : "rgba(15, 23, 42, 0.65)",
              border: `2px solid ${noSig ? PALETTE.emeraldBright : PALETTE.borderSubtle}`,
              fontFamily: FONT_MONO,
              fontSize: 22,
              fontWeight: 700,
              color: noSig ? PALETTE.emeraldBright : PALETTE.textMuted,
              opacity: noSig ? 1 : 0.4,
            }}
          >
            ARMOR SIGNATURE: 0.00% // UNDETECTED
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

/* ============================================================================
 * BEAT 3.9 (f957..f1088 | global f6668..f6799): Memories Untouched
 * "Arriving after Doom cast his spell... his memories stayed untouched."
 * ============================================================================ */
export const P3Beat9MemoriesUntouched: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const lateArrival = frame >= 56;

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
          gridTemplateRows: "minmax(0, 1fr)",
          gap: 36,
        }}
      >
        {/* Left: Doom Casts His Spell */}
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
            src={staticFile("images/part3/doom_witches.jpg")}
            style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "50% 18%" }}
          />
          <AbsoluteFill
            style={{ background: "linear-gradient(180deg, rgba(6,10,14,0.14) 50%, rgba(6,14,10,0.95) 100%)" }}
          />
          <div style={{ position: "absolute", left: 32, right: 32, bottom: 28 }}>
            <div style={{ fontFamily: FONT_MONO, fontSize: 19, fontWeight: 700, color: PALETTE.emeraldBright }}>
              T = 0 // BATTLEWORLD GENESIS
            </div>
            <div style={{ fontFamily: FONT_DISPLAY, fontSize: 52, fontWeight: 700, color: PALETTE.textPrimary }}>
              DOOM CASTS HIS SPELL
            </div>
          </div>
        </div>

        {/* Right: Arriving After -> Memories Untouched */}
        <div
          style={{
            position: "relative",
            minHeight: 0,
            borderRadius: 14,
            overflow: "hidden",
            border: `2px solid ${lateArrival ? PALETTE.cyan : PALETTE.borderSubtle}`,
            opacity: lateArrival
              ? interpolate(frame, [56, 72], [0.4, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })
              : 0.35,
          }}
        >
          <Img
            src={staticFile("images/cold_pod_crash.jpg")}
            style={{ width: "100%", height: "100%", objectFit: "cover" }}
          />
          <AbsoluteFill
            style={{ background: "linear-gradient(180deg, rgba(6,10,14,0.14) 46%, rgba(6,12,18,0.95) 100%)" }}
          />
          <div style={{ position: "absolute", left: 32, right: 32, bottom: 28 }}>
            {lateArrival && (
              <div style={{ marginBottom: 14, display: "inline-block" }}>
                <KineticStamp
                  text="MEMORIES INTACT"
                  color={PALETTE.emeraldBright}
                  delayFrames={Math.round(0.05 * fps)}
                  rotateDeg={-2}
                />
              </div>
            )}
            <div style={{ fontFamily: FONT_DISPLAY, fontSize: 50, fontWeight: 700, color: PALETTE.textPrimary }}>
              ARRIVED AFTER THE WIPE
            </div>
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

/* ============================================================================
 * BEAT 3.10 (f1088..f1254 | global f6799..f6965): 2008 Cave Parallel
 * "Imagine a suitless Tony rebuilding armor from Battleworld scrap—just like a cave in 2008."
 * ============================================================================ */
export const P3Beat10Cave2008Parallel: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const caveActive = frame >= 64;

  return (
    <AbsoluteFill style={{ backgroundColor: PALETTE.bgDeep, overflow: "hidden" }}>
      <BlueprintGridBackdrop accent={PALETTE.amber} opacity={0.14} />
      <RisingEmbers colorMode="amber" />
      <VignetteOverlay strength={0.72} />

      <div
        style={{
          position: "absolute",
          inset: "80px 88px",
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gridTemplateRows: "minmax(0, 1fr)",
          gap: 36,
          alignItems: "stretch",
        }}
      >
        {/* Left: Suitless Tony on Battleworld */}
        <div
          style={{
            minHeight: 0,
            display: "grid",
            gridTemplateRows: "minmax(0, 1fr) minmax(0, 1fr)",
            gap: 20,
          }}
        >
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
              src={staticFile("images/cold_battleworld_planet.jpg")}
              style={{
                width: "100%",
                height: "100%",
                objectFit: "cover",
                willChange: "transform",
                scale: interpolate(frame, [0, 166], [1.01, 1.08], {
                  extrapolateLeft: "clamp",
                  extrapolateRight: "clamp",
                }),
              }}
            />
            <AbsoluteFill
              style={{ background: "linear-gradient(180deg, rgba(6,10,14,0.12) 48%, rgba(6,10,14,0.94) 100%)" }}
            />
            <div style={{ position: "absolute", left: 26, bottom: 20 }}>
              <div style={{ fontFamily: FONT_MONO, fontSize: 17, fontWeight: 700, color: PALETTE.cyan }}>
                SECRET WARS // NO NANO-TECH
              </div>
              <div style={{ fontFamily: FONT_DISPLAY, fontSize: 42, color: PALETTE.textPrimary }}>
                BATTLEWORLD SCRAP
              </div>
            </div>
          </div>

          <div
            style={{
              position: "relative",
              minHeight: 0,
              borderRadius: 14,
              overflow: "hidden",
              border: `2px solid ${PALETTE.gold}`,
            }}
          >
            <Img
              src={staticFile("images/part3/tony_endgame.jpg")}
              style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "50% 20%" }}
            />
            <AbsoluteFill
              style={{ background: "linear-gradient(180deg, rgba(6,10,14,0.12) 48%, rgba(6,10,14,0.94) 100%)" }}
            />
            <div style={{ position: "absolute", left: 26, bottom: 20 }}>
              <div style={{ fontFamily: FONT_DISPLAY, fontSize: 40, color: PALETTE.textPrimary }}>
                SUITLESS TONY REBUILDS FROM ZERO
              </div>
            </div>
          </div>
        </div>

        {/* Right: Real 2008 Iron Man Cave Mark I Forging */}
        <div
          style={{
            minHeight: 0,
            display: "grid",
            gridTemplateRows: "minmax(0, 1.1fr) minmax(0, 0.9fr)",
            gap: 20,
            opacity: caveActive
              ? interpolate(frame, [64, 80], [0.42, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })
              : 0.36,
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
              src={staticFile("images/part3/tony_cave_arc.jpg")}
              style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "50% 20%" }}
            />
            <AbsoluteFill
              style={{ background: "linear-gradient(180deg, rgba(6,10,14,0) 52%, rgba(16,10,4,0.94) 100%)" }}
            />
            <div style={{ position: "absolute", left: 26, right: 26, bottom: 20 }}>
              {caveActive && (
                <div style={{ marginBottom: 10, display: "inline-block" }}>
                  <KineticStamp
                    text="2008 CAVE PARALLEL"
                    color={PALETTE.amber}
                    delayFrames={Math.round(0.05 * fps)}
                    rotateDeg={-1.5}
                  />
                </div>
              )}
              <div style={{ fontFamily: FONT_DISPLAY, fontSize: 42, color: PALETTE.textPrimary }}>
                IRON MAN (2008) // MARK I
              </div>
            </div>
          </div>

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
              src={staticFile("images/part3/tony_cave_hammer.jpg")}
              style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "50% 25%" }}
            />
            <AbsoluteFill
              style={{ background: "linear-gradient(180deg, rgba(6,10,14,0) 50%, rgba(16,10,4,0.94) 100%)" }}
            />
            <div style={{ position: "absolute", left: 26, bottom: 20 }}>
              <div style={{ fontFamily: FONT_DISPLAY, fontSize: 38, color: PALETTE.textPrimary }}>
                FORGED WITH A BOX OF SCRAPS
              </div>
            </div>
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

/* ============================================================================
 * BEAT 3.11 (f1254..f1410 | global f6965..f7121): Helios — Nomad & Red Hulks
 * "In Helios, Steve Rogers fights as Nomad, heading toward Red Hulks on dinosaurs."
 * ============================================================================ */
export const P3Beat11HeliosNomad: React.FC = () => {
  const frame = useCurrentFrame();
  const hulksActive = frame >= 66;

  return (
    <AbsoluteFill style={{ backgroundColor: PALETTE.bgDeep, overflow: "hidden" }}>
      <BlueprintGridBackdrop accent={PALETTE.crimsonBright} opacity={0.14} />
      <VignetteOverlay strength={0.72} />

      <div
        style={{
          position: "absolute",
          inset: "80px 88px",
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gridTemplateRows: "minmax(0, 1fr)",
          gap: 36,
          alignItems: "stretch",
        }}
      >
        {/* Left: Steve Rogers as Nomad */}
        <div
          style={{
            position: "relative",
            minHeight: 0,
            borderRadius: 14,
            overflow: "hidden",
            border: `2px solid ${PALETTE.cyan}`,
            boxShadow: "0 20px 50px rgba(0,0,0,0.75)",
          }}
        >
          <Img
            src={staticFile("images/cold_steve_real.jpg")}
            style={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
              objectPosition: "50% 20%",
              willChange: "transform",
              scale: interpolate(frame, [0, 156], [1.01, 1.08], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
              }),
            }}
          />
          <AbsoluteFill
            style={{ background: "linear-gradient(180deg, rgba(6,10,14,0.12) 48%, rgba(6,10,14,0.95) 100%)" }}
          />
          <div style={{ position: "absolute", left: 32, right: 32, bottom: 28 }}>
            <div style={{ fontFamily: FONT_MONO, fontSize: 19, fontWeight: 700, color: PALETTE.cyan }}>
              BATTLEWORLD DOMAIN // HELIOS
            </div>
            <div style={{ fontFamily: FONT_DISPLAY, fontSize: 54, fontWeight: 700, color: PALETTE.textPrimary }}>
              STEVE ROGERS AS NOMAD
            </div>
          </div>
        </div>

        {/* Right: Red Hulks on Dinosaurs (Planet Hulk / Doomsday Post-Credits) */}
        <div
          style={{
            minHeight: 0,
            display: "grid",
            gridTemplateRows: "minmax(0, 1fr) minmax(0, 1fr)",
            gap: 20,
            opacity: hulksActive
              ? interpolate(frame, [66, 82], [0.4, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })
              : 0.35,
          }}
        >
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
              src={staticFile("images/part3/red_hulk_dino.jpg")}
              style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "50% 25%" }}
            />
            <AbsoluteFill
              style={{ background: "linear-gradient(180deg, rgba(16,6,8,0.1) 50%, rgba(16,6,8,0.95) 100%)" }}
            />
            <div style={{ position: "absolute", left: 26, bottom: 18 }}>
              <div style={{ fontFamily: FONT_MONO, fontSize: 17, fontWeight: 700, color: PALETTE.crimsonBright }}>
                GREENLAND // SAVAGE LAND
              </div>
              <div style={{ fontFamily: FONT_DISPLAY, fontSize: 40, color: PALETTE.textPrimary }}>
                RED HULKS ON DINOSAURS
              </div>
            </div>
          </div>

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
              src={staticFile("images/part3/devil_dino_comic.jpg")}
              style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "50% 25%" }}
            />
            <AbsoluteFill
              style={{ background: "linear-gradient(180deg, rgba(16,6,8,0.1) 50%, rgba(16,6,8,0.95) 100%)" }}
            />
            <div style={{ position: "absolute", left: 26, bottom: 18 }}>
              <div style={{ fontFamily: FONT_DISPLAY, fontSize: 38, color: PALETTE.textPrimary }}>
                PLANET HULK // DEVIL DINOSAUR
              </div>
            </div>
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

/* ============================================================================
 * BEAT 3.12 (f1410..f1672 | global f7121..f7383): Spider-Man & Jean Grey
 * "Meanwhile, Tom Holland's Spider-Man and Sadie Sink's telepathic Jean Grey—who resisted Strange's spell in Brand New Day—can break Doom's mind-wipe."
 * ============================================================================ */
export const P3Beat12SpideyJeanGrey: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const jeanActive = frame >= 54;
  const spellActive = frame >= 122;
  const breakStamp = frame >= 186;

  return (
    <AbsoluteFill style={{ backgroundColor: PALETTE.bgDeep, overflow: "hidden" }}>
      <BlueprintGridBackdrop accent={PALETTE.emeraldBright} opacity={0.14} />
      <RisingEmbers colorMode="emerald" />
      <VignetteOverlay strength={0.72} />

      <div
        style={{
          position: "absolute",
          inset: "78px 80px",
          display: "grid",
          gridTemplateColumns: "1fr 1fr 1fr",
          gridTemplateRows: "minmax(0, 1fr)",
          gap: 28,
          alignItems: "stretch",
        }}
      >
        {/* 1: Tom Holland's Spider-Man */}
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
            src={staticFile("images/captives/spider_man.jpg")}
            style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "50% 18%" }}
          />
          <AbsoluteFill
            style={{ background: "linear-gradient(180deg, rgba(6,10,14,0.12) 52%, rgba(6,10,14,0.95) 100%)" }}
          />
          <div style={{ position: "absolute", left: 26, right: 26, bottom: 26 }}>
            <div style={{ fontFamily: FONT_MONO, fontSize: 18, fontWeight: 700, color: PALETTE.crimsonBright }}>
              TOM HOLLAND
            </div>
            <div style={{ fontFamily: FONT_DISPLAY, fontSize: 48, fontWeight: 700, color: PALETTE.textPrimary }}>
              SPIDER-MAN
            </div>
          </div>
        </div>

        {/* 2: Sadie Sink's Telepathic Jean Grey */}
        <div
          style={{
            position: "relative",
            minHeight: 0,
            borderRadius: 14,
            overflow: "hidden",
            border: `2px solid ${jeanActive ? PALETTE.emeraldBright : PALETTE.borderSubtle}`,
            opacity: jeanActive
              ? interpolate(frame, [54, 70], [0.4, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })
              : 0.32,
          }}
        >
          <Img
            src={staticFile("images/part3/jean_grey_sadie.jpg")}
            style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "50% 18%" }}
          />
          <AbsoluteFill
            style={{ background: "linear-gradient(180deg, rgba(6,10,14,0.1) 50%, rgba(6,14,10,0.95) 100%)" }}
          />
          <div style={{ position: "absolute", left: 26, right: 26, bottom: 26 }}>
            <div style={{ fontFamily: FONT_MONO, fontSize: 18, fontWeight: 700, color: PALETTE.emeraldBright }}>
              SADIE SINK // BRAND NEW DAY
            </div>
            <div style={{ fontFamily: FONT_DISPLAY, fontSize: 48, fontWeight: 700, color: PALETTE.textPrimary }}>
              TELEPATHIC JEAN GREY
            </div>
          </div>
        </div>

        {/* 3: Resisted Strange's Spell -> Break Doom's Mind-Wipe */}
        <div
          style={{
            position: "relative",
            minHeight: 0,
            borderRadius: 14,
            overflow: "hidden",
            border: `2px solid ${spellActive ? PALETTE.gold : PALETTE.borderSubtle}`,
            opacity: spellActive
              ? interpolate(frame, [122, 138], [0.4, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })
              : 0.32,
          }}
        >
          <Img
            src={staticFile("images/part3/strange_spell.jpg")}
            style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "50% 38%" }}
          />
          <AbsoluteFill
            style={{ background: "linear-gradient(180deg, rgba(6,10,14,0.12) 44%, rgba(12,10,4,0.95) 100%)" }}
          />
          <div style={{ position: "absolute", left: 26, right: 26, bottom: 26 }}>
            {breakStamp && (
              <div style={{ marginBottom: 14, display: "inline-block" }}>
                <KineticStamp
                  text="BREAK MIND-WIPE"
                  color={PALETTE.gold}
                  delayFrames={Math.round(0.05 * fps)}
                  rotateDeg={-1.5}
                  style={{ fontSize: 34, padding: "8px 18px" }}
                />
              </div>
            )}
            <div style={{ fontFamily: FONT_MONO, fontSize: 18, fontWeight: 700, color: PALETTE.amber }}>
              RESISTED STRANGE&apos;S SPELL
            </div>
            <div style={{ fontFamily: FONT_DISPLAY, fontSize: 44, fontWeight: 700, color: PALETTE.textPrimary }}>
              RESTORE ALL MEMORIES
            </div>
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

/* ============================================================================
 * BEAT 3.13 (f1672..f1821 | global f7383..f7532): Joe Russo's Deliberate Hint
 * "Joe Russo called 'Stark Solutions' a deliberate hint, teasing, 'Who's a variant of whom?'"
 * ============================================================================ */
export const P3Beat13JoeRussoHint: React.FC = () => {
  const frame = useCurrentFrame();
  const quoteShow = frame >= 38;

  return (
    <AbsoluteFill style={{ backgroundColor: PALETTE.bgDeep, overflow: "hidden" }}>
      <BlueprintGridBackdrop accent={PALETTE.gold} opacity={0.14} />
      <VignetteOverlay strength={0.74} />

      <div
        style={{
          position: "absolute",
          inset: "80px 92px",
          display: "grid",
          gridTemplateColumns: "460px 1fr",
          gridTemplateRows: "minmax(0, 1fr)",
          gap: 40,
          alignItems: "stretch",
        }}
      >
        {/* Left: Real Joe Russo Portrait */}
        <div
          style={{
            position: "relative",
            minHeight: 0,
            borderRadius: 14,
            overflow: "hidden",
            border: `2px solid ${PALETTE.gold}`,
            boxShadow: "0 20px 50px rgba(0,0,0,0.75)",
          }}
        >
          <Img
            src={staticFile("images/part3/joe_russo.jpg")}
            style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "50% 18%" }}
          />
          <AbsoluteFill
            style={{ background: "linear-gradient(180deg, rgba(6,10,14,0) 56%, rgba(6,10,14,0.95) 100%)" }}
          />
          <div style={{ position: "absolute", left: 26, right: 26, bottom: 24 }}>
            <div style={{ fontFamily: FONT_MONO, fontSize: 18, fontWeight: 700, color: PALETTE.gold }}>
              AVENGERS: DOOMSDAY CO-DIRECTOR
            </div>
            <div style={{ fontFamily: FONT_DISPLAY, fontSize: 50, color: PALETTE.textPrimary }}>
              JOE RUSSO
            </div>
          </div>
        </div>

        {/* Right: Deliberate Hint, Quote & Visual Comparison */}
        <div
          style={{
            minHeight: 0,
            backgroundColor: "rgba(10, 15, 24, 0.92)",
            border: `2px solid ${PALETTE.cyan}`,
            borderRadius: 14,
            padding: "32px 36px",
            display: "grid",
            gridTemplateRows: "auto auto minmax(0, 1fr)",
            gap: 22,
          }}
        >
          <div>
            <div style={{ fontFamily: FONT_MONO, fontSize: 21, fontWeight: 700, color: PALETTE.cyan }}>
              DELIBERATE HINT // &ldquo;STARK SOLUTIONS&rdquo;
            </div>
            <div
              style={{
                marginTop: 8,
                fontFamily: FONT_SANS,
                fontSize: 25,
                fontWeight: 600,
                color: PALETTE.textMuted,
              }}
            >
              Not Stark Industries. Not Earth-616&apos;s weapons empire.
            </div>
          </div>

          <div
            style={{
              padding: "24px 30px",
              borderRadius: 12,
              backgroundColor: quoteShow ? "rgba(250, 204, 21, 0.12)" : "rgba(15, 23, 42, 0.72)",
              border: `2px solid ${quoteShow ? PALETTE.gold : PALETTE.borderSubtle}`,
              opacity: quoteShow
                ? interpolate(frame, [38, 54], [0.55, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })
                : 0.55,
            }}
          >
            <div style={{ fontFamily: FONT_MONO, fontSize: 18, fontWeight: 700, color: PALETTE.gold }}>
              JOE RUSSO TEASE
            </div>
            <div
              style={{
                marginTop: 8,
                fontFamily: FONT_DISPLAY,
                fontSize: 64,
                fontWeight: 700,
                lineHeight: 1.02,
                color: PALETTE.textPrimary,
              }}
            >
              &ldquo;WHO&apos;S A <span style={{ color: PALETTE.gold }}>VARIANT</span> OF WHOM?&rdquo;
            </div>
          </div>

          <div
            style={{
              minHeight: 0,
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gridTemplateRows: "minmax(0, 1fr)",
              gap: 20,
            }}
          >
            <div
              style={{
                position: "relative",
                minHeight: 0,
                borderRadius: 12,
                overflow: "hidden",
                border: `2px solid ${PALETTE.cyan}`,
              }}
            >
              <Img
                src={staticFile("images/part3/tony_endgame.jpg")}
                style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "50% 20%" }}
              />
              <AbsoluteFill
                style={{ background: "linear-gradient(180deg, rgba(6,10,14,0.1) 45%, rgba(6,10,14,0.95) 100%)" }}
              />
              <div style={{ position: "absolute", left: 20, right: 20, bottom: 16 }}>
                <div style={{ fontFamily: FONT_MONO, fontSize: 16, fontWeight: 700, color: PALETTE.cyan }}>
                  EARTH-1438
                </div>
                <div style={{ fontFamily: FONT_DISPLAY, fontSize: 34, color: PALETTE.textPrimary }}>
                  TONY STARK
                </div>
              </div>
            </div>

            <div
              style={{
                position: "relative",
                minHeight: 0,
                borderRadius: 12,
                overflow: "hidden",
                border: `2px solid ${PALETTE.emeraldBright}`,
              }}
            >
              <Img
                src={staticFile("images/part3/doom_witches.jpg")}
                style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "50% 18%" }}
              />
              <AbsoluteFill
                style={{ background: "linear-gradient(180deg, rgba(6,10,14,0.1) 45%, rgba(6,14,10,0.95) 100%)" }}
              />
              <div style={{ position: "absolute", left: 20, right: 20, bottom: 16 }}>
                <div style={{ fontFamily: FONT_MONO, fontSize: 16, fontWeight: 700, color: PALETTE.emeraldBright }}>
                  BATTLEWORLD
                </div>
                <div style={{ fontFamily: FONT_DISPLAY, fontSize: 34, color: PALETTE.textPrimary }}>
                  VICTOR VON DOOM
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

/* ============================================================================
 * BEAT 3.14 (f1821..f2024 | global f7532..f7735): Secret Wars Main Trio
 * "With Robert Downey Jr., Chris Evans, and Tom Holland reported as Secret Wars' main trio... this alliance is coming."
 * ============================================================================ */
export const P3Beat14MainTrio: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const trio = [
    {
      name: "ROBERT DOWNEY JR.",
      role: "EARTH-1438 TONY STARK",
      img: "images/part3/trio_rdj.jpg",
      accent: PALETTE.amber,
      at: 0,
    },
    {
      name: "CHRIS EVANS",
      role: "STEVE ROGERS // NOMAD",
      img: "images/part3/trio_chris.jpg",
      accent: PALETTE.cyan,
      at: 34,
    },
    {
      name: "TOM HOLLAND",
      role: "PETER PARKER // SPIDER-MAN",
      img: "images/part3/trio_tom.jpg",
      accent: PALETTE.crimsonBright,
      at: 68,
    },
  ] as const;

  const allianceReady = frame >= 132;

  return (
    <AbsoluteFill style={{ backgroundColor: PALETTE.bgDeep, overflow: "hidden" }}>
      <BlueprintGridBackdrop accent={PALETTE.gold} opacity={0.14} />
      <RisingEmbers colorMode="mixed" />
      <VignetteOverlay strength={0.72} />

      <div
        style={{
          position: "absolute",
          inset: "68px 84px 128px",
          display: "grid",
          gridTemplateColumns: "1fr 1fr 1fr",
          gridTemplateRows: "minmax(0, 1fr)",
          gap: 28,
          alignItems: "stretch",
        }}
      >
        {trio.map((member) => {
          const active = frame >= member.at;
          return (
            <div
              key={member.name}
              style={{
                position: "relative",
                minHeight: 0,
                borderRadius: 14,
                overflow: "hidden",
                border: `2px solid ${active ? member.accent : PALETTE.borderSubtle}`,
                opacity: active
                  ? interpolate(frame, [member.at, member.at + 16], [0.35, 1], {
                      extrapolateLeft: "clamp",
                      extrapolateRight: "clamp",
                    })
                  : 0.28,
              }}
            >
              <Img
                src={staticFile(member.img)}
                style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "50% 18%" }}
              />
              <AbsoluteFill
                style={{ background: "linear-gradient(180deg, rgba(6,10,14,0) 56%, rgba(6,10,14,0.96) 100%)" }}
              />
              <div style={{ position: "absolute", left: 24, right: 24, bottom: 22 }}>
                <div style={{ fontFamily: FONT_MONO, fontSize: 17, fontWeight: 700, color: member.accent }}>
                  {member.role}
                </div>
                <div style={{ fontFamily: FONT_DISPLAY, fontSize: 44, fontWeight: 700, color: PALETTE.textPrimary }}>
                  {member.name}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <div
        style={{
          position: "absolute",
          left: 84,
          right: 84,
          bottom: 34,
          display: "flex",
          justifyContent: "center",
        }}
      >
        {allianceReady ? (
          <KineticStamp
            text="THIS ALLIANCE IS COMING"
            color={PALETTE.gold}
            delayFrames={Math.round(0.05 * fps)}
            rotateDeg={-1}
          />
        ) : (
          <div
            style={{
              fontFamily: FONT_MONO,
              fontSize: 22,
              fontWeight: 700,
              letterSpacing: "0.2em",
              color: PALETTE.textMuted,
            }}
          >
            REPORTED SECRET WARS MAIN TRIO
          </div>
        )}
      </div>
    </AbsoluteFill>
  );
};

/* ============================================================================
 * BEAT 3.15 (f2024..f2196 | global f7735..f7907): The Dark Twist — Trojan Horse
 * "The dark twist? Some suspect Earth-1438 Tony is Doom's Trojan horse to trap the rebels."
 * ============================================================================ */
export const P3Beat15TrojanHorseTwist: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const twistShow = frame >= 24;

  return (
    <AbsoluteFill style={{ backgroundColor: PALETTE.bgDeep, overflow: "hidden" }}>
      <BlueprintGridBackdrop accent={PALETTE.crimsonBright} opacity={0.14} />
      <RisingEmbers colorMode="amber" />
      <VignetteOverlay strength={0.74} />

      <div
        style={{
          position: "absolute",
          inset: "80px 88px",
          display: "grid",
          gridTemplateColumns: "1fr 1.05fr",
          gridTemplateRows: "minmax(0, 1fr)",
          gap: 40,
          alignItems: "stretch",
        }}
      >
        {/* Left: Dark Twist Stamp & Trojan Horse Trap Analysis */}
        <div
          style={{
            minHeight: 0,
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            alignItems: "flex-start",
            gap: 28,
          }}
        >
          <KineticStamp
            text="THE DARK TWIST?"
            color={PALETTE.crimsonBright}
            delayFrames={0}
            rotateDeg={-2}
          />

          <div
            style={{
              width: "100%",
              padding: "30px 34px",
              backgroundColor: "rgba(127, 29, 29, 0.34)",
              border: `2px solid ${PALETTE.crimsonBright}`,
              borderRadius: 14,
              boxShadow: "0 0 38px rgba(239, 68, 68, 0.25)",
              opacity: twistShow
                ? interpolate(frame, [24, 40], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })
                : 0,
              translate: `0px ${
                twistShow
                  ? interpolate(frame, [24, 44], [24, 0], {
                      extrapolateLeft: "clamp",
                      extrapolateRight: "clamp",
                      easing: Easing.bezier(0.16, 1, 0.3, 1),
                    })
                  : 24
              }px`,
            }}
          >
            <div style={{ fontFamily: FONT_MONO, fontSize: 19, fontWeight: 700, color: PALETTE.gold }}>
              SUSPECTED COUNTER-OPERATION
            </div>
            <div
              style={{
                marginTop: 10,
                fontFamily: FONT_DISPLAY,
                fontSize: 56,
                fontWeight: 700,
                lineHeight: 1.02,
                color: PALETTE.textPrimary,
              }}
            >
              DOOM&apos;S <span style={{ color: PALETTE.crimsonBright }}>TROJAN HORSE</span>
            </div>
            <div style={{ marginTop: 14, fontFamily: FONT_SANS, fontSize: 24, lineHeight: 1.4, color: PALETTE.textMuted }}>
              Earth-1438 Tony wasn&apos;t missed by accident—Doom planted him to lure Nomad, Spider-Man, and the rebels into a trap.
            </div>
          </div>
        </div>

        {/* Right: Iron Man / Doom Split + Classical Trojan Horse */}
        <div
          style={{
            minHeight: 0,
            display: "grid",
            gridTemplateRows: "minmax(0, 1fr) minmax(0, 1fr)",
            gap: 20,
            opacity: interpolate(frame, [0, Math.round(0.45 * fps)], [0.4, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            }),
          }}
        >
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
              src={staticFile("images/part3/ironman_doom_split.jpg")}
              style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "50% 45%" }}
            />
            <AbsoluteFill
              style={{ background: "linear-gradient(180deg, rgba(16,6,8,0.12) 52%, rgba(16,6,8,0.95) 100%)" }}
            />
            <div style={{ position: "absolute", left: 26, bottom: 18 }}>
              <div style={{ fontFamily: FONT_MONO, fontSize: 17, fontWeight: 700, color: PALETTE.crimsonBright }}>
                SAME FACE // DOUBLE AGENT?
              </div>
              <div style={{ fontFamily: FONT_DISPLAY, fontSize: 40, color: PALETTE.textPrimary }}>
                ALLY OR PLANTED DECOY
              </div>
            </div>
          </div>

          <div
            style={{
              position: "relative",
              minHeight: 0,
              borderRadius: 14,
              overflow: "hidden",
              border: `2px solid ${PALETTE.gold}`,
            }}
          >
            <Img
              src={staticFile("images/part3/trojan_horse.jpg")}
              style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "50% 35%" }}
            />
            <AbsoluteFill
              style={{ background: "linear-gradient(180deg, rgba(12,10,6,0.1) 52%, rgba(12,8,6,0.95) 100%)" }}
            />
            <div style={{ position: "absolute", left: 26, bottom: 18 }}>
              <div style={{ fontFamily: FONT_DISPLAY, fontSize: 40, color: PALETTE.gold }}>
                TRAP THE REBELS INSIDE
              </div>
            </div>
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};
