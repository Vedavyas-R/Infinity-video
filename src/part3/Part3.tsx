import React from "react";
import { Audio } from "@remotion/media";
import { AbsoluteFill, Sequence, staticFile, useVideoConfig } from "remotion";
import {
  P3Beat1TitleCard,
  P3Beat2SlippedPastSpell,
  P3Beat3AcdcCue,
  P3Beat4Not616,
  P3Beat5Earth1438Variant,
  P3Beat6ThousandsOfStarks,
  P3Beat7QuitIronMan,
  P3Beat8StarkSolutionsOffGrid,
  P3Beat9MemoriesUntouched,
  P3Beat10Cave2008Parallel,
  P3Beat11HeliosNomad,
  P3Beat12SpideyJeanGrey,
  P3Beat13JoeRussoHint,
  P3Beat14MainTrio,
  P3Beat15TrojanHorseTwist,
} from "./Part3Beats";

export const PART3_START_FRAME = 5711;
export const PART3_DURATION_FRAMES = 2196;

export const PART3_SFX: ReadonlyArray<{
  frame: number;
  src: string;
  volume: number;
}> = [
  { frame: 4, src: "sfx/seal_stamp.wav", volume: 0.16 },
  { frame: 101, src: "sfx/whoosh_glide.wav", volume: 0.15 },
  { frame: 196, src: "sfx/shimmer_chime.wav", volume: 0.16 },
  { frame: 386, src: "sfx/seal_stamp.wav", volume: 0.17 },
  { frame: 458, src: "sfx/whoosh_glide.wav", volume: 0.15 },
  { frame: 552, src: "sfx/sonar_tick.wav", volume: 0.15 },
  { frame: 686, src: "sfx/whoosh_glide.wav", volume: 0.14 },
  { frame: 792, src: "sfx/sonar_tick.wav", volume: 0.15 },
  { frame: 962, src: "sfx/shimmer_chime.wav", volume: 0.16 },
  { frame: 1152, src: "sfx/seal_stamp.wav", volume: 0.17 },
  { frame: 1258, src: "sfx/whoosh_glide.wav", volume: 0.15 },
  { frame: 1470, src: "sfx/shimmer_chime.wav", volume: 0.16 },
  { frame: 1676, src: "sfx/sonar_tick.wav", volume: 0.15 },
  { frame: 1953, src: "sfx/shimmer_chime.wav", volume: 0.17 },
  { frame: 2028, src: "sfx/seal_stamp.wav", volume: 0.18 },
];

export const Part3Visuals: React.FC = () => {
  const { fps } = useVideoConfig();
  const premount = Math.round(1.5 * fps);

  return (
    <AbsoluteFill style={{ backgroundColor: "#070b0f" }}>
      <Sequence durationInFrames={101} premountFor={premount}>
        <P3Beat1TitleCard />
      </Sequence>
      <Sequence from={101} durationInFrames={91} premountFor={premount}>
        <P3Beat2SlippedPastSpell />
      </Sequence>
      <Sequence from={192} durationInFrames={132} premountFor={premount}>
        <P3Beat3AcdcCue />
      </Sequence>
      <Sequence from={324} durationInFrames={130} premountFor={premount}>
        <P3Beat4Not616 />
      </Sequence>
      <Sequence from={454} durationInFrames={95} premountFor={premount}>
        <P3Beat5Earth1438Variant />
      </Sequence>
      <Sequence from={549} durationInFrames={135} premountFor={premount}>
        <P3Beat6ThousandsOfStarks />
      </Sequence>
      <Sequence from={684} durationInFrames={104} premountFor={premount}>
        <P3Beat7QuitIronMan />
      </Sequence>
      <Sequence from={788} durationInFrames={169} premountFor={premount}>
        <P3Beat8StarkSolutionsOffGrid />
      </Sequence>
      <Sequence from={957} durationInFrames={131} premountFor={premount}>
        <P3Beat9MemoriesUntouched />
      </Sequence>
      <Sequence from={1088} durationInFrames={166} premountFor={premount}>
        <P3Beat10Cave2008Parallel />
      </Sequence>
      <Sequence from={1254} durationInFrames={156} premountFor={premount}>
        <P3Beat11HeliosNomad />
      </Sequence>
      <Sequence from={1410} durationInFrames={262} premountFor={premount}>
        <P3Beat12SpideyJeanGrey />
      </Sequence>
      <Sequence from={1672} durationInFrames={149} premountFor={premount}>
        <P3Beat13JoeRussoHint />
      </Sequence>
      <Sequence from={1821} durationInFrames={203} premountFor={premount}>
        <P3Beat14MainTrio />
      </Sequence>
      <Sequence from={2024} durationInFrames={172} premountFor={premount}>
        <P3Beat15TrojanHorseTwist />
      </Sequence>
    </AbsoluteFill>
  );
};

export const Part3: React.FC = () => {
  const { fps } = useVideoConfig();

  return (
    <AbsoluteFill style={{ backgroundColor: "#070b0f" }}>
      <Part3Visuals />

      <Audio
        src={staticFile("audio/narration_safe.wav")}
        trimBefore={PART3_START_FRAME}
        trimAfter={PART3_START_FRAME + PART3_DURATION_FRAMES}
        durationInFrames={PART3_DURATION_FRAMES}
        volume={0.96}
      />

      {PART3_SFX.map((sfx) => (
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
