export const CANVAS_WIDTH = 960;
export const CANVAS_HEIGHT = 1280;
export const FPS = 30;

export const HEADER_HEIGHT = 320;
export const FOOTER_HEIGHT = 150;
export const GRID_TOP = HEADER_HEIGHT;
export const GRID_BOTTOM = CANVAS_HEIGHT - FOOTER_HEIGHT;

export const MARGIN = 40;
export const CARD_WIDTH = 380;
export const CARD_HEIGHT = 280;

export type Quadrant = "top-left" | "top-right" | "bottom-left" | "bottom-right";

export const CARD_CENTERS: Record<Quadrant, { x: number; y: number }> = {
  "top-left": { x: MARGIN + CARD_WIDTH / 2, y: GRID_TOP + CARD_HEIGHT / 2 },
  "top-right": {
    x: CANVAS_WIDTH - MARGIN - CARD_WIDTH / 2,
    y: GRID_TOP + CARD_HEIGHT / 2,
  },
  "bottom-left": { x: MARGIN + CARD_WIDTH / 2, y: GRID_BOTTOM - CARD_HEIGHT / 2 },
  "bottom-right": {
    x: CANVAS_WIDTH - MARGIN - CARD_WIDTH / 2,
    y: GRID_BOTTOM - CARD_HEIGHT / 2,
  },
};

export const HUB_CENTER = { x: CANVAS_WIDTH / 2, y: (GRID_TOP + GRID_BOTTOM) / 2 };
export const HUB_OUTER_RADIUS = 70;
export const HUB_INNER_RADIUS = 52;

// Corner of each card that faces the hub, used as the connector line endpoint.
export const getFacingCorner = (quadrant: Quadrant) => {
  const center = CARD_CENTERS[quadrant];
  const signX = quadrant.endsWith("left") ? 1 : -1;
  const signY = quadrant.startsWith("top") ? 1 : -1;
  return {
    x: center.x + signX * (CARD_WIDTH / 2),
    y: center.y + signY * (CARD_HEIGHT / 2),
  };
};
