import React from "react";

interface BookVisual {
  code: string;
  titleLines: string[];
  edition: string;
  callNumber: string;
  cloth: string;
  spine: string;
  accent: string;
  ink: string;
  plateBg: string;
  plateInk: string;
  motif: "rings" | "grid" | "nodes" | "brackets" | "legacy";
}

const BOOK_VISUALS: Record<string, BookVisual> = {
  OS3: {
    code: "OS3",
    titleLines: ["Operating", "Systems"],
    edition: "THIRD EDITION",
    callNumber: "QA76.76 · OS3",
    cloth: "#153C34",
    spine: "#0E2B25",
    accent: "#C29B55",
    ink: "#F7F3E9",
    plateBg: "#F7F3E9",
    plateInk: "#153C34",
    motif: "rings",
  },
  OS2: {
    code: "OS2",
    titleLines: ["Operating", "Systems"],
    edition: "2ND ED · LEGACY",
    callNumber: "QA76.76 · OS2",
    cloth: "#5D544C",
    spine: "#433C36",
    accent: "#D9A99A",
    ink: "#F7F3E9",
    plateBg: "#EFE8DC",
    plateInk: "#5D544C",
    motif: "legacy",
  },
  DB2: {
    code: "DB2",
    titleLines: ["Database", "Systems"],
    edition: "SECOND EDITION",
    callNumber: "QA76.9 · DB2",
    cloth: "#9E7834",
    spine: "#7A5B23",
    accent: "#153C34",
    ink: "#FFFDF8",
    plateBg: "#F7F3E9",
    plateInk: "#202822",
    motif: "grid",
  },
  NET4: {
    code: "NET4",
    titleLines: ["Computer", "Networks"],
    edition: "FOURTH EDITION",
    callNumber: "TK5105 · NET4",
    cloth: "#AF422B",
    spine: "#87301E",
    accent: "#F2D398",
    ink: "#FFFDF8",
    plateBg: "#F7F3E9",
    plateInk: "#87301E",
    motif: "nodes",
  },
  CPP5: {
    code: "CPP5",
    titleLines: ["C++", "Foundations"],
    edition: "FIFTH EDITION",
    callNumber: "QA76.73 · CPP5",
    cloth: "#253A35",
    spine: "#182724",
    accent: "#C29B55",
    ink: "#F7F3E9",
    plateBg: "#EFE8D8",
    plateInk: "#202822",
    motif: "brackets",
  },
};

function getVisual(code: string): BookVisual {
  const upper = String(code || "").toUpperCase();
  if (BOOK_VISUALS[upper]) return BOOK_VISUALS[upper];
  return {
    code: upper || "BOOK",
    titleLines: [upper || "Textbook"],
    edition: "EDITION",
    callNumber: `CAT · ${upper || "TEXT"}`,
    cloth: "#153C34",
    spine: "#0E2B25",
    accent: "#C29B55",
    ink: "#F7F3E9",
    plateBg: "#F7F3E9",
    plateInk: "#153C34",
    motif: "rings",
  };
}

