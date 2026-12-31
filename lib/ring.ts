/** Distance from the ring's centre to each card so `count` cards sit edge to edge with `gap`. */
export function ringRadius(count: number, cardWidth: number, gap: number) {
  return (cardWidth + gap) / 2 / Math.tan(Math.PI / count);
}

/** Which card faces the viewer when the ring is turned by `angle` degrees. */
export function frontIndex(angle: number, count: number) {
  const i = Math.round((-angle * count) / 360) % count;
  return (i + count) % count;
}

/** The angle that brings card `index` to the front by the shortest turn from `angle`. */
export function angleTo(index: number, angle: number, count: number) {
  const target = (-index * 360) / count;
  return target + Math.round((angle - target) / 360) * 360;
}
