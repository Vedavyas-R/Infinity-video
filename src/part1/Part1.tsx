import React from "react";
import { Audio } from "@remotion/media";
import { AbsoluteFill, Sequence, staticFile, useVideoConfig } from "remotion";
import {
  P1Beat1TitleCard,
  P1Beat2DoomAccusation,
  P1Beat3MjolnirRefused,
  P1Beat4FreezeChalkboard,
  P1Beat5QuantumProof,
  P1Beat6VictorsOwnMath,
  P1Beat7ComicParallel1964,
  P1Beat8JoeRussoQuote,
  P1Beat9AuditShattersMyth,
  P1Beat10MjolnirFliesHome,
  P1Beat11FinalBlowChoice,
  P1Beat12RandropOutro,
} from "./Part1Beats";

export const PART1_START_FRAME = 9977;
export const PART1_DURATION_FRAMES = 2827;

export const PART1_SFX: ReadonlyArray<{
  frame: number;
  src: string;
  volume: number;
}> = [
  { frame: 4, src: "sfx/seal_stamp.wav", volume: 0.16 },
  { frame: 260, src: "sfx/whoosh_glide.wav", volume: 0.15 },
  { frame: 528, src: "sfx/sonar_tick.wav", volume: 0.15 },
  { frame: 698, src: "sfx/whoosh_glide.wav", volume: 0.16 },
  { frame: 902, src: "sfx/seal_stamp.wav", volume: 0.18 },
  { frame: 965, src: "sfx/sonar_tick.wav", volume: 0.15 },
  { frame: 1337, src: "sfx/seal_stamp.wav", volume: 0.18 },
  { frame: 1392, src: "sfx/whoosh_glide.wav", volume: 0.16 },
  { frame: 1494, src: "sfx/shimmer_chime.wav", volume: 0.16 },
  { frame: 1800, src: "sfx/sonar_tick.wav", volume: 0.14 },
  { frame: 2002, src: "sfx/whoosh_glide.wav", volume: 0.16 },
  { frame: 2228, src: "sfx/seal_stamp.wav", volume: 0.18 },
  { frame: 2290, src: "sfx/shimmer_chime.wav", volume: 0.17 },
  { frame: 2470, src: "sfx/seal_stamp.wav", volume: 0.18 },
  { frame: 2530, src: "sfx/whoosh_glide.wav", volume: 0.16 },
  { frame: 2715, src: "sfx/shimmer_chime.wav", volume: 0.17 },
];

export const Part1Visuals: React.FC = () => {
  const { fps } = useVideoConfig();
  const premount = Math.round(1.5 * fps);

  return (
    <AbsoluteFill style={{ backgroundColor: "#070b0f" }}>
      <Sequence durationInFrames={260} premountFor={premount}>
        <P1Beat1TitleCard />
      </Sequence>
      <Sequence from={260} durationInFrames={268} premountFor={premount}>
        <P1Beat2DoomAccusation />
      </Sequence>
      <Sequence from={528} durationInFrames={170} premountFor={premount}>
        <P1Beat3MjolnirRefused />
      </Sequence>
      <Sequence from={698} durationInFrames={267} premountFor={premount}>
        <P1Beat4FreezeChalkboard />
      </Sequence>
      <Sequence from={965} durationInFrames={427} premountFor={premount}>
        <P1Beat5QuantumProof />
      </Sequence>
      <Sequence from={1392} durationInFrames={102} premountFor={premount}>
        <P1Beat6VictorsOwnMath />
      </Sequence>
      <Sequence from={1494} durationInFrames={306} premountFor={premount}>
        <P1Beat7ComicParallel1964 />
      </Sequence>
      <Sequence from={1800} durationInFrames={202} premountFor={premount}>
        <P1Beat8JoeRussoQuote />
      </Sequence>
      <Sequence from={2002} durationInFrames={288} premountFor={premount}>
        <P1Beat9AuditShattersMyth />
      </Sequence>
      <Sequence from={2290} durationInFrames={240} premountFor={premount}>
        <P1Beat10MjolnirFliesHome />
      </Sequence>
      <Sequence from={2530} durationInFrames={185} premountFor={premount}>
        <P1Beat11FinalBlowChoice />
      </Sequence>
      <Sequence from={2715} durationInFrames={112} premountFor={premount}>
        <P1Beat12RandropOutro />
      </Sequence>
    </AbsoluteFill>
  );
};

export const Part1: React.FC = () => {
  const { fps } = useVideoConfig();

  return (
    <AbsoluteFill style={{ backgroundColor: "#070b0f" }}>
      <Part1Visuals />

      <Audio
        src={staticFile("audio/narration_safe.wav")}
        trimBefore={PART1_START_FRAME}
        trimAfter={PART1_START_FRAME + PART1_DURATION_FRAMES}
        durationInFrames={PART1_DURATION_FRAMES}
        volume={0.96}
      />

      {PART1_SFX.map((sfx) => (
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
