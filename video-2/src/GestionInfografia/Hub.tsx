import React from "react";
import { useCurrentFrame } from "remotion";
import { HUB_CENTER, HUB_INNER_RADIUS, HUB_OUTER_RADIUS } from "./layout";
import { COLORS } from "./theme";
import { ChecklistIcon } from "./icons";
import { Appear } from "./Appear";

export const Hub: React.FC = () => {
  const frame = useCurrentFrame();
  const rotation = (frame * 0.5) % 360;
  const size = HUB_OUTER_RADIUS * 2;

  return (
    <div
      style={{
        position: "absolute",
        left: HUB_CENTER.x,
        top: HUB_CENTER.y,
        transform: "translate(-50%, -50%)",
      }}
    >
      <Appear delay={12} from={{ y: 0, scale: 0.3 }}>
        <div style={{ position: "relative", width: size, height: size }}>
          <svg
            width={size}
            height={size}
            style={{ position: "absolute", top: 0, left: 0, transform: `rotate(${rotation}deg)` }}
          >
            <circle
              cx={size / 2}
              cy={size / 2}
              r={HUB_OUTER_RADIUS - 3}
              fill="none"
              stroke={COLORS.accent}
              strokeWidth={3}
              strokeDasharray="10 8"
            />
          </svg>
          <div
            style={{
              position: "absolute",
              top: size / 2 - HUB_INNER_RADIUS,
              left: size / 2 - HUB_INNER_RADIUS,
              width: HUB_INNER_RADIUS * 2,
              height: HUB_INNER_RADIUS * 2,
              borderRadius: "50%",
              background: COLORS.navy,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              boxShadow: "0 8px 20px rgba(39,52,128,0.35)",
            }}
          >
            <ChecklistIcon size={HUB_INNER_RADIUS} color="#FFFFFF" />
          </div>
        </div>
      </Appear>
    </div>
  );
};
