import { useId } from "react";

type Team = "a" | "b" | "neutral" | "zombie";

type Mark =
  | { t: "dot"; x: number; y: number; team: Team }
  | { t: "base"; x: number; y: number; team: Team }
  | { t: "flag"; x: number; y: number; team: Team }
  | { t: "ring"; x: number; y: number; team: Team }
  | { t: "cover"; x: number; y: number; w: number; h: number }
  | { t: "zone"; x: number; y: number; w: number; h: number; team: Team }
  | { t: "route"; d: string; team: Team; dashed?: boolean }
  | { t: "label"; x: number; y: number; text: string };

const color: Record<Team, string> = {
  a: "var(--color-bone)",
  b: "var(--color-blaze)",
  neutral: "var(--color-bone-dim)",
  zombie: "var(--color-paint-lime)",
};

/** Teren 200 × 120: tvoja ekipa (kost) lijevo, protivnik (narandžasta) desno. */
const plans: Record<string, Mark[]> = {
  Deathmatch: [
    { t: "cover", x: 92, y: 18, w: 16, h: 12 },
    { t: "cover", x: 92, y: 90, w: 16, h: 12 },
    { t: "base", x: 8, y: 53, team: "a" },
    { t: "base", x: 178, y: 53, team: "b" },
    { t: "dot", x: 34, y: 40, team: "a" },
    { t: "dot", x: 30, y: 60, team: "a" },
    { t: "dot", x: 34, y: 80, team: "a" },
    { t: "dot", x: 166, y: 40, team: "b" },
    { t: "dot", x: 170, y: 60, team: "b" },
    { t: "dot", x: 166, y: 80, team: "b" },
    { t: "route", d: "M42 40 C70 40 80 54 94 57", team: "a" },
    { t: "route", d: "M42 80 C68 80 80 67 94 63", team: "a" },
    { t: "route", d: "M158 40 C130 40 120 54 106 57", team: "b" },
    { t: "route", d: "M158 80 C132 80 120 67 106 63", team: "b" },
  ],
  "Centralna zastava": [
    { t: "base", x: 8, y: 53, team: "a" },
    { t: "base", x: 178, y: 53, team: "b" },
    { t: "flag", x: 100, y: 66, team: "neutral" },
    { t: "dot", x: 32, y: 48, team: "a" },
    { t: "dot", x: 32, y: 72, team: "a" },
    { t: "dot", x: 168, y: 48, team: "b" },
    { t: "dot", x: 168, y: 72, team: "b" },
    { t: "route", d: "M40 60 L90 60", team: "a" },
    { t: "route", d: "M106 52 C132 26 160 30 182 50", team: "a", dashed: true },
    { t: "route", d: "M160 72 L112 66", team: "b" },
  ],
  "Osvoji zastave": [
    { t: "base", x: 8, y: 53, team: "a" },
    { t: "base", x: 178, y: 53, team: "b" },
    { t: "flag", x: 15, y: 62, team: "a" },
    { t: "flag", x: 185, y: 62, team: "b" },
    { t: "dot", x: 42, y: 38, team: "a" },
    { t: "dot", x: 42, y: 82, team: "a" },
    { t: "dot", x: 158, y: 38, team: "b" },
    { t: "dot", x: 158, y: 82, team: "b" },
    { t: "route", d: "M50 36 C90 12 140 16 176 46", team: "a" },
    { t: "route", d: "M150 84 C110 108 60 104 24 74", team: "b" },
  ],
  Izdajnik: [
    { t: "ring", x: 22, y: 60, team: "a" },
    { t: "dot", x: 22, y: 60, team: "a" },
    { t: "ring", x: 178, y: 60, team: "b" },
    { t: "dot", x: 178, y: 60, team: "b" },
    { t: "dot", x: 50, y: 34, team: "a" },
    { t: "dot", x: 54, y: 60, team: "a" },
    { t: "dot", x: 50, y: 86, team: "b" },
    { t: "label", x: 50, y: 100, text: "?" },
    { t: "dot", x: 150, y: 34, team: "b" },
    { t: "dot", x: 150, y: 86, team: "b" },
    { t: "route", d: "M62 60 L166 60", team: "a" },
    { t: "route", d: "M44 82 C34 76 30 70 28 66", team: "b", dashed: true },
  ],
  "Napad i odbrana": [
    { t: "zone", x: 118, y: 16, w: 74, h: 88, team: "b" },
    { t: "dot", x: 142, y: 38, team: "b" },
    { t: "dot", x: 166, y: 60, team: "b" },
    { t: "dot", x: 142, y: 82, team: "b" },
    { t: "dot", x: 26, y: 30, team: "a" },
    { t: "dot", x: 20, y: 60, team: "a" },
    { t: "dot", x: 26, y: 90, team: "a" },
    { t: "route", d: "M34 30 C70 30 92 34 114 42", team: "a" },
    { t: "route", d: "M28 60 L112 60", team: "a" },
    { t: "route", d: "M34 90 C70 90 92 86 114 78", team: "a" },
  ],
  "Sam protiv svih": [
    { t: "cover", x: 88, y: 46, w: 14, h: 28 },
    { t: "ring", x: 112, y: 60, team: "a" },
    { t: "dot", x: 112, y: 60, team: "a" },
    { t: "dot", x: 28, y: 24, team: "b" },
    { t: "dot", x: 28, y: 96, team: "b" },
    { t: "dot", x: 176, y: 22, team: "b" },
    { t: "dot", x: 178, y: 96, team: "b" },
    { t: "route", d: "M36 28 L78 48", team: "b" },
    { t: "route", d: "M36 92 L78 72", team: "b" },
    { t: "route", d: "M168 26 L124 52", team: "b" },
    { t: "route", d: "M170 92 L124 68", team: "b" },
  ],
  Predsjednik: [
    { t: "label", x: 14, y: 64, text: "A" },
    { t: "label", x: 184, y: 64, text: "B" },
    { t: "route", d: "M26 60 C70 26 130 94 174 60", team: "neutral", dashed: true },
    { t: "ring", x: 70, y: 46, team: "neutral" },
    { t: "dot", x: 70, y: 46, team: "neutral" },
    { t: "dot", x: 58, y: 36, team: "a" },
    { t: "dot", x: 84, y: 54, team: "a" },
    { t: "dot", x: 118, y: 14, team: "b" },
    { t: "dot", x: 132, y: 104, team: "b" },
    { t: "route", d: "M116 22 L98 48", team: "b" },
    { t: "route", d: "M130 96 L116 74", team: "b" },
  ],
  Zombi: [
    { t: "ring", x: 100, y: 60, team: "zombie" },
    { t: "dot", x: 100, y: 60, team: "zombie" },
    { t: "dot", x: 40, y: 28, team: "neutral" },
    { t: "dot", x: 160, y: 28, team: "neutral" },
    { t: "dot", x: 40, y: 92, team: "neutral" },
    { t: "dot", x: 160, y: 92, team: "neutral" },
    { t: "route", d: "M93 55 L48 32", team: "zombie" },
    { t: "route", d: "M107 55 L152 32", team: "zombie" },
    { t: "route", d: "M93 65 L48 88", team: "zombie" },
    { t: "route", d: "M107 65 L152 88", team: "zombie" },
  ],
};