export function BookCover({
  code,
  size = "hero",
}: {
  code: string;
  size?: "hero" | "step";
}) {
  const v = getVisual(code);
  const width = size === "hero" ? 156 : 74;
  const height = size === "hero" ? 206 : 96;

  return (
    <svg
      className={`book-cover book-cover--${size}`}
      width={width}
      height={height}
      viewBox="0 0 160 212"
      aria-hidden="true"
      focusable="false"
    >
      {/* Page block shadow on right & bottom edge */}
      <rect x="14" y="6" width="142" height="202" rx="3" fill="#E3DAC6" stroke="#B7AC96" strokeWidth="1" />
      <line x1="150" y1="10" x2="150" y2="204" stroke="#CFC4AC" strokeWidth="1" />
      <line x1="153" y1="10" x2="153" y2="204" stroke="#DDD4C0" strokeWidth="1" />

      {/* Main buckram cover */}
      <rect x="6" y="4" width="142" height="202" rx="3" fill={v.cloth} />
      {/* Spine band & hinge crease */}
      <rect x="6" y="4" width="18" height="202" rx="2" fill={v.spine} />
      <line x1="25" y1="5" x2="25" y2="205" stroke="rgba(255,255,255,0.16)" strokeWidth="1.2" />

      {/* Gilt inner border */}
      <rect
        x="32"
        y="14"
        width="106"
        height="182"
        fill="none"
        stroke={v.accent}
        strokeWidth="1.1"
        strokeDasharray={v.motif === "legacy" ? "4 3" : undefined}
        opacity="0.88"
      />

      {/* Geometric editorial motif */}
      {v.motif === "rings" && (
        <g stroke={v.accent} fill="none" opacity="0.6" strokeWidth="1.1">
          <circle cx="85" cy="130" r="24" />
          <circle cx="85" cy="130" r="15" />
          <circle cx="85" cy="130" r="6" />
          <line x1="56" y1="130" x2="114" y2="130" />
        </g>
      )}
      {v.motif === "grid" && (
        <g stroke={v.accent} fill="none" opacity="0.55" strokeWidth="1.2">
          <rect x="59" y="110" width="52" height="40" />
          <line x1="59" y1="123" x2="111" y2="123" />
          <line x1="59" y1="136" x2="111" y2="136" />
          <line x1="85" y1="110" x2="85" y2="150" />
        </g>
      )}
      {v.motif === "nodes" && (
        <g stroke={v.accent} fill="none" opacity="0.72" strokeWidth="1.2">
          <line x1="62" y1="142" x2="85" y2="114" />
          <line x1="85" y1="114" x2="108" y2="142" />
          <line x1="62" y1="142" x2="108" y2="142" />
          <circle cx="85" cy="114" r="4.5" fill={v.accent} />
          <circle cx="62" cy="142" r="4.5" fill={v.accent} />
          <circle cx="108" cy="142" r="4.5" fill={v.accent} />
        </g>
      )}
      {v.motif === "brackets" && (
        <g stroke={v.accent} fill="none" opacity="0.7" strokeWidth="1.5">
          <polyline points="72,114 58,130 72,146" />
          <polyline points="98,114 112,130 98,146" />
          <line x1="89" y1="112" x2="81" y2="148" />
        </g>
      )}
      {v.motif === "legacy" && (
        <g stroke={v.accent} fill="none" opacity="0.75" strokeWidth="1.4">
          <line x1="62" y1="114" x2="108" y2="146" />
          <line x1="108" y1="114" x2="62" y2="146" />
        </g>
      )}

      {/* Call-number library plate */}
      <rect x="40" y="23" width="90" height="20" fill={v.plateBg} />
      <text
        x="85"
        y="36.5"
        textAnchor="middle"
        fill={v.plateInk}
        fontFamily="ui-monospace, Consolas, monospace"
        fontSize="9.5"
        fontWeight="700"
        letterSpacing="0.6"
      >
        {v.callNumber}
      </text>

      {/* Editorial serif title */}
      {v.titleLines.map((line, i) => (
        <text
          key={line}
          x="85"
          y={68 + i * 20}
          textAnchor="middle"
          fill={v.ink}
          fontFamily="Georgia, 'Palatino Linotype', serif"
          fontSize="16.5"
          fontWeight="700"
        >
          {line}
        </text>
      ))}

      {/* Edition stamp at foot */}
      <line x1="48" y1="166" x2="122" y2="166" stroke={v.accent} strokeWidth="0.9" opacity="0.7" />
      <text
        x="85"
        y="182"
        textAnchor="middle"
        fill={v.accent}
        fontFamily="ui-monospace, Consolas, monospace"
        fontSize="8.5"
        fontWeight="700"
        letterSpacing="1"
      >
        {v.edition}
      </text>
    </svg>
  );
}
