import { Composition, Folder } from "remotion";
import { ColdOpen, COLD_OPEN_DURATION_FRAMES } from "./coldOpen/ColdOpen";
import { Part5, PART5_DURATION_FRAMES } from "./part5/Part5";
import { Part4, PART4_DURATION_FRAMES } from "./part4/Part4";
import { Part3, PART3_DURATION_FRAMES } from "./part3/Part3";
import { Part2, PART2_DURATION_FRAMES } from "./part2/Part2";
import { Part1, PART1_DURATION_FRAMES } from "./part1/Part1";
import { FullVideo, FULL_VIDEO_DURATION_FRAMES } from "./FullVideo";

export const RemotionRoot: React.FC = () => {
  return (
    <Folder name="Secret-Wars">
      <Composition
        id="SecretWars-FullVideo"
        component={FullVideo}
        durationInFrames={FULL_VIDEO_DURATION_FRAMES}
        fps={30}
        width={1920}
        height={1080}
      />
      <Composition
        id="SecretWars-ColdOpen"
        component={ColdOpen}
        durationInFrames={COLD_OPEN_DURATION_FRAMES}
        fps={30}
        width={1920}
        height={1080}
      />
      <Composition
        id="SecretWars-Part5"
        component={Part5}
        durationInFrames={PART5_DURATION_FRAMES}
        fps={30}
        width={1920}
        height={1080}
      />
      <Composition
        id="SecretWars-Part4"
        component={Part4}
        durationInFrames={PART4_DURATION_FRAMES}
        fps={30}
        width={1920}
        height={1080}
      />
      <Composition
        id="SecretWars-Part3"
        component={Part3}
        durationInFrames={PART3_DURATION_FRAMES}
        fps={30}
        width={1920}
        height={1080}
      />
      <Composition
        id="SecretWars-Part2"
        component={Part2}
        durationInFrames={PART2_DURATION_FRAMES}
        fps={30}
        width={1920}
        height={1080}
      />
      <Composition
        id="SecretWars-Part1"
        component={Part1}
        durationInFrames={PART1_DURATION_FRAMES}
        fps={30}
        width={1920}
        height={1080}
      />
    </Folder>
  );
};
