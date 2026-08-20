import React from "react";
import { COLORS } from "./theme";
import { Appear } from "./Appear";
import { CrossMarkIcon, IconProps } from "./icons";
import { CARD_HEIGHT, CARD_WIDTH } from "./layout";

type Props = {
  center: { x: number; y: number };
  delay: number;
  number: string;
  Icon: React.FC<IconProps>;
  title: string;
  body: string;
};

export const Card: React.FC<Props> = ({ center, delay, number, Icon, title, body }) => {
  return (
    <div
      style={{
        position: "absolute",
        left: center.x - CARD_WIDTH / 2,
        top: center.y - CARD_HEIGHT / 2,
        width: CARD_WIDTH,
        height: CARD_HEIGHT,
      }}
    >
      <Appear delay={delay} from={{ y: 30, scale: 0.9 }}>
        <div
          style={{
            position: "relative",
            width: CARD_WIDTH,
            height: CARD_HEIGHT,
            background: COLORS.bg,
            border: `2px solid ${COLORS.gray}`,
            borderRadius: 28,
            boxShadow: "0 14px 30px rgba(33,33,33,0.08)",
            padding: "30px 26px 26px",
            boxSizing: "border-box",
          }}
        >
          <div
            style={{
              position: "absolute",
              top: -20,
              left: -20,
              width: 52,
              height: 52,
              borderRadius: "50%",
              background: COLORS.accent,
              color: "#FFFFFF",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontWeight: 800,
              fontSize: 20,
              boxShadow: "0 6px 14px rgba(24,99,220,0.4)",
            }}
          >
            {number}
          </div>

          <div style={{ display: "flex", justifyContent: "flex-end" }}>
            <Icon size={44} color={COLORS.navy} />
          </div>

          <div style={{ display: "flex", alignItems: "center", gap: 8, marginTop: 14 }}>
            <CrossMarkIcon size={20} color={COLORS.accent} />
            <span
              style={{
                fontWeight: 800,
                fontSize: 21,
                color: COLORS.navy,
                letterSpacing: 0.2,
                lineHeight: 1.15,
              }}
            >
              {title}
            </span>
          </div>

          <p
            style={{
              marginTop: 14,
              fontSize: 17.5,
              lineHeight: 1.4,
              color: COLORS.text,
              fontWeight: 400,
            }}
          >
            {body}
          </p>
        </div>
      </Appear>
    </div>
  );
};
