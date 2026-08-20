import React from "react";
import { AbsoluteFill } from "remotion";
import { fontFamily } from "./font";
import { COLORS } from "./theme";
import { FOOTER_HEIGHT, CARD_CENTERS } from "./layout";
import { CARDS, CARD_DELAYS, CONNECTOR_DELAYS } from "./data";
import { Header } from "./Header";
import { Hub } from "./Hub";
import { Connectors } from "./Connectors";
import { Card } from "./Card";
import { Footer } from "./Footer";

export const GestionInfografia: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: COLORS.bg, fontFamily }}>
      <Header />

      <Connectors
        items={CARDS.map((c) => ({ quadrant: c.quadrant, delay: CONNECTOR_DELAYS[c.quadrant] }))}
      />

      <Hub />

      {CARDS.map((c) => (
        <Card
          key={c.number}
          center={CARD_CENTERS[c.quadrant]}
          delay={CARD_DELAYS[c.quadrant]}
          number={c.number}
          Icon={c.Icon}
          title={c.title}
          body={c.body}
        />
      ))}

      <Footer delay={50} height={FOOTER_HEIGHT} />
    </AbsoluteFill>
  );
};
