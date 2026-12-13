import type { CSSProperties } from "react";
import { Disc, DiscStage } from "@/components/disc";
import { discGrid } from "@/components/disc/grid";

const discs = [
  [-167, -92],
  [162, -70],
  [184, -22],
  [-13, -71],
  [-316, -4],
  [73, 85],
  [-120, -23],
  [-111, 100],
  [342, -31],
].map(([startX, startY], index) => {
  const { column, row, x, y } = discGrid[index];
  // At 30 fps the center leads the inner four by two frames, the tips by three.
  const delayFrames = [0, 2, 3][Math.abs(column) + Math.abs(row)];
  return {
    scatter: `translate(${startX} ${startY})`,
    style: {
      "--grid": `translate(${x}px, ${y}px)`,
      "--delay": `${delayFrames / 30}s`,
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
  "aria-label": label = "Toggle disc order",
}: OrderProps) {
  return (
    <DiscStage size={800} className={className} style={style} aria-label={label}>
      {discs.map(({ scatter, style }) => (
        <Disc key={scatter} movement="arrange" transform={scatter} style={style} />
      ))}
    </DiscStage>
  );
}
