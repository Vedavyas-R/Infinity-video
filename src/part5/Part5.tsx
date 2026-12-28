import React from "react";
import { Audio } from "@remotion/media";
import { AbsoluteFill, Sequence, staticFile, useVideoConfig } from "remotion";
import {
  P5Beat1TitleCard,
  P5Beat2TimeJump,
  P5Beat3FranklinGrown,
  P5Beat4DoomCourt,
  P5Beat5BeneathFortress,
  P5Beat6aCaptiveRoster,
  P5Beat6bPowerSiphon,
  P5Beat7LeakedCallSheet,
  P5Beat8RussoWanda,
  P5Beat9FeigeResetSlate,
  P5Beat10aInsideRebellion,
  P5Beat10bShatterBattleworld,
  P5Beat11TheCatch,
} from "./Part5Beats";

export const PART5_START_FRAME = 1495;
export const PART5_DURATION_FRAMES = 2159;

export const PART5_SFX: ReadonlyArray<{
  frame: number;
  src: string;
  volume: number;
}> = [
  { frame: 4, src: "sfx/seal_stamp.wav", volume: 0.16 },
  { frame: 92, src: "sfx/whoosh_glide.wav", volume: 0.15 },
  { frame: 170, src: "sfx/sonar_tick.wav", volume: 0.16 },
  { frame: 346, src: "sfx/whoosh_glide.wav", volume: 0.14 },
  { frame: 465, src: "sfx/sonar_tick.wav", volume: 0.14 },
  { frame: 688, src: "sfx/whoosh_glide.wav", volume: 0.15 },
  { frame: 770, src: "sfx/shimmer_chime.wav", volume: 0.16 },
  { frame: 1138, src: "sfx/sonar_tick.wav", volume: 0.14 },
  { frame: 1338, src: "sfx/seal_stamp.wav", volume: 0.17 },
  { frame: 1546, src: "sfx/whoosh_glide.wav", volume: 0.14 },
  { frame: 1895, src: "sfx/shimmer_chime.wav", volume: 0.17 },
  { frame: 2010, src: "sfx/seal_stamp.wav", volume: 0.18 },
];

export const Part5Visuals: React.FC = () => {
  const { fps } = useVideoConfig();
  const premount = Math.round(1.5 * fps);

  return (
    <AbsoluteFill style={{ backgroundColor: "#070b0f" }}>
      <Sequence durationInFrames={92} premountFor={premount}>
        <P5Beat1TitleCard />
      </Sequence>
      <Sequence from={92} durationInFrames={254} premountFor={premount}>
        <P5Beat2TimeJump />
      </Sequence>
      <Sequence from={346} durationInFrames={119} premountFor={premount}>
        <P5Beat3FranklinGrown />
      </Sequence>
      <Sequence from={465} durationInFrames={223} premountFor={premount}>
        <P5Beat4DoomCourt />
      </Sequence>
      <Sequence from={688} durationInFrames={82} premountFor={premount}>
        <P5Beat5BeneathFortress />
      </Sequence>
      <Sequence from={770} durationInFrames={205} premountFor={premount}>
        <P5Beat6aCaptiveRoster />
      </Sequence>
      <Sequence from={975} durationInFrames={163} premountFor={premount}>
        <P5Beat6bPowerSiphon />
      </Sequence>
      <Sequence from={1138} durationInFrames={246} premountFor={premount}>
        <P5Beat7LeakedCallSheet />
      </Sequence>
      <Sequence from={1384} durationInFrames={162} premountFor={premount}>
        <P5Beat8RussoWanda />
      </Sequence>
      <Sequence from={1546} durationInFrames={234} premountFor={premount}>
        <P5Beat9FeigeResetSlate />
      </Sequence>
      <Sequence from={1780} durationInFrames={115} premountFor={premount}>
        <P5Beat10aInsideRebellion />
      </Sequence>
      <Sequence from={1895} durationInFrames={115} premountFor={premount}>
        <P5Beat10bShatterBattleworld />
      </Sequence>
      <Sequence from={2010} durationInFrames={149} premountFor={premount}>
        <P5Beat11TheCatch />
      </Sequence>
    </AbsoluteFill>
  );
};

export const Part5: React.FC = () => {
  const { fps } = useVideoConfig();

  return (
    <AbsoluteFill style={{ backgroundColor: "#070b0f" }}>
      <Part5Visuals />

      <Audio
        src={staticFile("audio/narration_safe.wav")}
        trimBefore={PART5_START_FRAME}
        trimAfter={PART5_START_FRAME + PART5_DURATION_FRAMES}
        durationInFrames={PART5_DURATION_FRAMES}
        volume={0.96}
      />

      {PART5_SFX.map((sfx) => (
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
