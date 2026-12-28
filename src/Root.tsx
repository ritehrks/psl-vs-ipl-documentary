import React from "react";
import { Composition } from "remotion";
import { Documentary } from "./Documentary";
import { Act01 } from "./acts/Act01";
import { Act02 } from "./acts/Act02";
import { Act03 } from "./acts/Act03";
import { Act04 } from "./acts/Act04";
import { ACTS, FPS, TOTAL_DURATION_IN_FRAMES } from "./data/timeline";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="Documentary"
        component={Documentary}
        durationInFrames={TOTAL_DURATION_IN_FRAMES}
        fps={FPS}
        width={1920}
        height={1080}
      />
      <Composition
        id="Act01"
        component={Act01}
        durationInFrames={ACTS[0].durationInFrames}
        fps={FPS}
        width={1920}
        height={1080}
      />
      <Composition
        id="Act02"
        component={Act02}
        durationInFrames={ACTS[1].durationInFrames}
        fps={FPS}
        width={1920}
        height={1080}
      />
      <Composition
        id="Act03"
        component={Act03}
        durationInFrames={ACTS[2].durationInFrames}
        fps={FPS}
        width={1920}
        height={1080}
      />
      <Composition
        id="Act04"
        component={Act04}
        durationInFrames={ACTS[3].durationInFrames}
        fps={FPS}
        width={1920}
        height={1080}
      />
    </>
  );
};
