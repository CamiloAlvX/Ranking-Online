import React from "react";

export type IconProps = {
  size?: number;
  color?: string;
};

export const CalendarAlertIcon: React.FC<IconProps> = ({ size = 48, color = "#273480" }) => (
  <svg width={size} height={size} viewBox="0 0 48 48" fill="none">
    <rect x="6" y="10" width="36" height="32" rx="5" stroke={color} strokeWidth="3" />
    <line x1="6" y1="19" x2="42" y2="19" stroke={color} strokeWidth="3" />
    <line x1="14" y1="5" x2="14" y2="14" stroke={color} strokeWidth="3" strokeLinecap="round" />
    <line x1="34" y1="5" x2="34" y2="14" stroke={color} strokeWidth="3" strokeLinecap="round" />
    <line x1="24" y1="25" x2="24" y2="33" stroke={color} strokeWidth="3" strokeLinecap="round" />
    <circle cx="24" cy="38" r="1.8" fill={color} />
  </svg>
);

export const DocumentAlertIcon: React.FC<IconProps> = ({ size = 48, color = "#273480" }) => (
  <svg width={size} height={size} viewBox="0 0 48 48" fill="none">
    <path d="M12 5H29L37 13V43H12V5Z" stroke={color} strokeWidth="3" strokeLinejoin="round" />
    <path d="M29 5V13H37" stroke={color} strokeWidth="3" strokeLinejoin="round" />
    <line x1="24" y1="21" x2="24" y2="31" stroke={color} strokeWidth="3" strokeLinecap="round" />
    <circle cx="24" cy="36" r="1.8" fill={color} />
  </svg>
);

export const EnvelopeAlertIcon: React.FC<IconProps> = ({ size = 48, color = "#273480" }) => (
  <svg width={size} height={size} viewBox="0 0 48 48" fill="none">
    <rect x="4" y="12" width="36" height="26" rx="4" stroke={color} strokeWidth="3" />
    <path d="M5 14L22 26L39 14" stroke={color} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
    <circle cx="37" cy="10" r="8" fill="#FFFFFF" stroke={color} strokeWidth="3" />
    <line x1="37" y1="6.4" x2="37" y2="10.8" stroke={color} strokeWidth="2.2" strokeLinecap="round" />
    <circle cx="37" cy="13.6" r="1" fill={color} />
  </svg>
);

export const ClockDelayIcon: React.FC<IconProps> = ({ size = 48, color = "#273480" }) => (
  <svg width={size} height={size} viewBox="0 0 48 48" fill="none">
    <circle cx="21" cy="25" r="17" stroke={color} strokeWidth="3" />
    <line x1="21" y1="25" x2="21" y2="14" stroke={color} strokeWidth="3" strokeLinecap="round" />
    <line x1="21" y1="25" x2="29" y2="29" stroke={color} strokeWidth="3" strokeLinecap="round" />
    <line x1="37" y1="7" x2="43" y2="13" stroke={color} strokeWidth="3" strokeLinecap="round" />
    <line x1="43" y1="7" x2="37" y2="13" stroke={color} strokeWidth="3" strokeLinecap="round" />
  </svg>
);

export const ChecklistIcon: React.FC<IconProps> = ({ size = 40, color = "#FFFFFF" }) => (
  <svg width={size} height={size} viewBox="0 0 40 40" fill="none">
    <rect x="7" y="4" width="26" height="32" rx="4" stroke={color} strokeWidth="3" />
    <path d="M13 14L16.5 17.5L23 10.5" stroke={color} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
    <line x1="13" y1="24" x2="27" y2="24" stroke={color} strokeWidth="3" strokeLinecap="round" />
    <line x1="13" y1="30" x2="23" y2="30" stroke={color} strokeWidth="3" strokeLinecap="round" />
  </svg>
);

export const ShieldCheckIcon: React.FC<IconProps> = ({ size = 26, color = "#273480" }) => (
  <svg width={size} height={size} viewBox="0 0 26 26" fill="none">
    <path
      d="M13 2L23 6V12C23 18 18.5 22.5 13 24C7.5 22.5 3 18 3 12V6L13 2Z"
      stroke={color}
      strokeWidth="2.4"
      strokeLinejoin="round"
    />
    <path d="M8 13L11.5 16.5L18 9" stroke={color} strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export const CrossMarkIcon: React.FC<IconProps> = ({ size = 22, color = "#1863DC" }) => (
  <svg width={size} height={size} viewBox="0 0 22 22" fill="none">
    <circle cx="11" cy="11" r="10" stroke={color} strokeWidth="2" />
    <line x1="7" y1="7" x2="15" y2="15" stroke={color} strokeWidth="2.4" strokeLinecap="round" />
    <line x1="15" y1="7" x2="7" y2="15" stroke={color} strokeWidth="2.4" strokeLinecap="round" />
  </svg>
);
