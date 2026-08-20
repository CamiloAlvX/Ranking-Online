import type { FC } from "react";
import {
  CalendarAlertIcon,
  ClockDelayIcon,
  DocumentAlertIcon,
  EnvelopeAlertIcon,
  IconProps,
} from "./icons";
import { Quadrant } from "./layout";

export type CardData = {
  number: string;
  Icon: FC<IconProps>;
  title: string;
  body: string;
  quadrant: Quadrant;
};

export const CARDS: CardData[] = [
  {
    number: "01",
    Icon: CalendarAlertIcon,
    title: "PLAZOS FISCALES AJUSTADOS",
    body: "Las obligaciones fiscales llegan y no hay tiempo para revisarlas bien.",
    quadrant: "top-left",
  },
  {
    number: "02",
    Icon: DocumentAlertIcon,
    title: "ERRORES EN NÓMINAS Y CONTRATOS",
    body: "Los errores en nóminas o contratos generan problemas que nadie anticipó.",
    quadrant: "top-right",
  },
  {
    number: "03",
    Icon: EnvelopeAlertIcon,
    title: "REQUERIMIENTOS SIN CONTROL",
    body: "Hacienda o la Seguridad Social envían requerimientos y nadie sabe exactamente qué documentación hay.",
    quadrant: "bottom-left",
  },
  {
    number: "04",
    Icon: ClockDelayIcon,
    title: "RESPUESTA LENTA DE LA ASESORÍA",
    body: "La asesoría responde cuando puede, no cuando hace falta.",
    quadrant: "bottom-right",
  },
];

export const CONNECTOR_DELAYS: Record<Quadrant, number> = {
  "top-left": 20,
  "top-right": 26,
  "bottom-left": 32,
  "bottom-right": 38,
};

export const CARD_DELAYS: Record<Quadrant, number> = {
  "top-left": 26,
  "top-right": 32,
  "bottom-left": 38,
  "bottom-right": 44,
};
