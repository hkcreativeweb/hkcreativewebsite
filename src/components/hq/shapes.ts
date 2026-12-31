import { ExtrudeGeometry, Path, Shape } from 'three'

// The HK Creative logo and the building's frames, as real geometry. Nothing is downloaded.

type P = [number, number]
const poly = (points: P[], holes: P[][] = []) => {
  const s = new Shape()
  points.forEach(([x, y], i) => (i ? s.lineTo(x, y) : s.moveTo(x, y)))
  s.closePath()
  for (const h of holes) {
    const hole = new Path()
    h.forEach(([x, y], i) => (i ? hole.lineTo(x, y) : hole.moveTo(x, y)))
    hole.closePath()
    s.holes.push(hole)
  }
  return s
}

/** Points along part of a circle, in degrees */
const arc = (cx: number, cy: number, r: number, from: number, to: number, steps = 20): P[] =>
  Array.from({ length: steps + 1 }, (_, i) => {
    const a = ((from + ((to - from) * i) / steps) * Math.PI) / 180
    return [cx + r * Math.cos(a), cy + r * Math.sin(a)]
  })

/** Capital letters, one unit tall: [shape, width] */
const letters: Record<string, [Shape, number]> = {
  H: [poly([[0, 0], [0, 1], [0.21, 1], [0.21, 0.6], [0.59, 0.6], [0.59, 1], [0.8, 1], [0.8, 0], [0.59, 0], [0.59, 0.41], [0.21, 0.41], [0.21, 0]]), 0.8],
  K: [poly([[0, 0], [0, 1], [0.21, 1], [0.21, 0.6], [0.54, 1], [0.8, 1], [0.41, 0.54], [0.83, 0], [0.57, 0], [0.27, 0.39], [0.21, 0.32], [0.21, 0]]), 0.83],
  C: [poly([...arc(0.5, 0.5, 0.51, 42, 318, 40), ...arc(0.5, 0.5, 0.3, 318, 42, 40)]), 0.88],
  R: [poly([[0, 0], [0, 1], ...arc(0.42, 0.69, 0.31, 90, -62), [0.78, 0], [0.54, 0], [0.33, 0.38], [0.21, 0.38], [0.21, 0]], [[[0.21, 0.81], ...arc(0.41, 0.69, 0.12, 90, -90, 10), [0.21, 0.57]]]), 0.78],
  E: [poly([[0, 0], [0, 1], [0.66, 1], [0.66, 0.81], [0.21, 0.81], [0.21, 0.6], [0.6, 0.6], [0.6, 0.41], [0.21, 0.41], [0.21, 0.19], [0.67, 0.19], [0.67, 0]]), 0.67],
  A: [poly([[0, 0], [0.36, 1], [0.6, 1], [0.96, 0], [0.74, 0], [0.67, 0.2], [0.29, 0.2], [0.22, 0]], [[[0.35, 0.38], [0.61, 0.38], [0.48, 0.76]]]), 0.96],
  T: [poly([[0.26, 0], [0.26, 0.81], [0, 0.81], [0, 1], [0.74, 1], [0.74, 0.81], [0.47, 0.81], [0.47, 0]]), 0.74],
  W: [poly([[0, 1], [0.22, 1], [0.37, 0.32], [0.56, 1], [0.74, 1], [0.93, 0.32], [1.08, 1], [1.3, 1], [1.04, 0], [0.82, 0], [0.65, 0.62], [0.48, 0], [0.26, 0]]), 1.3],
  B: [poly([[0, 0], [0, 1], ...arc(0.42, 0.74, 0.26, 90, -52, 12), ...arc(0.44, 0.29, 0.29, 60, -90, 14)], [[[0.21, 0.82], ...arc(0.4, 0.725, 0.095, 90, -90, 8), [0.21, 0.63]], [[0.21, 0.45], ...arc(0.42, 0.315, 0.135, 90, -90, 8), [0.21, 0.18]]]), 0.73],
  ' ': [new Shape(), 0.3],
  I: [poly([[0, 0], [0, 1], [0.21, 1], [0.21, 0]]), 0.21],
  V: [poly([[0.36, 0], [0, 1], [0.23, 1], [0.48, 0.27], [0.73, 1], [0.96, 1], [0.6, 0]]), 0.96],
}

