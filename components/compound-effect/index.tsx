"use client";

import { type CSSProperties, useId, useState } from "react";
import styles from "./compound-effect.module.css";

// The recording traces the whole dotted loop clockwise, including the part
// that disappears behind the columns. Start just below the front left corner.
const guide = `M87 617 Q86 614 86 608 V586 Q86 575 98 569 L477 380
  Q502 368 527 381 L575 405 Q587 411 587 423 V444 Q587 456 573 463
  L194 652 Q171 664 147 652 L96 626 Q89 622 87 617`;

const rim = "M52 1 Q52 5 46 8 L11 25 Q0 30 -11 25 L-46 8 Q-52 5 -52 1";

// The outlines start 11 frames apart. The capture skips a different sample
// on each pass, most noticeably at the fast turns of the outline and rim.
const timings = [
  { rise: ".12, .21", turn: ".17, .35, .59, .77, .93" },
  { rise: ".12, .34", turn: ".17, .35, .59, .87, .93" },
  { rise: ".21, .34", turn: ".17, .35, .77, .87, .93" },
  { rise: ".21, .34", turn: ".17, .35, .59, .87, .93" },
  { rise: ".21, .34", turn: ".35, .59, .77, .87, .93" },
];

const columns = timings.map(({ rise, turn }, i) => {
  const height = 45 * 1.58 ** i;
  const x = 171 + i * 82.75;
  const y = 584 - i * 41.25 - height;
  return {
    style: { "--start": `${(i * 11) / 30}s`, "--rise": rise, "--turn": turn } as CSSProperties,
    transform: `translate(${x} ${y})`,
    outline: `M-59 ${height} V0 Q-59 -5 -52 -8 L-15 -25 Q0 -31 15 -25
      L52 -8 Q59 -5 59 0 V${height} q0 5 -7 8 l-37 17 q-15 6 -30 0 l-37 -17 q-7 -3 -7 -8 Z`,
  };
});

function Drawing() {
  const id = useId();
  return (
    <svg viewBox="16 64 640 640" aria-hidden="true">
      <mask id={id}>
        <path className={styles.trace} d={guide} stroke="white" strokeWidth="10" pathLength="1" />
      </mask>
      {/* Each finished face hides both the guide and the next stroke behind it. */}
      {columns.reduceRight((behind, { transform, outline, style }, i) => {
        const mask = `${id}-${i}`;
        return (
          <g style={style}>
            <mask id={mask} maskUnits="userSpaceOnUse" x="16" y="64" width="640" height="640" stroke="none">
              <rect x="16" y="64" width="640" height="640" fill="white" />
              <path className={styles.cover} transform={transform} d={outline} fill="black" />
            </mask>
            <g mask={`url(#${mask})`}>{behind}</g>
            <g transform={transform}>
              <path className={styles.outline} d={outline} pathLength="1" />
              <path className={styles.rim} d={rim} pathLength="1" />
            </g>
          </g>
        );
      }, <path className={styles.dots} d={guide} mask={`url(#${id})`} />)}
    </svg>
  );
}

export type CompoundEffectProps = {
  className?: string;
  style?: CSSProperties;
  "aria-label"?: string;
};

export default function CompoundEffect({
  className,
  style,
  "aria-label": label = "Replay the drawing of five columns growing in height",
}: CompoundEffectProps) {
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
      <Drawing key={replay} />
    </button>
  );
}
