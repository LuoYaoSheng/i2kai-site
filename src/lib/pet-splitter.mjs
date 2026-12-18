// Dimensions in millimetres. Full top and bottom wrap around the upright panels.
export function splitter(mode, width, depth, thickness, margin, sideGap, endGap) {
  const inputs = [width, depth, thickness, margin, sideGap, endGap];
  if (!['screen', 'outside'].includes(mode) || inputs.some(value => !Number.isFinite(value) || value < 0) ||
      width === 0 || depth === 0 || thickness === 0) return null;
  const w = width + (mode === 'screen' ? 2 * margin : 0);
  const d = depth + (mode === 'screen' ? 2 * margin : 0);
  const innerW = w - 2 * thickness;
  const innerD = d - 2 * thickness;
  const splitterW = innerW - 2 * sideGap;
  const splitterL = Math.SQRT2 * innerD - 2 * endGap;
  const round = value => Math.round((value + Number.EPSILON) * 100) / 100;
  const cuts = [
    ['顶板、底板', w, d, 2],
    ['左侧板、右侧板', d, innerD, 2],
    ['前板、后板', innerW, innerD, 2],
    ['45° 分光片', splitterW, splitterL, 1],
  ].map(([label, a, b, count]) => ({ label, a: round(a), b: round(b), count }));
  if (cuts.some(({ a, b }) => a <= 0 || b <= 0)) return null;
  return { w: round(w), d: round(d), h: round(d), innerW: round(innerW), innerD: round(innerD), cuts };
}

// These are cut outlines at print scale, with a 10 mm paper margin and 3 mm between pieces.
export function a4Layout(cuts) {
  const pages = [[]];
  let x = 10, y = 27, rowHeight = 0;
  for (const { label, a, b, count } of cuts) {
    const [width, height] = a <= 190 && b <= 260 ? [a, b] : [b, a];
    if (width > 190 || height > 260) return null;
    for (let i = 0; i < count; i++) {
      if (x + width > 200) { x = 10; y += rowHeight + 3; rowHeight = 0; }
      if (y + height > 287) { pages.push([]); x = 10; y = 27; rowHeight = 0; }
      pages.at(-1).push({ x, y, width, height, label: label.split('、')[i] ?? label });
      x += width + 3;
      rowHeight = Math.max(rowHeight, height);
    }
  }
  return pages;
}
