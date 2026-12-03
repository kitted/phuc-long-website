export type Point = { x: number; y: number };
export type Bounds = { left: number; top: number; width: number; height: number };
export const SIZE = 56;
export const CHANNEL_COUNT = 3;
const STEP = SIZE + 8;
export const isDrag = (dx: number, dy: number) => Math.hypot(dx, dy) > 5;

export function keepInView(point: Point | null, b: Bounds): Point {
  const right = b.left + Math.max(0, b.width - SIZE);
  const bottom = b.top + Math.max(0, b.height - SIZE);
  return {
    x: Math.max(b.left, Math.min(point?.x ?? right - 24, right)),
    y: Math.max(b.top, Math.min(point?.y ?? bottom - 24, bottom)),
  };
}

// Prefer a vertical dial. Near an edge or in landscape, choose free slots
// around the trigger instead of moving the trigger when the user opens it.
export function actionOffsets(p: Point, b: Bounds): Point[] {
  const offsets: Point[] = [];
  for (const [x, y] of [[0,-1], [0,1], [-1,0], [1,0], [-1,-1], [1,-1], [-1,1], [1,1]]) {
    for (let n = 1; n <= CHANNEL_COUNT; n++) {
      const dx = x * STEP * n, dy = y * STEP * n;
      const left = p.x + dx, top = p.y + dy;
      if (left < b.left || top < b.top || left + SIZE > b.left + b.width || top + SIZE > b.top + b.height) break;
      offsets.push({ x: dx, y: dy });
      if (offsets.length === CHANNEL_COUNT) return offsets;
    }
  }
  return offsets;
}

// A heavily zoomed or keyboard-constrained viewport may have too few free
// slots. Offer a scrollable strip in the largest gap, leaving the trigger free.
export function compactTray(p: Point, b: Bounds) {
  const room = [p.y - b.top, b.height + b.top - p.y - SIZE,
    p.x - b.left, b.width + b.left - p.x - SIZE];
  const space = Math.max(...room);
  const side = room.indexOf(space);
  const length = Math.min(space, CHANNEL_COUNT * SIZE);
  const horizontal = side >= 2;
  return { left: side === 2 ? -length : side === 3 ? SIZE : 0,
    top: side === 0 ? -length : side === 1 ? SIZE : 0,
    width: horizontal ? length : SIZE, height: horizontal ? SIZE : length,
    flexDirection: horizontal ? "row" as const : "column" as const };
}
