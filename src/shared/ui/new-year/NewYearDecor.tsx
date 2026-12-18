import type { CSSProperties } from "react";

import scss from "./NewYearDecor.module.scss";

const COLORS = ["#ff4b4b", "#ffd15c", "#3ee08f", "#5eb6ff", "#e36dfd", "#ff8c3a"];

const SWAGS = 8;
const VIEW_W = 1000;
const VIEW_H = 100;

type Point = { x: number; y: number };

type Segment = { p0: Point; c: Point; p1: Point };

const segments: Segment[] = Array.from({ length: SWAGS }, (_, index) => {
  const x0 = (index / SWAGS) * VIEW_W;
  const x1 = ((index + 1) / SWAGS) * VIEW_W;
  const deep = index % 2 === 0;

  return {
    p0: { x: x0, y: index === 0 ? 8 : 12 },
    c: { x: (x0 + x1) / 2, y: deep ? 84 : 68 },
    p1: { x: x1, y: 12 },
  };
});

const wirePath = segments
  .map(
    (segment, index) =>
      `${index === 0 ? `M ${segment.p0.x} ${segment.p0.y}` : ""} Q ${segment.c.x} ${segment.c.y} ${segment.p1.x} ${segment.p1.y}`,
  )
  .join("");

const quad = (segment: Segment, t: number): Point => {
  const u = 1 - t;

  return {
    x: u * u * segment.p0.x + 2 * u * t * segment.c.x + t * t * segment.p1.x,
    y: u * u * segment.p0.y + 2 * u * t * segment.c.y + t * t * segment.p1.y,
  };
};

const toPercent = (point: Point) => ({
  x: (point.x / VIEW_W) * 100,
  y: (point.y / VIEW_H) * 100,
});

const bulbs = segments.flatMap((segment, segmentIndex) =>
  [0.18, 0.38, 0.62, 0.82].map((t, bulbIndex) => {
    const point = toPercent(quad(segment, t));
    const index = segmentIndex * 4 + bulbIndex;

    return {
      id: `bulb-${index}`,
      x: point.x,
      y: point.y,
      color: COLORS[index % COLORS.length],
      delay: (index * 0.17) % 2.6,
      duration: 1.5 + (index % 5) * 0.28,
    };
  }),
);

const baubles = [2, 3, 4, 5].map((segmentIndex, index) => {
  const point = toPercent(quad(segments[segmentIndex], 0.5));

  return {
    id: `bauble-${segmentIndex}`,
    x: point.x,
    y: point.y,
    color: COLORS[index % COLORS.length],
    delay: index * 0.35,
  };
});

const bowPoint = toPercent(segments[3].p1);

type Flake = {
  id: string;
  x: number;
  delay: number;
  duration: number;
  size: number;
  opacity: number;
  drift: number;
  rest: number;
  kind: "flake" | "dot";
};

const makeFlakes = (count: number, prefix: string, closer = false): Flake[] =>
  Array.from({ length: count }, (_, index) => ({
    id: `${prefix}-${index}`,
    x: (index * 53 + (index % 5) * 9) % 100,
    delay: -((index * 0.83) % 18),
    duration: (closer ? 8 : 12) + (index % 8) * (closer ? 0.7 : 1.25),
    size: (closer ? 4 : 6) + (index % (closer ? 4 : 6)) * 2,
    opacity: (closer ? 0.38 : 0.18) + (index % 4) * (closer ? 0.08 : 0.06),
    drift: (index % 2 === 0 ? 1 : -1) * (14 + (index % 6) * 11),
    rest: (index * 31) % 96,
    kind: index % 3 === 0 ? "dot" : "flake",
  }));

const backFlakes = makeFlakes(34, "back");
const frontFlakes = makeFlakes(12, "front", true);

