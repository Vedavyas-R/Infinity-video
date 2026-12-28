import React from "react";
import { Audio } from "@remotion/media";
import { AbsoluteFill, Sequence, staticFile, useVideoConfig } from "remotion";
import {
  Beat1aThrone,
  Beat1bDoom,
  Beat2aThor,
  Beat2bLoki,
  Beat3aSteve,
  Beat3bMjolnir,
  Beat4aIncursion,
  Beat4bBattleworld,
  Beat5aMemoryWipe,
  Beat5bMagicVault,
  Beat6StarkPodCrash,
  Beat7EvidenceBoard,
  Beat8CountdownTeaser,
} from "./ColdOpenBeats";

export const COLD_OPEN_DURATION_FRAMES = 1495;

export const ColdOpenVisuals: React.FC = () => {
  const { fps } = useVideoConfig();

  return (
    <AbsoluteFill style={{ backgroundColor: "#070b0f" }}>
      <Sequence durationInFrames={105} premountFor={Math.round(1.5 * fps)}>
        <Beat1aThrone />
      </Sequence>
      <Sequence from={105} durationInFrames={91} premountFor={Math.round(1.5 * fps)}>
        <Beat1bDoom />
      </Sequence>
      <Sequence from={196} durationInFrames={36} premountFor={Math.round(1.5 * fps)}>
        <Beat2aThor />
      </Sequence>
      <Sequence from={232} durationInFrames={72} premountFor={Math.round(1.5 * fps)}>
        <Beat2bLoki />
      </Sequence>
      <Sequence from={304} durationInFrames={66} premountFor={Math.round(1.5 * fps)}>
        <Beat3aSteve />
      </Sequence>
      <Sequence from={370} durationInFrames={44} premountFor={Math.round(1.5 * fps)}>
        <Beat3bMjolnir />
      </Sequence>
      <Sequence from={414} durationInFrames={112} premountFor={Math.round(1.5 * fps)}>
        <Beat4aIncursion />
      </Sequence>
      <Sequence from={526} durationInFrames={182} premountFor={Math.round(1.5 * fps)}>
        <Beat4bBattleworld />
      </Sequence>
      <Sequence from={708} durationInFrames={86} premountFor={Math.round(1.5 * fps)}>
        <Beat5aMemoryWipe />
      </Sequence>
      <Sequence from={794} durationInFrames={84} premountFor={Math.round(1.5 * fps)}>
        <Beat5bMagicVault />
      </Sequence>
      <Sequence from={878} durationInFrames={138} premountFor={Math.round(1.5 * fps)}>
        <Beat6StarkPodCrash />
      </Sequence>
      <Sequence from={1016} durationInFrames={274} premountFor={Math.round(1.5 * fps)}>
        <Beat7EvidenceBoard />
      </Sequence>
      <Sequence from={1290} durationInFrames={205} premountFor={Math.round(1.5 * fps)}>
        <Beat8CountdownTeaser />
      </Sequence>
    </AbsoluteFill>
  );
};

export const ColdOpen: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: "#070b0f" }}>
      <ColdOpenVisuals />

      {/* HeyGen Narration (16kHz/48kHz PCM with -1.7dB headroom) */}
      <Audio
        src={staticFile("audio/narration_safe.wav")}
        durationInFrames={COLD_OPEN_DURATION_FRAMES}
        volume={0.96}
      />
    </AbsoluteFill>
  );
};
