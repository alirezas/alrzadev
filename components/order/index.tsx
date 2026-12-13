"use client";

import { type CSSProperties, useId, useState } from "react";
import styles from "./order.module.css";

const outline = "M-45 7 V-7 A45 22.5 0 0 1 45 -7 V7 A45 22.5 0 0 1 -45 7 Z";
const rim = "M38 -7 A38 19 0 0 1 -38 -7";

// Draw back to front. The last two coordinates are the destination on
// a 3 × 3 grid centered on (0, 0), before its isometric projection.
const discs = [
  [-167, -92, -1, -1],
  [162, -70, 0, -1],
  [184, -22, 1, -1],
  [-13, -71, -1, 0],
  [-316, -4, 0, 0],
  [73, 85, 1, 0],
  [-120, -23, -1, 1],
  [-111, 100, 0, 1],
  [342, -31, 1, 1],
].map(([x, y, i, j], index) => {
  // At 30 fps the center leads the inner four by two frames, the tips by three.
  const moveFrame = [67, 69, 70][Math.abs(i) + Math.abs(j)];
  return {
    target: `translate(${98 * (i - j)} ${49 * (i + j)})`,
    style: {
      "--scatter": `translate(${x}px, ${y}px)`,
      "--draw": `${index * 100}ms`,
      "--move": `${moveFrame / 30}s`,
    } as CSSProperties,
  };
});

export type OrderProps = {
  className?: string;
  style?: CSSProperties;
  "aria-label"?: string;
};

export default function Order({
  className,
  style,
  "aria-label": label = "Replay nine scattered discs arranging into a grid",
}: OrderProps) {
  const id = useId();
  const [replay, setReplay] = useState(0);
  return (
    <button
      className={className ? `${styles.root} ${className}` : styles.root}
      style={style}
      type="button"
      data-replay={replay > 0}
      aria-label={label}
      onClick={() => setReplay((count) => count + 1)}
    >
      <svg viewBox="-400 -400 800 800" aria-hidden="true">
        <g key={replay}>
          {/* Black interiors erase earlier strokes as the discs cross. */}
          <mask id={id} maskUnits="userSpaceOnUse" x="-400" y="-400" width="800" height="800">
            {discs.map(({ target, style }) => (
              <g key={target} className={styles.disc} transform={target} style={style}>
                <path className={styles.cover} d={outline} fill="black" stroke="none" />
                <path className={styles.outline} d={outline} pathLength="1" />
                <path className={styles.rim} d={rim} pathLength="1" />
              </g>
            ))}
          </mask>
          <rect x="-400" y="-400" width="800" height="800" fill="currentColor" mask={`url(#${id})`} />
        </g>
      </svg>
    </button>
  );
}
