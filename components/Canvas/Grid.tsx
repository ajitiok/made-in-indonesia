"use client";

const GRID_SIZE = 20;
const GRID_DIVISIONS = 20;
const CELL_COLOR = "#6b7280";
const SECTION_COLOR = "#9ca3af";

export function Grid() {
  return (
    <gridHelper
      args={[GRID_SIZE, GRID_DIVISIONS, CELL_COLOR, SECTION_COLOR]}
    />
  );
}
