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
 * BEAT 2.1 (f0..f77 | global f7907..f7984): #02 Title Card
 * "Number two. The Valhalla Loophole."
 * ============================================================================ */
export const P2Beat1TitleCard: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const zoom = interpolate(frame, [0, 77], [1.03, 1.09], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill style={{ backgroundColor: PALETTE.bgDeep, overflow: "hidden" }}>
      <BlueprintGridBackdrop accent={PALETTE.gold} opacity={0.14} />
      <Img
        src={staticFile("images/part2/valhalla_real_mcu.jpg")}
        style={{
          width: "100%",
          height: "100%",
          objectFit: "cover",
          objectPosition: "50% 40%",
          willChange: "transform",
          transform: `scale(${zoom}) translateZ(0)`,
          opacity: 0.48,
        }}
      />
      <AbsoluteFill
        style={{
          background:
            "radial-gradient(circle at 50% 50%, rgba(250, 204, 21, 0.16) 0%, rgba(6, 10, 14, 0.88) 76%)",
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
            textShadow: "0 0 48px rgba(250, 204, 21, 0.38)",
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
          #02
        </div>

        <div
          style={{
            fontFamily: FONT_DISPLAY,
            fontSize: 102,
            fontWeight: 700,
            lineHeight: 0.96,
            letterSpacing: "0.02em",
            color: PALETTE.textPrimary,
            textShadow: "0 12px 36px rgba(0,0,0,0.9)",
            opacity: interpolate(frame, [16, 30], [0, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            }),
          }}
        >
          THE VALHALLA <span style={{ color: PALETTE.gold }}>LOOPHOLE</span>
        </div>

        <div
          style={{
            fontFamily: FONT_MONO,
            fontSize: 22,
            fontWeight: 700,
            letterSpacing: "0.18em",
            color: PALETTE.emeraldBright,
            opacity: interpolate(frame, [30, 44], [0, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            }),
          }}
        >
          ODINFORCE BLOOD &amp; RUNE KING THOR // SECRET WARS
        </div>

        {frame >= 44 && (
          <KineticStamp
            text="BEYOND BATTLEWORLD"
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
 * BEAT 2.2 (f77..f231 | global f7984..f8138): Rebel Alliance vs God Doom
 * "Even if Nomad and Tony unite... how do you beat a god holding Yggdrasil's heart?"
 * ============================================================================ */
export const P2Beat2GodHoldingHeart: React.FC = () => {
  const frame = useCurrentFrame();
  const godReveal = frame >= 71;

  return (
    <AbsoluteFill style={{ backgroundColor: PALETTE.bgDeep, overflow: "hidden" }}>
      <BlueprintGridBackdrop accent={PALETTE.emeraldBright} opacity={0.14} />
      <VignetteOverlay strength={0.74} />

      <div
        style={{
          position: "absolute",
          inset: "82px 88px",
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gridTemplateRows: "minmax(0, 1fr)",
          gap: 36,
          alignItems: "stretch",
        }}
      >
        {/* Left: Nomad & Earth-1438 Tony Stacked */}
        <div
          style={{
            height: "100%",
            minHeight: 0,
            overflow: "hidden",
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
              src={staticFile("images/cold_steve_real.jpg")}
              style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "50% 24%" }}
            />
            <AbsoluteFill
              style={{ background: "linear-gradient(180deg, rgba(6,10,14,0) 48%, rgba(6,10,14,0.94) 100%)" }}
            />
            <div style={{ position: "absolute", left: 26, bottom: 18 }}>
              <div style={{ fontFamily: FONT_MONO, fontSize: 16, fontWeight: 700, color: PALETTE.cyan }}>
                REBEL COMMANDER
              </div>
              <div style={{ fontFamily: FONT_DISPLAY, fontSize: 40, color: PALETTE.textPrimary }}>
                STEVE ROGERS // NOMAD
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
              src={staticFile("images/part3/tony_endgame.jpg")}
              style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "50% 22%" }}
            />
            <AbsoluteFill
              style={{ background: "linear-gradient(180deg, rgba(6,10,14,0) 48%, rgba(6,10,14,0.94) 100%)" }}
            />
            <div style={{ position: "absolute", left: 26, bottom: 18 }}>
              <div style={{ fontFamily: FONT_MONO, fontSize: 16, fontWeight: 700, color: PALETTE.amber }}>
                EARTH-1438 SURVIVOR
              </div>
              <div style={{ fontFamily: FONT_DISPLAY, fontSize: 40, color: PALETTE.textPrimary }}>
                TONY STARK ALLIANCE
              </div>
            </div>
          </div>
        </div>

        {/* Right: God Emperor Doom holding Yggdrasil's Heart */}
        <div
          style={{
            position: "relative",
            height: "100%",
            minHeight: 0,
            borderRadius: 14,
            overflow: "hidden",
            border: `2px solid ${godReveal ? PALETTE.emeraldBright : PALETTE.borderSubtle}`,
            opacity: godReveal
              ? interpolate(frame, [71, 86], [0.25, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })
              : 0.25,
          }}
        >
          <Img
            src={staticFile("images/part2/god_emperor_doom_throne.jpg")}
            style={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
              objectPosition: "50% 22%",
              willChange: "transform",
              transform: `scale(${interpolate(frame, [71, 154], [1.01, 1.07], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
              })}) translateZ(0)`,
            }}
          />
          <AbsoluteFill
            style={{ background: "linear-gradient(180deg, rgba(6,10,14,0.12) 48%, rgba(6,14,10,0.95) 100%)" }}
          />
          <div style={{ position: "absolute", left: 32, right: 32, bottom: 26 }}>
            <div style={{ fontFamily: FONT_MONO, fontSize: 18, fontWeight: 700, color: PALETTE.emeraldBright }}>
              YGGDRASIL&apos;S HEART SECURED
            </div>
            <div style={{ fontFamily: FONT_DISPLAY, fontSize: 52, fontWeight: 700, color: PALETTE.textPrimary }}>
              GOD EMPEROR DOOM
            </div>
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

/* ============================================================================
 * BEAT 2.3 (f231..f317 | global f8138..f8224): Thunder God From the Afterlife
 * "You bring back a thunder god from the afterlife."
 * ============================================================================ */
export const P2Beat3ThunderGodAfterlife: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  return (
    <AbsoluteFill style={{ backgroundColor: PALETTE.bgDeep, overflow: "hidden" }}>
      <Img
        src={staticFile("images/part2/valhalla_halls.jpg")}
        style={{
          width: "100%",
          height: "100%",
          objectFit: "cover",
          opacity: 0.34,
        }}
      />
      <VignetteOverlay strength={0.72} />

      <div
        style={{
          position: "absolute",
          inset: "82px 92px",
          display: "grid",
          gridTemplateColumns: "1.15fr 0.85fr",
          gridTemplateRows: "minmax(0, 1fr)",
          gap: 40,
          alignItems: "stretch",
        }}
      >
        <div
          style={{
            position: "relative",
            minHeight: 0,
            borderRadius: 16,
            overflow: "hidden",
            border: `2px solid ${PALETTE.gold}`,
            boxShadow: "0 24px 60px rgba(0,0,0,0.8)",
          }}
        >
          <Img
            src={staticFile("images/part2/thor_lightning_stance.jpg")}
            style={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
              objectPosition: "50% 20%",
              willChange: "transform",
              transform: `scale(${interpolate(frame, [0, 86], [1.02, 1.09], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
              })}) translateZ(0)`,
            }}
          />
          <AbsoluteFill
            style={{ background: "linear-gradient(180deg, rgba(6,10,14,0) 55%, rgba(6,10,14,0.94) 100%)" }}
          />
        </div>

        <div
          style={{
            minHeight: 0,
            backgroundColor: "rgba(12, 14, 20, 0.9)",
            border: `2px solid ${PALETTE.amber}`,
            borderRadius: 16,
            padding: "44px 40px",
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            gap: 22,
          }}
        >
          <div style={{ fontFamily: FONT_MONO, fontSize: 19, fontWeight: 700, color: PALETTE.amber, letterSpacing: "0.14em" }}>
            COUNTER-GOD PROTOCOL
          </div>
          <div style={{ fontFamily: FONT_DISPLAY, fontSize: 68, fontWeight: 700, lineHeight: 0.96, color: PALETTE.textPrimary }}>
            A THUNDER GOD <span style={{ color: PALETTE.gold }}>FROM VALHALLA</span>
          </div>
          <div style={{ fontFamily: FONT_SANS, fontSize: 25, lineHeight: 1.4, color: PALETTE.textMuted }}>
            Only an Asgardian warrior resurrected outside Doom&apos;s patchwork reality can rival a multiverse god.
          </div>
          {frame >= 36 && (
            <div style={{ marginTop: 8 }}>
              <KineticStamp
                text="AFTERLIFE RETURN"
                color={PALETTE.gold}
                delayFrames={Math.round(0.04 * fps)}
                rotateDeg={-2}
                style={{ fontSize: 38, padding: "10px 22px" }}
              />
            </div>
          )}
        </div>
      </div>
    </AbsoluteFill>
  );
};

/* ============================================================================
 * BEAT 2.4 (f317..f476 | global f8224..f8383): Doom Unmasked & Fatal Blast
 * "Remember Thor's final moments. He tore off Doom's mask, froze at Tony Stark's face, and took a fatal blast."
 * ============================================================================ */
export const P2Beat4UnmaskedFatalBlast: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const tonyReveal = frame >= 80;
  const fatalBlast = frame >= 118;

  return (
    <AbsoluteFill style={{ backgroundColor: PALETTE.bgDeep, overflow: "hidden" }}>
      <BlueprintGridBackdrop accent={fatalBlast ? PALETTE.crimsonBright : PALETTE.emeraldBright} opacity={0.14} />
      <VignetteOverlay strength={0.74} />

      <div
        style={{
          position: "absolute",
          inset: "84px 88px",
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gridTemplateRows: "minmax(0, 1fr)",
          gap: 36,
          alignItems: "stretch",
        }}
      >
        {/* Left: Thor swinging Mjolnir in Doomsday Cathedral */}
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
            src={staticFile("images/part2/thor_doom_cathedral.jpg")}
            style={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
              objectPosition: "50% 20%",
              willChange: "transform",
              transform: `scale(${interpolate(frame, [0, 159], [1.01, 1.07], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
              })}) translateZ(0)`,
            }}
          />
          <AbsoluteFill
            style={{ background: "linear-gradient(180deg, rgba(6,10,14,0) 52%, rgba(6,10,14,0.94) 100%)" }}
          />
          <div style={{ position: "absolute", left: 30, right: 30, bottom: 26 }}>
            <div style={{ fontFamily: FONT_MONO, fontSize: 18, fontWeight: 700, color: PALETTE.gold }}>
              DOOMSDAY FINAL DUEL
            </div>
            <div style={{ fontFamily: FONT_DISPLAY, fontSize: 50, fontWeight: 700, color: PALETTE.textPrimary }}>
              THOR&apos;S FINAL MOMENTS
            </div>
          </div>
        </div>

        {/* Right: Doom Mask Ripped Off -> Tony Stark Face Reveal + Fatal Blast */}
        <div
          style={{
            position: "relative",
            minHeight: 0,
            borderRadius: 14,
            overflow: "hidden",
            border: `2px solid ${fatalBlast ? PALETTE.crimsonBright : PALETTE.emeraldBright}`,
          }}
        >
          <Img
            src={staticFile(
              tonyReveal
                ? "images/part2/thor_doom_tony_split.jpg"
                : "images/part2/ironman_doom_mask_split.jpg",
            )}
            style={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
              objectPosition: "50% 22%",
            }}
          />
          <AbsoluteFill
            style={{ background: "linear-gradient(180deg, rgba(14,6,8,0.1) 46%, rgba(12,6,8,0.95) 100%)" }}
          />
          <div style={{ position: "absolute", left: 30, right: 30, bottom: 26 }}>
            {fatalBlast && (
              <div style={{ marginBottom: 14 }}>
                <KineticStamp
                  text="FATAL GREEN BLAST"
                  color={PALETTE.crimsonBright}
                  delayFrames={Math.round(0.04 * fps)}
                  rotateDeg={-2}
                  style={{ fontSize: 38, padding: "8px 20px" }}
                />
              </div>
            )}
            <div style={{ fontFamily: FONT_MONO, fontSize: 18, fontWeight: 700, color: PALETTE.emeraldBright }}>
              {tonyReveal ? "MASK TORN OFF // FROZE IN SHOCK" : "TORE OFF DOOM'S MASK"}
            </div>
            <div style={{ fontFamily: FONT_DISPLAY, fontSize: 50, fontWeight: 700, color: PALETTE.textPrimary }}>
              {tonyReveal ? "TONY STARK'S FACE" : "UNDER THE IRON MASK"}
            </div>
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

/* ============================================================================
 * BEAT 2.5 (f476..f678 | global f8383..f8585): Odinforce Blood on Stormbreaker
 * "As golden light carried him toward Valhalla, Thor smeared his Odinforce blood across Stormbreaker."
 * ============================================================================ */
export const P2Beat5OdinforceStormbreaker: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const smeared = frame >= 98;

  return (
    <AbsoluteFill style={{ backgroundColor: PALETTE.bgDeep, overflow: "hidden" }}>
      <BlueprintGridBackdrop accent={PALETTE.gold} opacity={0.14} />
      <VignetteOverlay strength={0.72} />

      <div
        style={{
          position: "absolute",
          inset: "84px 88px",
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gridTemplateRows: "minmax(0, 1fr)",
          gap: 36,
          alignItems: "stretch",
        }}
      >
        {/* Left: Golden Light Toward Valhalla */}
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
            src={staticFile("images/part2/thor_doomsday_flight.jpg")}
            style={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
              objectPosition: "52% 45%",
              willChange: "transform",
              transform: `scale(${interpolate(frame, [0, 202], [1.01, 1.08], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
              })}) translateZ(0)`,
            }}
          />
          <AbsoluteFill
            style={{ background: "linear-gradient(180deg, rgba(16,12,4,0.08) 50%, rgba(12,10,4,0.95) 100%)" }}
          />
          <div style={{ position: "absolute", left: 30, right: 30, bottom: 26 }}>
            <div style={{ fontFamily: FONT_MONO, fontSize: 18, fontWeight: 700, color: PALETTE.gold }}>
              ASCENSION BEAM
            </div>
            <div style={{ fontFamily: FONT_DISPLAY, fontSize: 50, fontWeight: 700, color: PALETTE.textPrimary }}>
              GOLDEN LIGHT TO VALHALLA
            </div>
          </div>
        </div>

        {/* Right: Stormbreaker Tagged with Odinforce Blood */}
        <div
          style={{
            position: "relative",
            minHeight: 0,
            borderRadius: 14,
            overflow: "hidden",
            border: `2px solid ${smeared ? PALETTE.amber : PALETTE.borderSubtle}`,
          }}
        >
          <Img
            src={staticFile("images/part2/stormbreaker_sunlight.jpg")}
            style={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
              objectPosition: "36% 50%",
            }}
          />
          <AbsoluteFill
            style={{ background: "linear-gradient(180deg, rgba(14,8,4,0.08) 46%, rgba(12,8,6,0.95) 100%)" }}
          />
          <div style={{ position: "absolute", left: 30, right: 30, bottom: 26 }}>
            {smeared && (
              <div style={{ marginBottom: 14 }}>
                <KineticStamp
                  text="ODINFORCE BLOOD"
                  color={PALETTE.amber}
                  delayFrames={Math.round(0.05 * fps)}
                  rotateDeg={-2}
                  style={{ fontSize: 38, padding: "8px 20px" }}
                />
              </div>
            )}
            <div style={{ fontFamily: FONT_MONO, fontSize: 18, fontWeight: 700, color: PALETTE.amber }}>
              BIOLOGICAL BEACON // STORMBREAKER
            </div>
            <div style={{ fontFamily: FONT_DISPLAY, fontSize: 50, fontWeight: 700, color: PALETTE.textPrimary }}>
              SMEARED ACROSS THE BLADE
            </div>
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

