import { delay } from "@/lib/motion";

// PCB-style traces with pulses of "current" running along them. Purely decorative.
const paths = [
  "M-20 140 H260 L320 200 H620 L680 140 H1500",
  "M-20 420 H180 L240 360 H520 L600 440 H980 L1040 380 H1500",
  "M300 -20 V80 L360 140 V600",
  "M1100 -20 V160 L1040 220 V420 L1100 480 V700",
  "M-20 620 H420 L480 560 H820 L880 620 H1500",
];

const nodes: [number, number][] = [
  [320, 200],
  [680, 140],
  [240, 360],
  [600, 440],
  [1040, 220],
  [480, 560],
  [880, 620],
];

export function Circuit({ className = "" }: { className?: string }) {
  return (
    <svg
      className={`pointer-events-none absolute inset-0 h-full w-full ${className}`}
      viewBox="0 0 1440 700"
      preserveAspectRatio="xMidYMid slice"
      fill="none"
      aria-hidden
    >
      {paths.map((d) => (
        <path key={d} d={d} stroke="white" strokeOpacity="0.06" strokeWidth="1.5" />
      ))}
      {paths.map((d, i) => (
        <path
          key={`p-${d}`}
          d={d}
          className="circuit-pulse"
          style={delay(i * 1100)}
          stroke="#ea6a2b"
          strokeWidth="2"
          strokeLinecap="round"
        />
      ))}
      {nodes.map(([x, y]) => (
        <circle key={`${x}-${y}`} cx={x} cy={y} r="3.5" fill="#ea6a2b" fillOpacity="0.5" />
      ))}
    </svg>
  );
}
