import React from "react";
import { Audio } from "@remotion/media";
import { interpolate, staticFile } from "remotion";

export const BGM_VOLUME = 0.15;

type BackgroundMusicProps = {
  /** Total frame span across which the BGM plays. */
  durationInFrames: number;
  /** Fade in duration in frames at the start of the BGM span (default 15 = 0.5s). */
  fadeInFrames?: number;
  /** Whether to mute the last ~2.5-3s ("subscribe to randrop" outro). */
  muteOutro?: boolean;
};

export const BackgroundMusic: React.FC<BackgroundMusicProps> = ({
  durationInFrames,
  fadeInFrames = 15,
  muteOutro = false,
}) => {
  const fadeOutStart = Math.max(fadeInFrames + 1, durationInFrames - 95);
  const fadeOutEnd = Math.max(fadeOutStart + 1, durationInFrames - 75);

  return (
    <Audio
      src={staticFile("audio/bgm_thriller.mp3")}
      loop
      loopVolumeCurveBehavior="extend"
      volume={(f) => {
        const fadeIn =
          fadeInFrames > 0
            ? interpolate(f, [0, fadeInFrames], [0, 1], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
              })
            : 1;

        if (!muteOutro) {
          return BGM_VOLUME * fadeIn;
        }

        const fadeOut = interpolate(f, [fadeOutStart, fadeOutEnd], [1, 0], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        });

        return BGM_VOLUME * fadeIn * fadeOut;
      }}
    />
  );
};