/* ============================================================================
 * BEAT 2.6 (f678..f938 | global f8585..f8845): Doom's Mistake / Odinforce Conduit
 * "Seconds later, Doom grabbed that axe as his cane—and pulled Loki's World Heart into his hand, bringing Odinforce blood straight to Yggdrasil's heart."
 * ============================================================================ */
export const P2Beat6DoomAxeConduit: React.FC = () => {
  const frame = useCurrentFrame();

  const cards = [
    {
      step: "01 // TROPHY CANE",
      title: "GRABS STORMBREAKER",
      img: "images/part2/stormbreaker_sunlight.jpg",
      accent: PALETTE.amber,
      at: 0,
      pos: "35% 50%",
    },
    {
      step: "02 // SEIZES THE CORE",
      title: "PULLS WORLD HEART",
      img: "images/part2/doom_witches_entrance.jpg",
      accent: PALETTE.emeraldBright,
      at: 86,
      pos: "50% 25%",
    },
    {
      step: "03 // FATAL LINK",
      title: "BLOOD TOUCHES YGGDRASIL",
      img: "images/cold_loki_real.jpg",
      accent: PALETTE.gold,
      at: 166,
      pos: "50% 25%",
    },
  ];

  return (
    <AbsoluteFill style={{ backgroundColor: PALETTE.bgDeep, overflow: "hidden" }}>
      <BlueprintGridBackdrop accent={PALETTE.emeraldBright} opacity={0.14} />
      <VignetteOverlay strength={0.72} />

      <div
        style={{
          position: "absolute",
          inset: "78px 80px",
          display: "grid",
          gridTemplateRows: "auto minmax(0, 1fr)",
          gap: 28,
        }}
      >
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end" }}>
          <div>
            <div style={{ fontFamily: FONT_MONO, fontSize: 19, fontWeight: 700, color: PALETTE.amber, letterSpacing: "0.14em" }}>
              CHAIN OF ACCESS // UNINTENDED BACKDOOR
            </div>
            <div style={{ fontFamily: FONT_DISPLAY, fontSize: 64, fontWeight: 700, lineHeight: 0.98, color: PALETTE.textPrimary }}>
              DOOM CARRIED <span style={{ color: PALETTE.gold }}>THOR&apos;S BLOOD</span> TO YGGDRASIL
            </div>
          </div>
        </div>

        <div
          style={{
            minHeight: 0,
            display: "grid",
            gridTemplateColumns: "1fr 1fr 1fr",
            gridTemplateRows: "minmax(0, 1fr)",
            gap: 26,
          }}
        >
          {cards.map((c) => {
            const active = frame >= c.at;
            return (
              <div
                key={c.step}
                style={{
                  position: "relative",
                  minHeight: 0,
                  borderRadius: 14,
                  overflow: "hidden",
                  border: `2px solid ${active ? c.accent : PALETTE.borderSubtle}`,
                  opacity: active
                    ? interpolate(frame, [c.at, c.at + 14], [0.28, 1], {
                        extrapolateLeft: "clamp",
                        extrapolateRight: "clamp",
                      })
                    : 0.25,
                }}
              >
                <Img
                  src={staticFile(c.img)}
                  style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: c.pos }}
                />
                <AbsoluteFill
                  style={{ background: "linear-gradient(180deg, rgba(6,10,14,0.08) 46%, rgba(6,10,14,0.96) 100%)" }}
                />
                <div style={{ position: "absolute", left: 24, right: 24, bottom: 22 }}>
                  <div style={{ fontFamily: FONT_MONO, fontSize: 17, fontWeight: 700, color: c.accent }}>
                    {c.step}
                  </div>
                  <div style={{ fontFamily: FONT_DISPLAY, fontSize: 40, fontWeight: 700, lineHeight: 1.0, color: PALETTE.textPrimary }}>
                    {c.title}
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
 * BEAT 2.7 (f938..f1201 | global f8845..f9108): 16 Wiped Marvel IG Accounts
 * "Three days after Doomsday opened, Marvel wiped sixteen character Instagram accounts. Thirteen switched to 'Battleworld' and 'ALL HAIL GOD EMPEROR DOOM.'"
 * ============================================================================ */
export const P2Beat7InstagramWipe: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const thirteenSwitched = frame >= 143;

  return (
    <AbsoluteFill style={{ backgroundColor: PALETTE.bgDeep, overflow: "hidden" }}>
      <BlueprintGridBackdrop accent={PALETTE.gold} opacity={0.14} />
      <VignetteOverlay strength={0.72} />

      <div
        style={{
          position: "absolute",
          inset: "78px 88px",
          display: "grid",
          gridTemplateColumns: "1.05fr 0.95fr",
          gridTemplateRows: "minmax(0, 1fr)",
          gap: 38,
          alignItems: "stretch",
        }}
      >
        {/* Left: Real Screenshot of Wiped MCU Instagram Accounts */}
        <div
          style={{
            position: "relative",
            minHeight: 0,
            borderRadius: 14,
            overflow: "hidden",
            border: `2px solid ${PALETTE.gold}`,
            boxShadow: "0 20px 54px rgba(0,0,0,0.8)",
          }}
        >
          <Img
            src={staticFile("images/part2/ig_battleworld_grid.jpg")}
            style={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
              objectPosition: "50% 15%",
            }}
          />
          <AbsoluteFill
            style={{ background: "linear-gradient(180deg, rgba(6,10,14,0) 68%, rgba(6,10,14,0.94) 100%)" }}
          />
          <div style={{ position: "absolute", left: 28, right: 28, bottom: 22 }}>
            <div style={{ fontFamily: FONT_MONO, fontSize: 17, fontWeight: 700, color: PALETTE.gold }}>
              OFFICIAL MARVEL STUDIOS ACCOUNTS
            </div>
            <div style={{ fontFamily: FONT_DISPLAY, fontSize: 42, fontWeight: 700, color: PALETTE.textPrimary }}>
              0 POSTS // ALL HAIL GOD EMPEROR DOOM
            </div>
          </div>
        </div>

        {/* Right: Count Telemetry */}
        <div
          style={{
            height: "100%",
            minHeight: 0,
            backgroundColor: "rgba(10, 15, 24, 0.92)",
            border: `2px solid ${thirteenSwitched ? PALETTE.crimsonBright : PALETTE.gold}`,
            borderRadius: 14,
            padding: "36px 40px",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
          }}
        >
          <div>
            <div style={{ fontFamily: FONT_MONO, fontSize: 19, fontWeight: 700, color: PALETTE.amber, letterSpacing: "0.14em" }}>
              3 DAYS POST-DOOMSDAY LAUNCH
            </div>
            <div style={{ marginTop: 10, fontFamily: FONT_DISPLAY, fontSize: 112, fontWeight: 700, lineHeight: 0.9, color: PALETTE.gold }}>
              {thirteenSwitched ? "13 / 16" : "16"}
            </div>
            <div style={{ fontFamily: FONT_DISPLAY, fontSize: 44, fontWeight: 700, color: PALETTE.textPrimary, marginTop: 4 }}>
              {thirteenSwitched ? "SWITCHED TO BATTLEWORLD" : "CHARACTER ACCOUNTS WIPED"}
            </div>
          </div>

          <div
            style={{
              padding: "22px 24px",
              borderRadius: 12,
              backgroundColor: "rgba(127, 29, 29, 0.3)",
              border: `2px solid ${PALETTE.crimsonBright}`,
              opacity: thirteenSwitched ? 1 : 0.35,
            }}
          >
            <div style={{ fontFamily: FONT_MONO, fontSize: 17, fontWeight: 700, color: PALETTE.crimsonBright }}>
              SYNCHRONIZED BIO OVERRIDE
            </div>
            <div style={{ marginTop: 6, fontFamily: FONT_DISPLAY, fontSize: 38, color: PALETTE.textPrimary }}>
              &ldquo;ALL HAIL GOD EMPEROR DOOM&rdquo;
            </div>
          </div>

          {thirteenSwitched ? (
            <KineticStamp
              text="2 ACCOUNTS MISSING"
              color={PALETTE.emeraldBright}
              delayFrames={Math.round(0.08 * fps)}
              rotateDeg={-2}
              style={{ fontSize: 36, padding: "10px 20px", alignSelf: "flex-start" }}
            />
          ) : (
            <div style={{ fontFamily: FONT_MONO, fontSize: 20, color: PALETTE.textMuted }}>
              CAP • PANTHER • WIDOW • STRANGE • F4 • X-MEN
            </div>
          )}
        </div>
      </div>
    </AbsoluteFill>
  );
};

/* ============================================================================
 * BEAT 2.8 (f1201..f1416 | global f9108..f9323): Thor & Loki -> Valhalla
 * "Only two broke the pattern. Thor and Loki. Both updated their locations to one word. Valhalla."
 * ============================================================================ */
export const P2Beat8ThorLokiValhallaIG: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const lokiIn = frame >= 50;
  const valhallaReveal = frame >= 165;

  return (
    <AbsoluteFill style={{ backgroundColor: PALETTE.bgDeep, overflow: "hidden" }}>
      <BlueprintGridBackdrop accent={PALETTE.gold} opacity={0.14} />
      <VignetteOverlay strength={0.72} />

      <div
        style={{
          position: "absolute",
          inset: "74px 88px",
          display: "grid",
          gridTemplateRows: "auto minmax(0, 1fr) auto",
          gap: 24,
        }}
      >
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div>
            <div style={{ fontFamily: FONT_MONO, fontSize: 19, fontWeight: 700, color: PALETTE.emeraldBright, letterSpacing: "0.14em" }}>
              BROKE THE BATTLEWORLD PATTERN
            </div>
            <div style={{ fontFamily: FONT_DISPLAY, fontSize: 64, fontWeight: 700, lineHeight: 0.98, color: PALETTE.textPrimary }}>
              THOR &amp; LOKI <span style={{ color: PALETTE.gold }}>UPDATED ONE WORD</span>
            </div>
          </div>

          {valhallaReveal && (
            <KineticStamp
              text="PIN: VALHALLA"
              color={PALETTE.gold}
              delayFrames={Math.round(0.03 * fps)}
              rotateDeg={-2}
              style={{ fontSize: 40, padding: "10px 24px" }}
            />
          )}
        </div>

        <div
          style={{
            minHeight: 0,
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gridTemplateRows: "minmax(0, 1fr)",
            gap: 32,
          }}
        >
          <div
            style={{
              position: "relative",
              minHeight: 0,
              borderRadius: 16,
              overflow: "hidden",
              border: `2px solid ${PALETTE.gold}`,
              backgroundColor: "#0b0f14",
            }}
          >
            <Img
              src={staticFile("images/part2/ig_thor_valhalla.jpg")}
              style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "50% 48%" }}
            />
          </div>

          <div
            style={{
              position: "relative",
              minHeight: 0,
              borderRadius: 16,
              overflow: "hidden",
              border: `2px solid ${lokiIn ? PALETTE.emeraldBright : PALETTE.borderSubtle}`,
              backgroundColor: "#0b0f14",
              opacity: lokiIn ? 1 : 0.28,
            }}
          >
            <Img
              src={staticFile("images/part2/ig_loki_valhalla.jpg")}
              style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "50% 48%" }}
            />
          </div>
        </div>

        <div
          style={{
            padding: "16px 28px",
            borderRadius: 12,
            backgroundColor: "rgba(18, 22, 28, 0.92)",
            border: `1px solid ${PALETTE.borderSubtle}`,
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <span style={{ fontFamily: FONT_MONO, fontSize: 20, fontWeight: 700, color: PALETTE.textMuted }}>
            NO &ldquo;ALL HAIL GOD EMPEROR DOOM&rdquo; BIO
          </span>
          <span style={{ fontFamily: FONT_MONO, fontSize: 22, fontWeight: 700, color: PALETTE.gold }}>
            LOCATION: VALHALLA
          </span>
        </div>
      </div>
    </AbsoluteFill>
  );
};

