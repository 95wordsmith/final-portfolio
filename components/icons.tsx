import type { SVGProps } from "react";

/*
 * One small icon set, drawn on a 16px grid with a 1.5px stroke so every icon
 * has the same weight as the hairlines and the text beside it.
 * Icons are decorative: they always sit next to a text label.
 */
function Svg(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      className="icon"
      width="16"
      height="16"
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      {...props}
    />
  );
}

export const ArrowRight = () => (
  <Svg>
    <path d="M2.5 8h11M9.5 4l4 4-4 4" />
  </Svg>
);

export const ArrowUpRight = () => (
  <Svg>
    <path d="M4.5 11.5l7-7M5.5 4.5h6v6" />
  </Svg>
);

export const ArrowDown = () => (
  <Svg>
    <path d="M8 2.5v11M4 9.5l4 4 4-4" />
  </Svg>
);

export const Download = () => (
  <Svg>
    <path d="M8 2v8M4.5 7L8 10.5 11.5 7M2.5 13.5h11" />
  </Svg>
);

export const Printer = () => (
  <Svg>
    <path d="M4.5 6V2.5h7V6M4.5 11.5h-2V6h11v5.5h-2M4.5 9.5h7v4h-7z" />
  </Svg>
);

export const Mail = () => (
  <Svg>
    <path d="M2 3.5h12v9H2zM2.5 4l5.5 4.5L13.5 4" />
  </Svg>
);

export const Github = () => (
  <Svg>
    <path d="M6 13.5c-3 .9-3-1.5-4.2-1.8M10.2 14.5v-2.3c0-.7 0-1-.4-1.4 1.6-.2 3.3-.8 3.3-3.6 0-.8-.3-1.5-.8-2 .1-.3.4-1.100-.1-2.100 0 0-.7-.2-2.100.8a7.300 7.300 0 00-4 0C4.700 2.900 4 3.100 4 3.100c-.5 1-.2 1.800-.1 2.100-.5.5-.8 1.200-.8 2 0 2.800 1.700 3.400 3.300 3.600-.3.300-.4.700-.4 1.400v2.300" />
  </Svg>
);

export const Linkedin = () => (
  <Svg>
    <path d="M2.500 2.500h11v11h-11zM5 7.200v3.800M5 5v.1M7.500 11V7.200M7.500 9c0-1.100.7-1.800 1.700-1.800S11 7.900 11 9v2" />
  </Svg>
);

export const Sun = () => (
  <Svg>
    <circle cx="8" cy="8" r="2.750" />
    <path d="M8 1.500v1.500M8 13v1.500M1.500 8H3M13 8h1.500M3.400 3.400l1.100 1.100M11.500 11.500l1.100 1.100M3.400 12.600l1.100-1.100M11.500 4.500l1.100-1.100" />
  </Svg>
);

export const Moon = () => (
  <Svg>
    <path d="M13.500 9.500A5.500 5.500 0 016.500 2.500a5.500 5.500 0 107 7z" />
  </Svg>
);

/* Lifecycle stages */
export const StageData = () => (
  <Svg>
    <ellipse cx="8" cy="4" rx="5" ry="2" />
    <path d="M3 4v4c0 1.100 2.200 2 5 2s5-.9 5-2V4M3 8v4c0 1.100 2.200 2 5 2s5-.9 5-2V8" />
  </Svg>
);

export const StageTraining = () => (
  <Svg>
    <circle cx="3.500" cy="12.500" r="1.500" />
    <circle cx="8" cy="8" r="1.500" />
    <circle cx="12.500" cy="3.500" r="1.500" />
    <path d="M4.600 11.400l2.300-2.300M9.100 6.900l2.300-2.300" />
  </Svg>
);

export const StageEval = () => (
  <Svg>
    <path d="M2.500 2.500h11v11h-11zM5 8.200l2 2 4-4.400" />
  </Svg>
);

export const StageRl = () => (
  <Svg>
    <path d="M8 1.800l5.500 3.100v6.200L8 14.200l-5.500-3.100V4.900zM2.700 5L8 8l5.300-3M8 8v6" />
  </Svg>
);

export const StageDeploy = () => (
  <Svg>
    <path d="M2 3.500h12v7H2zM5.500 13.500h5M8 10.500v3" />
  </Svg>
);

/* The three roles */
export const RoleSoftware = () => (
  <Svg>
    <path d="M5.5 4.5L2 8l3.5 3.5M10.5 4.5L14 8l-3.5 3.5M9 3l-2 10" />
  </Svg>
);

export const RoleAi = () => (
  <Svg>
    <circle cx="8" cy="8" r="2" />
    <circle cx="3" cy="3.5" r="1.25" />
    <circle cx="13" cy="3.5" r="1.25" />
    <circle cx="3" cy="12.5" r="1.25" />
    <circle cx="13" cy="12.5" r="1.25" />
    <path d="M4 4.4l2.500 2.200M12 4.400L9.500 6.600M4 11.600l2.500-2.200M12 11.600L9.500 9.400" />
  </Svg>
);

export const RoleProject = () => (
  <Svg>
    <path d="M2.500 2.500h11v11h-11zM6 2.500v11M10 2.500v11M2.500 6.500H6M6 9.500h4M10 5.500h3.500" />
  </Svg>
);
