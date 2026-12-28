import React from "react";
import { Audio } from "@remotion/media";
import { AbsoluteFill, Sequence, staticFile, useVideoConfig } from "remotion";
import {
  P2Beat1TitleCard,
  P2Beat2GodHoldingHeart,
  P2Beat3ThunderGodAfterlife,
  P2Beat4UnmaskedFatalBlast,
  P2Beat5OdinforceStormbreaker,
  P2Beat6DoomAxeConduit,
  P2Beat7InstagramWipe,
  P2Beat8ThorLokiValhallaIG,
  P2Beat9SunWillShineAgain,
  P2Beat10RuneKingThorArmy,
  P2Beat11HemsworthRussoCatch,
  P2Beat12EndgameIronManCallback,
} from "./Part2Beats";

export const PART2_START_FRAME = 7907;
export const PART2_DURATION_FRAMES = 2070;

export const PART2_SFX: ReadonlyArray<{
  frame: number;
  src: string;
  volume: number;
}> = [
  { frame: 4, src: "sfx/seal_stamp.wav", volume: 0.16 },
  { frame: 77, src: "sfx/whoosh_glide.wav", volume: 0.15 },
  { frame: 148, src: "sfx/sonar_tick.wav", volume: 0.14 },
  { frame: 231, src: "sfx/shimmer_chime.wav", volume: 0.16 },
  { frame: 317, src: "sfx/whoosh_glide.wav", volume: 0.15 },
  { frame: 435, src: "sfx/seal_stamp.wav", volume: 0.18 },
  { frame: 476, src: "sfx/shimmer_chime.wav", volume: 0.16 },
  { frame: 678, src: "sfx/whoosh_glide.wav", volume: 0.15 },
  { frame: 938, src: "sfx/sonar_tick.wav", volume: 0.15 },
  { frame: 1081, src: "sfx/seal_stamp.wav", volume: 0.16 },
  { frame: 1201, src: "sfx/shimmer_chime.wav", volume: 0.17 },
  { frame: 1416, src: "sfx/shimmer_chime.wav", volume: 0.16 },
  { frame: 1563, src: "sfx/whoosh_glide.wav", volume: 0.16 },
  { frame: 1788, src: "sfx/sonar_tick.wav", volume: 0.14 },
  { frame: 1969, src: "sfx/seal_stamp.wav", volume: 0.17 },
];

export const Part2Visuals: React.FC = () => {
  const { fps } = useVideoConfig();
  const premount = Math.round(1.5 * fps);

  return (
    <AbsoluteFill style={{ backgroundColor: "#070b0f" }}>
      <Sequence durationInFrames={77} premountFor={premount}>
        <P2Beat1TitleCard />
      </Sequence>
      <Sequence from={77} durationInFrames={154} premountFor={premount}>
        <P2Beat2GodHoldingHeart />
      </Sequence>
      <Sequence from={231} durationInFrames={86} premountFor={premount}>
        <P2Beat3ThunderGodAfterlife />
      </Sequence>
      <Sequence from={317} durationInFrames={159} premountFor={premount}>
        <P2Beat4UnmaskedFatalBlast />
      </Sequence>
      <Sequence from={476} durationInFrames={202} premountFor={premount}>
        <P2Beat5OdinforceStormbreaker />
      </Sequence>
      <Sequence from={678} durationInFrames={260} premountFor={premount}>
        <P2Beat6DoomAxeConduit />
      </Sequence>
      <Sequence from={938} durationInFrames={263} premountFor={premount}>
        <P2Beat7InstagramWipe />
      </Sequence>
      <Sequence from={1201} durationInFrames={215} premountFor={premount}>
        <P2Beat8ThorLokiValhallaIG />
      </Sequence>
      <Sequence from={1416} durationInFrames={147} premountFor={premount}>
        <P2Beat9SunWillShineAgain />
      </Sequence>
      <Sequence from={1563} durationInFrames={225} premountFor={premount}>
        <P2Beat10RuneKingThorArmy />
      </Sequence>
      <Sequence from={1788} durationInFrames={181} premountFor={premount}>
        <P2Beat11HemsworthRussoCatch />
      </Sequence>
      <Sequence from={1969} durationInFrames={101} premountFor={premount}>
        <P2Beat12EndgameIronManCallback />
      </Sequence>
    </AbsoluteFill>
  );
};

export const Part2: React.FC = () => {
  const { fps } = useVideoConfig();

  return (
    <AbsoluteFill style={{ backgroundColor: "#070b0f" }}>
      <Part2Visuals />

      <Audio
        src={staticFile("audio/narration_safe.wav")}
        trimBefore={PART2_START_FRAME}
        trimAfter={PART2_START_FRAME + PART2_DURATION_FRAMES}
        durationInFrames={PART2_DURATION_FRAMES}
        volume={0.96}
      />

      {PART2_SFX.map((sfx) => (
        <Sequence
          key={`${sfx.frame}-${sfx.src}`}
          from={sfx.frame}
          durationInFrames={Math.round(1.5 * fps)}
          layout="none"
        >
          <Audio src={staticFile(sfx.src)} volume={sfx.volume} />
        </Sequence>
      ))}
    </AbsoluteFill>
  );
};
