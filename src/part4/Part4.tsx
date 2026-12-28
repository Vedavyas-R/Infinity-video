import React from "react";
import { Audio } from "@remotion/media";
import { AbsoluteFill, Sequence, staticFile, useVideoConfig } from "remotion";
import { BackgroundMusic } from "../components/BackgroundMusic";
import {
  P4Beat1TitleCard,
  P4Beat2OffScreenDeath,
  P4Beat3StrangeParallel,
  P4Beat4TvaYggdrasilCard,
  P4Beat5RehearsedLoops,
  P4Beat6aPushEarth828,
  P4Beat6bCouncilOfKangs,
  P4Beat7CrackedKangTrophy,
  P4Beat8SteveKeycardPocket,
  P4Beat9CoreAndThorDreams,
  P4Beat10InsideTheMachine,
  P4Beat11TheCatch,
} from "./Part4Beats";

export const PART4_START_FRAME = 3654;
export const PART4_DURATION_FRAMES = 2057;

export const Part4Visuals: React.FC = () => {
  const { fps } = useVideoConfig();
  const premount = Math.round(1.5 * fps);

  return (
    <AbsoluteFill style={{ backgroundColor: "#070b0f" }}>
      <Sequence durationInFrames={80} premountFor={premount}>
        <P4Beat1TitleCard />
      </Sequence>
      <Sequence from={80} durationInFrames={168} premountFor={premount}>
        <P4Beat2OffScreenDeath />
      </Sequence>
      <Sequence from={248} durationInFrames={240} premountFor={premount}>
        <P4Beat3StrangeParallel />
      </Sequence>
      <Sequence from={488} durationInFrames={180} premountFor={premount}>
        <P4Beat4TvaYggdrasilCard />
      </Sequence>
      <Sequence from={668} durationInFrames={288} premountFor={premount}>
        <P4Beat5RehearsedLoops />
      </Sequence>
      <Sequence from={956} durationInFrames={116} premountFor={premount}>
        <P4Beat6aPushEarth828 />
      </Sequence>
      <Sequence from={1072} durationInFrames={114} premountFor={premount}>
        <P4Beat6bCouncilOfKangs />
      </Sequence>
      <Sequence from={1186} durationInFrames={169} premountFor={premount}>
        <P4Beat7CrackedKangTrophy />
      </Sequence>
      <Sequence from={1355} durationInFrames={171} premountFor={premount}>
        <P4Beat8SteveKeycardPocket />
      </Sequence>
      <Sequence from={1526} durationInFrames={182} premountFor={premount}>
        <P4Beat9CoreAndThorDreams />
      </Sequence>
      <Sequence from={1708} durationInFrames={92} premountFor={premount}>
        <P4Beat10InsideTheMachine />
      </Sequence>
      <Sequence from={1800} durationInFrames={257} premountFor={premount}>
        <P4Beat11TheCatch />
      </Sequence>
    </AbsoluteFill>
  );
};

export const Part4: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: "#070b0f" }}>
      <Part4Visuals />

      <Audio
        src={staticFile("audio/narration_safe.wav")}
        trimBefore={PART4_START_FRAME}
        trimAfter={PART4_START_FRAME + PART4_DURATION_FRAMES}
        durationInFrames={PART4_DURATION_FRAMES}
        volume={0.96}
      />

      <BackgroundMusic
        durationInFrames={PART4_DURATION_FRAMES}
        fadeInFrames={10}
      />
    </AbsoluteFill>
  );
};