/* ============================================================================
 * BEAT 2.9 (f1416..f1563 | global f9323..f9470): Sun Will Shine On Us Again
 * "Inside those golden halls, Loki keeps his promise that the sun will shine on them again."
 * ============================================================================ */
export const P2Beat9SunWillShineAgain: React.FC = () => {
  const frame = useCurrentFrame();

  return (
    <AbsoluteFill style={{ backgroundColor: PALETTE.bgDeep, overflow: "hidden" }}>
      <Img
        src={staticFile("images/part2/valhalla_halls.jpg")}
        style={{
          width: "100%",
          height: "100%",
          objectFit: "cover",
          opacity: 0.42,
        }}
      />
      <RisingEmbers colorMode="amber" />
      <VignetteOverlay strength={0.72} />

      <div
        style={{
          position: "absolute",
          inset: "80px 88px",
          display: "grid",
          gridTemplateRows: "minmax(0, 1fr) auto",
          gap: 28,
        }}
      >
        <div
          style={{
            minHeight: 0,
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gridTemplateRows: "minmax(0, 1fr)",
            gap: 36,
          }}
        >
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
              src={staticFile("images/part2/loki_tesseract_promise.jpg")}
              style={{
                width: "100%",
                height: "100%",
                objectFit: "cover",
                objectPosition: "62% 25%",
                willChange: "transform",
                transform: `scale(${interpolate(frame, [0, 147], [1.01, 1.07], {
                  extrapolateLeft: "clamp",
                  extrapolateRight: "clamp",
                })}) translateZ(0)`,
              }}
            />
            <AbsoluteFill
              style={{ background: "linear-gradient(180deg, rgba(6,10,14,0) 52%, rgba(6,10,14,0.94) 100%)" }}
            />
            <div style={{ position: "absolute", left: 28, bottom: 22 }}>
              <div style={{ fontFamily: FONT_MONO, fontSize: 18, fontWeight: 700, color: PALETTE.emeraldBright }}>
                INFINITY WAR PROMISE
              </div>
              <div style={{ fontFamily: FONT_DISPLAY, fontSize: 48, color: PALETTE.textPrimary }}>
                LOKI ODINSON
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
              src={staticFile("images/cold_thor_real.jpg")}
              style={{
                width: "100%",
                height: "100%",
                objectFit: "cover",
                objectPosition: "50% 25%",
                willChange: "transform",
                transform: `scale(${interpolate(frame, [0, 147], [1.01, 1.07], {
                  extrapolateLeft: "clamp",
                  extrapolateRight: "clamp",
                })}) translateZ(0)`,
              }}
            />
            <AbsoluteFill
              style={{ background: "linear-gradient(180deg, rgba(6,10,14,0) 52%, rgba(6,10,14,0.94) 100%)" }}
            />
            <div style={{ position: "absolute", left: 28, bottom: 22 }}>
              <div style={{ fontFamily: FONT_MONO, fontSize: 18, fontWeight: 700, color: PALETTE.gold }}>
                GOLDEN HALLS REUNION
              </div>
              <div style={{ fontFamily: FONT_DISPLAY, fontSize: 48, color: PALETTE.textPrimary }}>
                BROTHERS REUNITED
              </div>
            </div>
          </div>
        </div>

        <div
          style={{
            padding: "22px 36px",
            borderRadius: 14,
            backgroundColor: "rgba(10, 14, 20, 0.92)",
            border: `2px solid ${PALETTE.gold}`,
            textAlign: "center",
          }}
        >
          <div style={{ fontFamily: FONT_DISPLAY, fontSize: 52, fontWeight: 700, color: PALETTE.gold }}>
            &ldquo;I ASSURE YOU, BROTHER — THE SUN WILL SHINE ON US AGAIN.&rdquo;
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

/* ============================================================================
 * BEAT 2.10 (f1563..f1788 | global f9470..f9695): Rune King Thor & Valhalla Army
 * "Armed with Odin's runes, Thor ascends into Rune King Thor—tearing open a portal to Battleworld with fallen Asgardians behind him."
 * ============================================================================ */
export const P2Beat10RuneKingThorArmy: React.FC = () => {
  const frame = useCurrentFrame();
  const smash = frame >= 92;

  return (
    <AbsoluteFill style={{ backgroundColor: PALETTE.bgDeep, overflow: "hidden" }}>
      <BlueprintGridBackdrop accent={PALETTE.gold} opacity={0.14} />
      <VignetteOverlay strength={0.74} />

      <div
        style={{
          position: "absolute",
          inset: "80px 88px",
          display: "grid",
          gridTemplateColumns: "1.2fr 0.8fr",
          gridTemplateRows: "minmax(0, 1fr)",
          gap: 32,
          alignItems: "stretch",
        }}
      >
        {/* Left: Rune King Thor Comic Art */}
        <div
          style={{
            position: "relative",
            minHeight: 0,
            borderRadius: 14,
            overflow: "hidden",
            border: `2px solid ${PALETTE.gold}`,
            boxShadow: "0 20px 56px rgba(0,0,0,0.82)",
          }}
        >
          <Img
            src={staticFile(
              smash
                ? "images/part2/rune_king_thor_odinforce.jpg"
                : "images/part2/rune_king_thor_ravens.jpg",
            )}
            style={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
              objectPosition: smash ? "58% 25%" : "45% 18%",
            }}
          />
          <AbsoluteFill
            style={{ background: "linear-gradient(180deg, rgba(6,10,14,0.06) 50%, rgba(10,8,4,0.95) 100%)" }}
          />
          <div style={{ position: "absolute", left: 32, right: 32, bottom: 26 }}>
            <div style={{ fontFamily: FONT_MONO, fontSize: 18, fontWeight: 700, color: PALETTE.gold }}>
              ARMED WITH ODIN&apos;S RUNES
            </div>
            <div style={{ fontFamily: FONT_DISPLAY, fontSize: 60, fontWeight: 700, color: PALETTE.textPrimary }}>
              RUNE KING THOR ASCENDS
            </div>
          </div>
        </div>

        {/* Right: Fallen Asgardians in Valhalla (Jane Foster & Heimdall) */}
        <div
          style={{
            height: "100%",
            minHeight: 0,
            overflow: "hidden",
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
              border: `2px solid ${PALETTE.amber}`,
            }}
          >
            <Img
              src={staticFile("images/part2/jane_valhalla.jpg")}
              style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "50% 22%" }}
            />
            <AbsoluteFill
              style={{ background: "linear-gradient(180deg, rgba(6,10,14,0) 48%, rgba(6,10,14,0.94) 100%)" }}
            />
            <div style={{ position: "absolute", left: 24, bottom: 18 }}>
              <div style={{ fontFamily: FONT_MONO, fontSize: 16, fontWeight: 700, color: PALETTE.amber }}>
                VALHALLA ALLY
              </div>
              <div style={{ fontFamily: FONT_DISPLAY, fontSize: 38, color: PALETTE.textPrimary }}>
                JANE FOSTER // MIGHTY THOR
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
              src={staticFile("images/part2/heimdall_valhalla.jpg")}
              style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "50% 22%" }}
            />
            <AbsoluteFill
              style={{ background: "linear-gradient(180deg, rgba(6,10,14,0) 48%, rgba(6,10,14,0.94) 100%)" }}
            />
            <div style={{ position: "absolute", left: 24, bottom: 18 }}>
              <div style={{ fontFamily: FONT_MONO, fontSize: 16, fontWeight: 700, color: PALETTE.gold }}>
                GATEKEEPER + FALLEN ARMY
              </div>
              <div style={{ fontFamily: FONT_DISPLAY, fontSize: 38, color: PALETTE.textPrimary }}>
                HEIMDALL // PORTAL CHARGE
              </div>
            </div>
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

