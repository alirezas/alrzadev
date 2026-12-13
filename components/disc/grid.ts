// Row-major order paints the back of each projected column before the front.
export const discGrid = Array.from({ length: 9 }, (_, index) => {
  const column = (index % 3) - 1;
  const row = Math.floor(index / 3) - 1;
  const x = 98 * (column - row);
  const y = 49 * (column + row);
  return { index, column, row, x, y, transform: `translate(${x} ${y})` };
});
