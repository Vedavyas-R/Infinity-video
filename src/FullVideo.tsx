import React from "react";
import { Audio } from "@remotion/media";
import { AbsoluteFill, Sequence, staticFile, useVideoConfig } from "remotion";
import { BackgroundMusic } from "./components/BackgroundMusic";
import { COLD_OPEN_DURATION_FRAMES, ColdOpenVisuals } from "./coldOpen/ColdOpen";
import { PART5_DURATION_FRAMES, PART5_START_FRAME, Part5Visuals } from "./part5/Part5";
import { PART4_DURATION_FRAMES, PART4_START_FRAME, Part4Visuals } from "./part4/Part4";
import { PART3_DURATION_FRAMES, PART3_START_FRAME, Part3Visuals } from "./part3/Part3";
import { PART2_DURATION_FRAMES, PART2_START_FRAME, Part2Visuals } from "./part2/Part2";
import { PART1_DURATION_FRAMES, PART1_START_FRAME, Part1Visuals } from "./part1/Part1";

export const FULL_VIDEO_DURATION_FRAMES = PART1_START_FRAME + PART1_DURATION_FRAMES; // 12804 frames = 7m06.8s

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

      <Sequence
        from={PART5_START_FRAME}
        durationInFrames={FULL_VIDEO_DURATION_FRAMES - PART5_START_FRAME}
      >
        <BackgroundMusic
          durationInFrames={FULL_VIDEO_DURATION_FRAMES - PART5_START_FRAME}
          muteOutro
        />
      </Sequence>
    </AbsoluteFill>
  );
};
