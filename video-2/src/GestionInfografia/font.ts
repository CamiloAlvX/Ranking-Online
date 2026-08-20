import { continueRender, delayRender, staticFile } from "remotion";

// Raleway is served by Google Fonts as a single variable woff2 (one file
// covers the whole weight axis), so we self-host that one file instead of
// fetching from fonts.gstatic.com on every render.
export const fontFamily = "Raleway";

const handle = delayRender("Loading Raleway font");

const font = new FontFace(
  fontFamily,
  `url(${staticFile("fonts/Raleway-variable-latin.woff2")}) format("woff2")`,
  { weight: "100 900", style: "normal" },
);

font
  .load()
  .then((loaded) => {
    document.fonts.add(loaded);
    continueRender(handle);
  })
  .catch((err) => {
    console.error("Failed to load Raleway font", err);
    continueRender(handle);
  });
