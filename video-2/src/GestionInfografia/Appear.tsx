import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";

type SpringConfigOverride = {
  damping?: number;
  mass?: number;
  stiffness?: number;
};

// Negative (frame - delay) values are clamped to 0 by Remotion's spring(),
// so elements simply stay at rest until their delay is reached.
export const enterSpring = (
  frame: number,
  fps: number,
  delay: number,
  config?: SpringConfigOverride,
) =>
  spring({
    frame: frame - delay,
    fps,
    config: { damping: 14, mass: 0.6, stiffness: 120, ...config },
  });

type AppearProps = {
  delay: number;
  from?: { y?: number; scale?: number };
  style?: React.CSSProperties;
  children: React.ReactNode;
};

// Every element on screen mounts through this: never an instant cut, always
// a spring-driven pop (fade + rise + slight overshoot on scale).
export const Appear: React.FC<AppearProps> = ({
  delay,
  from = { y: 40, scale: 0.85 },
  style,
  children,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const progress = enterSpring(frame, fps, delay);

  const opacity = interpolate(progress, [0, 0.6], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const translateY = interpolate(progress, [0, 1], [from.y ?? 40, 0]);
  const scale = interpolate(progress, [0, 1], [from.scale ?? 0.85, 1]);

  return (
    <div style={{ ...style, opacity, transform: `translateY(${translateY}px) scale(${scale})` }}>
      {children}
    </div>
  );
};