/** The three w's and the dot on the logo's screen, measured from the original artwork (100 pixels to a unit) */
const w = poly([[0, 0.52], [0.17, 0.52], [0.25, 0.2], [0.34, 0.52], [0.5, 0.52], [0.59, 0.2], [0.67, 0.52], [0.84, 0.52], [0.68, 0], [0.5, 0], [0.42, 0.28], [0.34, 0], [0.16, 0]])
const dot = poly(arc(0.1, 0.1, 0.1, 0, 345, 23))

const bevel = { bevelEnabled: true, bevelSegments: 2, curveSegments: 12 }
const solid = (shape: Shape, depth: number, edge: number) => new ExtrudeGeometry(shape, { depth, bevelSize: edge, bevelThickness: edge, ...bevel })

export const webMark = () => [
  { x: -1.36, geometry: solid(w, 0.12, 0.012) },
  { x: -0.51, geometry: solid(w, 0.12, 0.012) },
  { x: 0.34, geometry: solid(w, 0.12, 0.012) },
  { x: 1.15, geometry: solid(dot, 0.12, 0.012) },
]

/** A word as separate letters, centred, so each one can move on its own */
export function word(text: string, size: number, gap: number, depth: number) {
  let x = 0
  const placed = [...text].map((c) => {
    const [shape, width] = letters[c]
    const at = x
    x += width + gap
    return { shape, at }
  })
  const total = x - gap
  return placed.filter((p) => p.shape.curves.length).map(({ shape, at }) => {
    const geometry = solid(shape, depth / size, 0.018)
    geometry.scale(size, size, size)
    return { x: (at - total / 2) * size, geometry }
  })
}

/** A rounded rectangle, optionally hollow */
export function frameShape(width: number, height: number, thickness = 0, radius = 0.1) {
  const rect = <T extends Path>(p: T, wd: number, ht: number, r: number) => {
    const x = -wd / 2
    const y = -ht / 2
    p.moveTo(x + r, y)
    p.lineTo(x + wd - r, y)
    p.quadraticCurveTo(x + wd, y, x + wd, y + r)
    p.lineTo(x + wd, y + ht - r)
    p.quadraticCurveTo(x + wd, y + ht, x + wd - r, y + ht)
    p.lineTo(x + r, y + ht)
    p.quadraticCurveTo(x, y + ht, x, y + ht - r)
    p.lineTo(x, y + r)
    p.quadraticCurveTo(x, y, x + r, y)
    return p
  }
  const s = rect(new Shape(), width, height, radius)
  if (thickness) s.holes.push(rect(new Path(), width - thickness * 2, height - thickness * 2, Math.max(0.01, radius - thickness * 0.5)))
  return s
}

export const frameGeometry = (width: number, height: number, thickness: number, depth: number, radius?: number) => {
  const g = new ExtrudeGeometry(frameShape(width, height, thickness, radius), { depth, bevelEnabled: true, bevelSize: 0.015, bevelThickness: 0.015, bevelSegments: 1, curveSegments: 6 })
  g.translate(0, 0, -depth / 2)
  return g
}

export function gearGeometry(radius: number, teeth: number, depth: number) {
  const points: P[] = []
  for (let i = 0; i < teeth; i++) {
    const a = (i / teeth) * 360
    const step = 360 / teeth
    for (const [offset, r] of [[0, radius], [0.1, radius * 1.2], [0.4, radius * 1.2], [0.5, radius]] as P[]) {
      const at = ((a + offset * step) * Math.PI) / 180
      points.push([r * Math.cos(at), r * Math.sin(at)])
    }
  }
  const g = new ExtrudeGeometry(poly(points, [arc(0, 0, radius * 0.45, 0, 348, 29)]), { depth, bevelEnabled: true, bevelSize: 0.015, bevelThickness: 0.015, bevelSegments: 1 })
  g.translate(0, 0, -depth / 2)
  return g
}