/* ============================================================================
 * BEAT 2.11 (f1788..f1969 | global f9695..f9876): Hemsworth Goodbye & Russo Warning
 * "Yes, Chris Hemsworth posted a thank-you video, and Joe Russo warned not every story ends happily."
 * ============================================================================ */
export const P2Beat11HemsworthRussoCatch: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const russoActive = frame >= 82;

  return (
    <AbsoluteFill style={{ backgroundColor: PALETTE.bgDeep, overflow: "hidden" }}>
      <BlueprintGridBackdrop accent={PALETTE.amber} opacity={0.14} />
      <VignetteOverlay strength={0.72} />

      <div
        style={{
          position: "absolute",
          inset: "84px 88px",
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gridTemplateRows: "minmax(0, 1fr)",
          gap: 36,
          alignItems: "stretch",
        }}
      >
        {/* Left: Chris Hemsworth Thank-You Video */}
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
            src={staticFile("images/part2/chris_hemsworth_portrait.jpg")}
            style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "50% 18%" }}
          />
          <AbsoluteFill
            style={{ background: "linear-gradient(180deg, rgba(6,10,14,0.12) 45%, rgba(6,10,14,0.96) 100%)" }}
          />
          <div style={{ position: "absolute", left: 30, right: 30, bottom: 26 }}>
            <div style={{ fontFamily: FONT_MONO, fontSize: 18, fontWeight: 700, color: PALETTE.cyan }}>
              THANK-YOU VIDEO // DEC 22, 2026
            </div>
            <div style={{ fontFamily: FONT_DISPLAY, fontSize: 48, fontWeight: 700, color: PALETTE.textPrimary }}>
              CHRIS HEMSWORTH&apos;S &ldquo;GOODBYE&rdquo;
            </div>
          </div>
        </div>

        {/* Right: Joe Russo Warning */}
        <div
          style={{
            position: "relative",
            minHeight: 0,
            borderRadius: 14,
            overflow: "hidden",
            border: `2px solid ${russoActive ? PALETTE.crimsonBright : PALETTE.borderSubtle}`,
            opacity: russoActive ? 1 : 0.3,
          }}
        >
          <Img
            src={staticFile("images/part3/joe_russo.jpg")}
            style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "50% 20%" }}
          />
          <AbsoluteFill
            style={{ background: "linear-gradient(180deg, rgba(16,6,8,0.18) 44%, rgba(16,6,8,0.96) 100%)" }}
          />
          <div style={{ position: "absolute", left: 30, right: 30, bottom: 26 }}>
            {russoActive && (
              <div style={{ marginBottom: 14 }}>
                <KineticStamp
                  text="NO HAPPY ENDINGS?"
                  color={PALETTE.crimsonBright}
                  delayFrames={Math.round(0.05 * fps)}
                  rotateDeg={-2}
                  style={{ fontSize: 36, padding: "8px 18px" }}
                />
              </div>
            )}
            <div style={{ fontFamily: FONT_MONO, fontSize: 18, fontWeight: 700, color: PALETTE.crimsonBright }}>
              JOE RUSSO WARNING
            </div>
            <div style={{ fontFamily: FONT_DISPLAY, fontSize: 44, fontWeight: 700, color: PALETTE.textPrimary }}>
              &ldquo;NOT EVERY STORY ENDS HAPPILY&rdquo;
            </div>
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

