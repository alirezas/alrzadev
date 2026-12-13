"use client";

import { type CSSProperties, useState } from "react";
import { Disc, DiscStage } from "./index";
import { discGrid } from "./grid";

type GridProps = {
  className?: string;
};

export function CenterLift({ className }: GridProps) {
  return (
    <DiscStage size={800} className={className} aria-label="Toggle center lift">
      {discGrid.map(({ index, column, row, transform }) => (
        <Disc
          key={index}
          transform={transform}
          movement={column === 0 && row === 0 ? "elevate" : undefined}
        />
      ))}
    </DiscStage>
  );
}

// Both three-disc movements start on frames 0, 3 and 5 at 30 fps.
const stagger = [0, 3, 5].map((frame) => ({ "--delay": `${frame / 30}s` } as CSSProperties));

// The existing 14-unit wall counts toward each cylinder's final height.
const growthSteps = stagger.map((timing, step) => ({
  ...timing,
  "--lift": 45 * 1.58 ** step - 14,
}));

export function ColumnGrowth({ className }: GridProps) {
  return (
    <DiscStage size={800} className={className} aria-label="Toggle column growth">
      {discGrid.map(({ index, column, row, transform }) => {
        // Step from the front left to the back right along the middle column.
        const growth = column === 0 ? growthSteps[1 - row] : undefined;
        return <Disc key={index} transform={transform} movement={growth && "growth"} style={growth} />;
      })}
    </DiscStage>
  );
}

export function RandomHop({ className }: GridProps) {
  const [hoppers, setHoppers] = useState<number[]>([]);

  function chooseDiscs() {
    // Draw without replacement so each start time belongs to a different disc.
    const available = discGrid.map(({ index }) => index);
    const picks = stagger.map(() => {
      const slot = Math.floor(Math.random() * available.length);
      return available.splice(slot, 1)[0];
    });
    setHoppers(picks);
  }

  return (
    <DiscStage size={800} className={className} aria-label="Toggle random hop" onActivate={chooseDiscs}>
      {discGrid.map(({ index, transform }) => {
        const step = hoppers.indexOf(index);
        return (
          <Disc
            key={index}
            transform={transform}
            movement={step === -1 ? undefined : "hop"}
            style={stagger[step]}
          />
        );
      })}
    </DiscStage>
  );
}
