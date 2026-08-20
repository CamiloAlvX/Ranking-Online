import React from "react";
import { COLORS } from "./theme";
import { Appear } from "./Appear";
import { ShieldCheckIcon } from "./icons";
import { CANVAS_WIDTH } from "./layout";

export const Footer: React.FC<{ delay: number; height: number }> = ({ delay, height }) => (
  <div style={{ position: "absolute", bottom: 0, left: 0, width: CANVAS_WIDTH, height, overflow: "hidden" }}>
    <Appear delay={delay} from={{ y: 60, scale: 1 }}>
      <div
        style={{
          width: CANVAS_WIDTH,
          height,
          background: COLORS.navy,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          gap: 16,
          padding: "0 44px",
          boxSizing: "border-box",
        }}
      >
        <div
          style={{
            width: 44,
            height: 44,
            minWidth: 44,
            borderRadius: "50%",
            background: "#FFFFFF",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <ShieldCheckIcon size={24} color={COLORS.navy} />
        </div>
        <div style={{ color: "#FFFFFF", textAlign: "left" }}>
          <div style={{ fontWeight: 800, fontSize: 21, lineHeight: 1.3 }}>
            EN LA GESTIÓN, LOS PROBLEMAS NO AVISAN.
          </div>
          <div style={{ fontWeight: 700, fontSize: 19, lineHeight: 1.3, color: COLORS.accent }}>
            PERO SÍ SE PUEDEN PREVENIR.
          </div>
        </div>
      </div>
    </Appear>
  </div>
);
