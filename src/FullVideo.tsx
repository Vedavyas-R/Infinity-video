import React from "react";
import { Audio } from "@remotion/media";
import { AbsoluteFill, Sequence, staticFile, useVideoConfig } from "remotion";
import { COLD_OPEN_DURATION_FRAMES, COLD_OPEN_SFX, ColdOpenVisuals } from "./coldOpen/ColdOpen";
import { PART5_DURATION_FRAMES, PART5_SFX, PART5_START_FRAME, Part5Visuals } from "./part5/Part5";
import { PART4_DURATION_FRAMES, PART4_SFX, PART4_START_FRAME, Part4Visuals } from "./part4/Part4";
import { PART3_DURATION_FRAMES, PART3_SFX, PART3_START_FRAME, Part3Visuals } from "./part3/Part3";
import { PART2_DURATION_FRAMES, PART2_SFX, PART2_START_FRAME, Part2Visuals } from "./part2/Part2";
import { PART1_DURATION_FRAMES, PART1_SFX, PART1_START_FRAME, Part1Visuals } from "./part1/Part1";

export const FULL_VIDEO_DURATION_FRAMES = PART1_START_FRAME + PART1_DURATION_FRAMES; // 12804 frames = 7m06.8s

const ALL_SFX = [
  ...COLD_OPEN_SFX.map((s) => ({ ...s, frame: s.frame })),
  ...PART5_SFX.map((s) => ({ ...s, frame: s.frame + PART5_START_FRAME })),
  ...PART4_SFX.map((s) => ({ ...s, frame: s.frame + PART4_START_FRAME })),
  ...PART3_SFX.map((s) => ({ ...s, frame: s.frame + PART3_START_FRAME })),
  ...PART2_SFX.map((s) => ({ ...s, frame: s.frame + PART2_START_FRAME })),
  ...PART1_SFX.map((s) => ({ ...s, frame: s.frame + PART1_START_FRAME })),
];

export const FullVideo: React.FC = () => {
  const { fps } = useVideoConfig();
  const chapterPremount = Math.round(2 * fps);

  return (
    <AbsoluteFill style={{ backgroundColor: "#070b0f" }}>
      <Sequence durationInFrames={COLD_OPEN_DURATION_FRAMES} premountFor={chapterPremount}>
        <ColdOpenVisuals />
      </Sequence>
      <Sequence
        from={PART5_START_FRAME}
        durationInFrames={PART5_DURATION_FRAMES}
        premountFor={chapterPremount}
      >
        <Part5Visuals />
      </Sequence>
      <Sequence
        from={PART4_START_FRAME}
        durationInFrames={PART4_DURATION_FRAMES}
        premountFor={chapterPremount}
      >
        <Part4Visuals />
      </Sequence>
      <Sequence
        from={PART3_START_FRAME}
        durationInFrames={PART3_DURATION_FRAMES}
        premountFor={chapterPremount}
      >
        <Part3Visuals />
      </Sequence>
      <Sequence
        from={PART2_START_FRAME}
        durationInFrames={PART2_DURATION_FRAMES}
        premountFor={chapterPremount}
      >
        <Part2Visuals />
      </Sequence>
      <Sequence
        from={PART1_START_FRAME}
        durationInFrames={PART1_DURATION_FRAMES}
        premountFor={chapterPremount}
      >
        <Part1Visuals />
      </Sequence>

      <Audio
        src={staticFile("audio/narration_safe.wav")}
        durationInFrames={FULL_VIDEO_DURATION_FRAMES}
        volume={0.96}
      />

      {ALL_SFX.map((sfx) => (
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
