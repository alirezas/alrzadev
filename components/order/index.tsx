import type { CSSProperties } from "react";
import { Disc, DiscStage } from "@/components/disc";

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
  return (
    <DiscStage size={800} className={className} style={style} aria-label={label}>
      {discs.map(({ target, style }) => (
        <Disc key={target} movement="arrange" transform={target} style={style} />
      ))}
    </DiscStage>
  );
}
