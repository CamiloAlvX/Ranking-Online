import React from "react";
import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import {
  CANVAS_HEIGHT,
  CANVAS_WIDTH,
  HUB_CENTER,
  HUB_OUTER_RADIUS,
  Quadrant,
  getFacingCorner,
} from "./layout";
import { COLORS } from "./theme";
import { enterSpring } from "./Appear";

const normalize = (dx: number, dy: number) => {
  const len = Math.sqrt(dx * dx + dy * dy) || 1;
  return { x: dx / len, y: dy / len };
};

type Item = { quadrant: Quadrant; delay: number };

// Each connector is drawn twice: a faint static line that "grows" from the
// hub to the card on a spring, and a dashed accent line on top whose
// strokeDashoffset keeps advancing every frame — a marching-ants loop that
// never stops, independent from the entrance animation.
export const Connectors: React.FC<{ items: Item[] }> = ({ items }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const dashOffset = -(frame * 1.4);

  return (
    <svg
      width={CANVAS_WIDTH}
      height={CANVAS_HEIGHT}
      style={{ position: "absolute", top: 0, left: 0, pointerEvents: "none" }}
    >
      {items.map(({ quadrant, delay }) => {
        const to = getFacingCorner(quadrant);
        const dir = normalize(to.x - HUB_CENTER.x, to.y - HUB_CENTER.y);
        const start = {
          x: HUB_CENTER.x + dir.x * HUB_OUTER_RADIUS,
          y: HUB_CENTER.y + dir.y * HUB_OUTER_RADIUS,
        };
        const length = Math.sqrt((to.x - start.x) ** 2 + (to.y - start.y) ** 2);
        const progress = enterSpring(frame, fps, delay, { damping: 16, stiffness: 140 });
        const reveal = interpolate(progress, [0, 1], [0, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        });

        return (
          <g key={quadrant}>
            <line
              x1={start.x}
              y1={start.y}
              x2={to.x}
              y2={to.y}
              stroke={COLORS.gray}
              strokeWidth={3}
              strokeDasharray={`${length}`}
              strokeDashoffset={length * (1 - reveal)}
            />
            {reveal > 0.05 && (
              <line
                x1={start.x}
                y1={start.y}
                x2={to.x}
                y2={to.y}
                stroke={COLORS.accent}
                strokeWidth={3}
                strokeLinecap="round"
                strokeDasharray="10 8"
                strokeDashoffset={dashOffset}
                opacity={reveal}
              />
            )}
          </g>
        );
      })}
    </svg>
  );
};
