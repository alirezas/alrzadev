"use client";

import { type CSSProperties, type PointerEvent, type ReactNode, useId, useState } from "react";
import styles from "./disc.module.css";

const topArc = "A45 22.5 0 0 1 45 -7";
const baseArc = "A45 22.5 0 0 1 -45 7";
const outline = `M-45 7 V-7 ${topArc} V7 ${baseArc} Z`;
const rim = "M38 -7 A38 19 0 0 1 -38 -7";
// Start at the front center so the dots mirror each other across the disc.
const footprint = "M0 29.5 A45 22.5 0 0 1 0 -15.5 A45 22.5 0 0 1 0 29.5 Z";

type DiscProps = {
  movement: "enter" | "glide" | "elevate" | "hop" | "growth" | "exit" | "arrange";
  transform?: string;
  style?: CSSProperties;
};

export function Disc({ movement, transform, style }: DiscProps) {
  const profile = movement === "growth" ? `M-45 -7 ${topArc}` : outline;

  return (
    <g className={styles[movement]} transform={transform} style={style}>
      {movement === "elevate" && <path className={styles.shadow} d={footprint} pathLength="13" />}
      {movement === "growth" && (
        <>
          {/* Only the straight walls stretch. Both curved ends keep their shape. */}
          <g className={styles.walls}>
            <rect x="-45" y="-7" width="90" height="14" fill="black" stroke="none" />
            <path d="M-45 -7 V7 M45 -7 V7" strokeLinecap="butt" />
          </g>
          <path d={`M45 7 ${baseArc}`} fill="black" />
        </>
      )}
      <g className={styles.body}>
        {/* In the stage mask, the body hides the footprint and any discs behind it. */}
        <path className={styles.cover} d={profile} fill="black" stroke="none" />
        <path className={styles.outline} d={profile} pathLength="1" />
        <path className={styles.rim} d={rim} pathLength="1" />
      </g>
    </g>
  );
}

type DiscStageProps = {
  children: ReactNode;
  size?: number;
  playOnHover?: boolean;
  className?: string;
  style?: CSSProperties;
  "aria-label": string;
};

export function DiscStage({
  children,
  size = 260,
  playOnHover = false,
  className,
  style,
  "aria-label": label,
}: DiscStageProps) {
  const id = useId();
  const [replay, setReplay] = useState(0);
  const [activeBy, setActiveBy] = useState<"hover" | "toggle" | null>(null);
  const bounds = { x: -size / 2, y: -size / 2, width: size, height: size };

  const controls = playOnHover
    ? {
        "aria-pressed": activeBy !== null,
        onPointerEnter(event: PointerEvent<HTMLButtonElement>) {
          if (event.pointerType === "mouse" && matchMedia("(hover: hover) and (pointer: fine)").matches) {
            setActiveBy("hover");
          }
        },
        onPointerLeave(event: PointerEvent<HTMLButtonElement>) {
          if (event.pointerType === "mouse") setActiveBy(null);
        },
        // Tap and keyboard toggle playback without interrupting an active hover.
        onClick() {
          if (activeBy !== "hover") setActiveBy(activeBy ? null : "toggle");
        },
        onBlur() {
          if (activeBy === "toggle") setActiveBy(null);
        },
      }
    : { onClick: () => setReplay((count) => count + 1) };

  return (
    <button
      className={className ? `${styles.root} ${className}` : styles.root}
      style={style}
      type="button"
      data-replay={replay > 0}
      aria-label={label}
      {...controls}
    >
      <svg viewBox={`${bounds.x} ${bounds.y} ${size} ${size}`} aria-hidden="true">
        <g key={replay}>
          <mask id={id} maskUnits="userSpaceOnUse" {...bounds}>
            {children}
          </mask>
          <rect {...bounds} fill="currentColor" mask={`url(#${id})`} />
        </g>
      </svg>
    </button>
  );
}