/* ============================================================================
 * BEAT 2.12 (f1969..f2070 | global f9876..f9977): Iron Man Endgame Callback
 * "Then again... they swore Iron Man was done after Endgame."
 * ============================================================================ */
export const P2Beat12EndgameIronManCallback: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  return (
    <AbsoluteFill style={{ backgroundColor: PALETTE.bgDeep, overflow: "hidden" }}>
      <BlueprintGridBackdrop accent={PALETTE.emeraldBright} opacity={0.15} />
      <VignetteOverlay strength={0.75} />

      <div
        style={{
          position: "absolute",
          inset: "82px 88px",
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gridTemplateRows: "minmax(0, 1fr)",
          gap: 36,
          alignItems: "stretch",
        }}
      >
        {/* Left: Tony Stark Endgame "Done" */}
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
            style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "50% 22%" }}
          />
          <AbsoluteFill
            style={{ background: "linear-gradient(180deg, rgba(6,10,14,0.12) 48%, rgba(6,10,14,0.95) 100%)" }}
          />
          <div style={{ position: "absolute", left: 30, right: 30, bottom: 26 }}>
            <div style={{ fontFamily: FONT_MONO, fontSize: 18, fontWeight: 700, color: PALETTE.amber }}>
              2019 // AVENGERS: ENDGAME
            </div>
            <div style={{ fontFamily: FONT_DISPLAY, fontSize: 50, fontWeight: 700, color: PALETTE.textPrimary }}>
              &ldquo;IRON MAN WAS DONE&rdquo;
            </div>
          </div>
        </div>

        {/* Right: RDJ Returned as Doctor Doom */}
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
            src={staticFile("images/cold_doom_real.jpg")}
            style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "50% 22%" }}
          />
          <AbsoluteFill
            style={{ background: "linear-gradient(180deg, rgba(6,10,14,0.12) 44%, rgba(6,14,10,0.95) 100%)" }}
          />
          <div style={{ position: "absolute", left: 30, right: 30, bottom: 26 }}>
            {frame >= 26 && (
              <div style={{ marginBottom: 14 }}>
                <KineticStamp
                  text="NO GOODBYE IS FINAL"
                  color={PALETTE.emeraldBright}
                  delayFrames={Math.round(0.04 * fps)}
                  rotateDeg={-2}
                  style={{ fontSize: 36, padding: "8px 18px" }}
                />
              </div>
            )}
            <div style={{ fontFamily: FONT_MONO, fontSize: 18, fontWeight: 700, color: PALETTE.emeraldBright }}>
              2026 // YET HERE WE ARE
            </div>
            <div style={{ fontFamily: FONT_DISPLAY, fontSize: 50, fontWeight: 700, color: PALETTE.textPrimary }}>
              RDJ RETURNED AS DOOM
            </div>
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};
