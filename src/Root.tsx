import React from "react";
import { Composition } from "remotion";
import { BaisTutorialVideo, TOTAL_DURATION_FRAMES, VIDEO_FPS, VIDEO_HEIGHT, VIDEO_WIDTH } from "./BaisTutorialVideo";

export const RemotionRoot: React.FC = () => {
  return (
    <Composition
      id="BaisTutorial"
      component={BaisTutorialVideo}
      durationInFrames={TOTAL_DURATION_FRAMES}
      fps={VIDEO_FPS}
      width={VIDEO_WIDTH}
      height={VIDEO_HEIGHT}
    />
  );
};