const teamNames: Record<Team, string> = {
  a: "Tvoja ekipa",
  b: "Protivnik",
  neutral: "Neutralno",
  zombie: "Zombiji",
};

/* Siva oznaka znači nešto drugo u svakom scenariju. */
const neutralNames: Record<string, string> = {
  "Centralna zastava": "Zastava",
  Predsjednik: "Predsjednik",
  Zombi: "Preživjeli",
};

/** Ko se pojavljuje na skici, za legendu ispod table. */
export function legendFor(mode: string): { name: string; color: string }[] {
  const present = new Set((plans[mode] ?? []).flatMap((m) => ("team" in m ? [m.team] : [])));
  return (["a", "b", "zombie", "neutral"] as Team[])
    .filter((team) => present.has(team))
    .map((team) => ({
      name: team === "neutral" ? (neutralNames[mode] ?? teamNames.neutral) : teamNames[team],
      color: color[team],
    }));
}

/**
 * Skica scenarija na terenu: baze, zastave, igrači i pravci kretanja.
 * Pravci (`data-route`) i oznake (`data-mark`) se animiraju iz GameModes.
 */
export function FieldDiagram({ mode }: { mode: string }) {
  const id = useId();
  const marks = plans[mode] ?? [];
  const teams = [...new Set(marks.filter((m) => m.t === "route").map((m) => (m as { team: Team }).team))];

  return (
    <svg viewBox="0 0 200 120" className="block w-full" role="img" aria-label={`Skica scenarija ${mode}`}>
      <defs>
        {teams.map((team) => (
          <marker
            key={team}
            id={`${id}-${team}`}
            viewBox="0 0 10 10"
            refX="8"
            refY="5"
            markerWidth="5"
            markerHeight="5"
            orient="auto-start-reverse"
          >
            <path d="M0 0L10 5L0 10z" fill={color[team]} />
          </marker>
        ))}
        <pattern id={`${id}-hatch`} width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <path d="M0 0V6" stroke="var(--color-blaze)" strokeWidth="1" opacity="0.35" />
        </pattern>
      </defs>

      {/* Teren */}
      <rect x="1" y="1" width="198" height="118" fill="none" stroke="var(--color-bone)" strokeOpacity="0.18" />
      <path d="M100 1V119" stroke="var(--color-bone)" strokeOpacity="0.15" strokeDasharray="3 4" />

      {marks.map((m, i) => {
        switch (m.t) {
          case "cover":
            return <rect key={i} data-mark x={m.x} y={m.y} width={m.w} height={m.h} fill="var(--color-bone)" fillOpacity="0.16" />;
          case "zone":
            return (
              <rect
                key={i}
                data-mark
                x={m.x}
                y={m.y}
                width={m.w}
                height={m.h}
                fill={`url(#${id}-hatch)`}
                stroke={color[m.team]}
                strokeOpacity="0.6"
                strokeDasharray="4 3"
              />
            );
          case "base":
            return <rect key={i} data-mark x={m.x} y={m.y} width="14" height="14" fill="none" stroke={color[m.team]} strokeWidth="1.5" />;
          case "flag":
            return (
              <g key={i} data-mark>
                <path d={`M${m.x} ${m.y}V${m.y - 16}`} stroke={color[m.team]} strokeWidth="1.5" />
                <path d={`M${m.x} ${m.y - 16}l10 4l-10 4z`} fill={color[m.team]} />
              </g>
            );
          case "ring":
            return <circle key={i} data-mark cx={m.x} cy={m.y} r="8" fill="none" stroke={color[m.team]} strokeWidth="1.2" />;
          case "dot":
            return <circle key={i} data-mark cx={m.x} cy={m.y} r="4" fill={color[m.team]} />;
          case "label":
            return (
              <text
                key={i}
                data-mark
                x={m.x}
                y={m.y}
                textAnchor="middle"
                fontSize="12"
                fontWeight="700"
                fill="var(--color-bone)"
                fontFamily="var(--font-mono)"
              >
                {m.text}
              </text>
            );
          case "route":
            return (
              <path
                key={i}
                data-route
                d={m.d}
                fill="none"
                stroke={color[m.team]}
                strokeWidth="1.4"
                strokeDasharray={m.dashed ? "3 3" : undefined}
                markerEnd={`url(#${id}-${m.team})`}
              />
            );
        }
      })}
    </svg>
  );
}