const Flakes = ({ flakes }: { flakes: Flake[] }) => (
  <div className={scss["new-year__snow"]}>
    {flakes.map((flake) =>
      flake.kind === "dot" ? (
        <span
          key={flake.id}
          className={`${scss["new-year__flake"]} ${scss["new-year__flake--dot"]}`}
          style={{
            left: `${flake.x}%`,
            opacity: flake.opacity,
            animationDelay: `${flake.delay}s`,
            animationDuration: `${flake.duration}s`,
            "--flake-size": flake.size,
            "--drift-px": flake.drift,
            "--rest": `${flake.rest}%`,
          } as CSSProperties}
        />
      ) : (
        <svg
          key={flake.id}
          className={scss["new-year__flake"]}
          viewBox="0 0 24 24"
          style={{
            left: `${flake.x}%`,
            opacity: flake.opacity,
            animationDelay: `${flake.delay}s`,
            animationDuration: `${flake.duration}s`,
            "--flake-size": flake.size,
            "--drift-px": flake.drift,
            "--rest": `${flake.rest}%`,
          } as CSSProperties}
        >
          <path
            d="M12 1.5v21M1.5 12h21M4.8 4.8l14.4 14.4M19.2 4.8 4.8 19.2"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
          <path
            d="M12 4.2 10.2 6.4M12 4.2 13.8 6.4M12 19.8 10.2 17.6M12 19.8 13.8 17.6M4.2 12l2.2-1.8M4.2 12l2.2 1.8M19.8 12l-2.2-1.8M19.8 12l-2.2 1.8"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.4"
            strokeLinecap="round"
          />
        </svg>
      ),
    )}
  </div>
);

const Tree = ({ className }: { className?: string }) => (
  <svg className={className} viewBox="0 0 160 210" aria-hidden="true">
    <ellipse cx="80" cy="200" rx="58" ry="7" fill="rgba(255,255,255,0.16)" />
    <rect x="70" y="176" width="20" height="24" rx="2" fill="#6e3b22" />
    <rect x="70" y="176" width="7" height="24" fill="#8d5340" />

    <polygon points="80,108 132,180 28,180" fill="#0c5a34" />
    <polygon points="80,108 110,150 50,150" fill="#157446" />
    <path
      d="M40 172q16-12 32 0 16-12 32 0 16-12 28-2l-6 10H46Z"
      fill="#f4fbff"
      opacity="0.92"
    />

    <polygon points="80,64 120,124 40,124" fill="#0e6a3e" />
    <polygon points="80,64 104,98 56,98" fill="#1c8850" />
    <path d="M50 118q14-10 30 0 14-10 28 0l6 6H46Z" fill="#f7fbff" opacity="0.9" />

    <polygon points="80,22 108,74 52,74" fill="#12824a" />
    <polygon points="80,22 96,48 64,48" fill="#27a062" />
    <path d="M60 70q10-8 20 0 10-8 20 0l4 4H58Z" fill="#ffffff" opacity="0.95" />

    <circle cx="80" cy="18" r="11" fill="#ffe08a" opacity="0.35" />
    <polygon
      className={scss["new-year__star"]}
      points="80,2 84.4,13.2 96,13.6 87,20.8 90.2,32 80,25.4 69.8,32 73,20.8 64,13.6 75.6,13.2"
      fill="#ffe08a"
    />

    <circle className={scss["new-year__ornament"]} cx="62" cy="142" r="5" fill="#ff4b4b" />
    <circle className={scss["new-year__ornament"]} cx="100" cy="152" r="4.5" fill="#ffd15c" style={{ animationDelay: "0.4s" }} />
    <circle className={scss["new-year__ornament"]} cx="78" cy="166" r="4.2" fill="#5eb6ff" style={{ animationDelay: "0.8s" }} />
    <circle className={scss["new-year__ornament"]} cx="114" cy="166" r="3.6" fill="#e36dfd" style={{ animationDelay: "1.1s" }} />
    <circle className={scss["new-year__ornament"]} cx="46" cy="164" r="3.6" fill="#ff8c3a" style={{ animationDelay: "0.2s" }} />
    <circle className={scss["new-year__ornament"]} cx="98" cy="98" r="3.6" fill="#ff4b4b" style={{ animationDelay: "1.4s" }} />
    <circle className={scss["new-year__ornament"]} cx="66" cy="104" r="3.2" fill="#ffd15c" style={{ animationDelay: "0.6s" }} />
    <circle className={scss["new-year__ornament"]} cx="88" cy="78" r="3" fill="#5eb6ff" style={{ animationDelay: "1.6s" }} />
  </svg>
);

const Gifts = () => (
  <svg className={scss["new-year__gifts"]} viewBox="0 0 120 72" aria-hidden="true">
    <g>
      <rect x="6" y="30" width="36" height="32" rx="3" fill="#d7263d" />
      <rect x="6" y="30" width="36" height="8" fill="#b01d32" />
      <rect x="21" y="30" width="6" height="32" fill="#ffe08a" />
      <rect x="6" y="42" width="36" height="6" fill="#ffe08a" />
      <path d="M18 30c0-8 6-12 10-5 1 3-3 5-7 5h-3Z" fill="#ffe08a" />
      <path d="M30 30c0-8-6-12-10-5-1 3 3 5 7 5h3Z" fill="#ffd166" />
    </g>
    <g>
      <rect x="40" y="16" width="46" height="46" rx="3" fill="#1b8a4a" />
      <rect x="40" y="16" width="46" height="10" fill="#146c3a" />
      <rect x="59" y="16" width="7" height="46" fill="#ffe08a" />
      <rect x="40" y="34" width="46" height="7" fill="#ffe08a" />
      <circle cx="62.5" cy="16" r="5" fill="#ffe08a" />
    </g>
    <g>
      <rect x="88" y="36" width="26" height="26" rx="3" fill="#3a63f5" />
      <rect x="98" y="36" width="5" height="26" fill="#ffe08a" />
      <rect x="88" y="46" width="26" height="5" fill="#ffe08a" />
    </g>
  </svg>
);

