import React from "react";
import { COLORS } from "./theme";
import { Appear } from "./Appear";
import { CANVAS_WIDTH, HEADER_HEIGHT } from "./layout";

const TickCluster: React.FC<{ color: string; mirrored?: boolean }> = ({ color, mirrored }) => (
  <svg width={44} height={90} viewBox="0 0 44 90" style={{ transform: mirrored ? "scaleX(-1)" : undefined }}>
    <line x1="36" y1="8" x2="18" y2="26" stroke={color} strokeWidth="6" strokeLinecap="round" />
    <line x1="40" y1="45" x2="12" y2="45" stroke={color} strokeWidth="6" strokeLinecap="round" />
    <line x1="36" y1="82" x2="18" y2="64" stroke={color} strokeWidth="6" strokeLinecap="round" />
  </svg>
);

export const Header: React.FC = () => (
  <div
    style={{
      position: "absolute",
      top: 0,
      left: 0,
      width: CANVAS_WIDTH,
      height: HEADER_HEIGHT,
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      justifyContent: "center",
      gap: 6,
    }}
  >
    <Appear delay={0} from={{ y: 24, scale: 0.95 }}>
      <div
        style={{
          fontWeight: 800,
          fontSize: 40,
          letterSpacing: 1,
          color: COLORS.navy,
          textTransform: "uppercase",
        }}
      >
        Cuando la gestión
      </div>
    </Appear>

    <Appear delay={6} from={{ y: 30, scale: 0.9 }}>
      <div style={{ display: "flex", alignItems: "center", gap: 4 }}>
        <TickCluster color={COLORS.navy} />
        <div
          style={{
            fontWeight: 900,
            fontSize: 92,
            lineHeight: 1,
            color: COLORS.accent,
            textTransform: "uppercase",
            letterSpacing: -1,
          }}
        >
          se acumula
        </div>
        <TickCluster color={COLORS.navy} mirrored />
      </div>
    </Appear>

    <Appear delay={14} from={{ y: 20, scale: 0.95 }}>
      <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 8, marginTop: 6 }}>
        <div
          style={{
            fontWeight: 700,
            fontSize: 26,
            letterSpacing: 2,
            color: COLORS.navy,
            textTransform: "uppercase",
          }}
        >
          el negocio lo nota
        </div>
        <div style={{ width: 120, height: 5, background: COLORS.accent, borderRadius: 3 }} />
      </div>
    </Appear>
  </div>
);
