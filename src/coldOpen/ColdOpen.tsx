import React from "react";
import { Audio } from "@remotion/media";
import { AbsoluteFill, Sequence, staticFile, useVideoConfig } from "remotion";
import {
  Beat1DoomThrone,
  Beat2ThorLokiFall,
  Beat3NomadMjolnir,
  Beat4IncursionBattleworld,
  Beat5MemoryVault,
  Beat6StarkPodCrash,
  Beat7EvidenceBoard,
  Beat8CountdownTeaser,
} from "./ColdOpenBeats";

export const COLD_OPEN_DURATION_FRAMES = 1495;

const COLD_OPEN_SFX: ReadonlyArray<{
  frame: number;
  src: string;
  volume: number;
}> = [
  { frame: 6, src: "sfx/whoosh_glide.wav", volume: 0.15 },
  { frame: 196, src: "sfx/sonar_tick.wav", volume: 0.15 },
  { frame: 232, src: "sfx/seal_stamp.wav", volume: 0.16 },
  { frame: 304, src: "sfx/whoosh_glide.wav", volume: 0.15 },
  { frame: 370, src: "sfx/seal_stamp.wav", volume: 0.18 },
  { frame: 526, src: "sfx/shimmer_chime.wav", volume: 0.16 },
  { frame: 794, src: "sfx/sonar_tick.wav", volume: 0.15 },
  { frame: 878, src: "sfx/whoosh_glide.wav", volume: 0.17 },
  { frame: 1016, src: "sfx/sonar_tick.wav", volume: 0.14 },
  { frame: 1185, src: "sfx/shimmer_chime.wav", volume: 0.16 },
  { frame: 1390, src: "sfx/seal_stamp.wav", volume: 0.17 },
];

export const ColdOpenVisuals: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: "#070b0f" }}>
      <Sequence durationInFrames={196} layout="none">
        <Beat1DoomThrone />
      </Sequence>
      <Sequence from={196} durationInFrames={108} layout="none">
        <Beat2ThorLokiFall />
      </Sequence>
      <Sequence from={304} durationInFrames={110} layout="none">
        <Beat3NomadMjolnir />
      </Sequence>
      <Sequence from={414} durationInFrames={294} layout="none">
        <Beat4IncursionBattleworld />
      </Sequence>
      <Sequence from={708} durationInFrames={170} layout="none">
        <Beat5MemoryVault />
      </Sequence>
      <Sequence from={878} durationInFrames={138} layout="none">
        <Beat6StarkPodCrash />
      </Sequence>
      <Sequence from={1016} durationInFrames={274} layout="none">
        <Beat7EvidenceBoard />
      </Sequence>
      <Sequence from={1290} durationInFrames={205} layout="none">
        <Beat8CountdownTeaser />
      </Sequence>
    </AbsoluteFill>
  );
};

export const ColdOpen: React.FC = () => {
  const { fps } = useVideoConfig();

  return (
    <AbsoluteFill style={{ backgroundColor: "#070b0f" }}>
      <ColdOpenVisuals />

      <Audio
        src={staticFile("audio/narration_safe.wav")}
        durationInFrames={COLD_OPEN_DURATION_FRAMES}
        volume={0.96}
      />

      {COLD_OPEN_SFX.map((cue, idx) => (
        <Sequence
          key={`${cue.frame}-${idx}`}
          from={cue.frame}
          durationInFrames={2 * fps}
          layout="none"
        >
          <Audio src={staticFile(cue.src)} volume={cue.volume} />
        </Sequence>
      ))}
    </AbsoluteFill>
  );
};