const CandyCane = () => (
  <svg className={scss["new-year__cane"]} viewBox="0 0 40 120" aria-hidden="true">
    <path
      d="M28 112V38C28 16 8 16 8 34"
      fill="none"
      stroke="#fff"
      strokeWidth="10"
      strokeLinecap="round"
    />
    <path
      d="M28 112V38C28 16 8 16 8 34"
      fill="none"
      stroke="#e23b3b"
      strokeWidth="10"
      strokeLinecap="round"
      strokeDasharray="11 10"
    />
  </svg>
);

export const NewYearDecor = () => {
  return (
    <div className={scss["new-year"]} aria-hidden="true">
      <div className={scss["new-year__back"]}>
        <div className={scss["new-year__glow"]} />
        <Flakes flakes={backFlakes} />

        <div className={`${scss["new-year__corner"]} ${scss["new-year__corner--left"]}`}>
          <Tree className={`${scss["new-year__tree"]} ${scss["new-year__tree--small"]}`} />
          <Tree className={`${scss["new-year__tree"]} ${scss["new-year__tree--main"]}`} />
          <Gifts />
        </div>

        <div className={`${scss["new-year__corner"]} ${scss["new-year__corner--right"]}`}>
          <Tree className={`${scss["new-year__tree"]} ${scss["new-year__tree--main"]} ${scss["new-year__tree--right"]}`} />
          <CandyCane />
        </div>
      </div>

      <div className={scss["new-year__front"]}>
        <Flakes flakes={frontFlakes} />
      </div>

      <div className={scss["new-year__garland"]}>
        <svg
          className={scss["new-year__wire"]}
          viewBox={`0 0 ${VIEW_W} ${VIEW_H}`}
          preserveAspectRatio="none"
        >
          <path
            d={wirePath}
            fill="none"
            stroke="#0c3a28"
            strokeWidth="8"
            strokeLinecap="round"
            vectorEffect="non-scaling-stroke"
          />
          <path
            d={wirePath}
            fill="none"
            stroke="#1d7a46"
            strokeWidth="3"
            strokeLinecap="round"
            vectorEffect="non-scaling-stroke"
          />
        </svg>

        {bulbs.map((bulb) => (
          <span
            key={bulb.id}
            className={scss["new-year__bulb"]}
            style={{
              left: `${bulb.x}%`,
              top: `${bulb.y}%`,
              color: bulb.color,
              animationDelay: `${bulb.delay}s`,
              animationDuration: `${bulb.duration}s`,
            }}
          />
        ))}

        {baubles.map((bauble) => (
          <span
            key={bauble.id}
            className={scss["new-year__bauble"]}
            style={{
              left: `${bauble.x}%`,
              top: `${bauble.y}%`,
              color: bauble.color,
              animationDelay: `${bauble.delay}s`,
            }}
          >
            <span className={scss["new-year__bauble-string"]} />
            <span className={scss["new-year__bauble-ball"]} />
          </span>
        ))}

        <svg
          className={scss["new-year__bow"]}
          viewBox="0 0 64 40"
          style={{ left: `${bowPoint.x}%`, top: `${bowPoint.y}%` }}
        >
          <path d="M32 18C20 18 8 8 4 3c8 6 16 12 28 15C20 21 12 30 4 37c4-6 16-16 28-19Z" fill="#d90429" />
          <path d="M32 18c12 0 24-10 28-15-8 6-16 12-28 15 12 3 20 12 28 19-4-6-16-16-28-19Z" fill="#ef233c" />
          <circle cx="32" cy="18" r="5" fill="#ffd166" />
          <path d="M29 22 24 38" stroke="#ffd166" strokeWidth="2.4" strokeLinecap="round" />
          <path d="M35 22 40 38" stroke="#ffe08a" strokeWidth="2.4" strokeLinecap="round" />
        </svg>
      </div>
    </div>
  );
};
