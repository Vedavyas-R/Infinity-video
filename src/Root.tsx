import React from "react";
import { AbsoluteFill, Composition, Folder } from "remotion";

const EmptyPlaceholder: React.FC = () => {
  return (
    <AbsoluteFill
      style={{
        backgroundColor: "#070a0f",
        color: "#e2e8f0",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        fontFamily: "system-ui, sans-serif",
        fontSize: 42,
        fontWeight: 700,
      }}
    >
      Infinity Studio — Ready for Next Project
    </AbsoluteFill>
  );
};

export const RemotionRoot: React.FC = () => {
  return (
    <Folder name="Infinity-Video">
      <Composition
        id="InfinityStudio-Empty"
        component={EmptyPlaceholder}
        durationInFrames={150}
        fps={30}
        width={1920}
        height={1080}
      />
    </Folder>
  );
};
