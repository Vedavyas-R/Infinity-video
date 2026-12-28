import React from "react";
import { Audio } from "@remotion/media";
import { AbsoluteFill, Sequence, staticFile, useVideoConfig } from "remotion";
import { BackgroundMusic } from "../components/BackgroundMusic";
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

      <BackgroundMusic
        durationInFrames={PART1_DURATION_FRAMES}
        fadeInFrames={10}
        muteOutro
      />
    </AbsoluteFill>
  );
};
