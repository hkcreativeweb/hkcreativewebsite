import { ExtrudeGeometry, Path, Shape, ShapePath } from 'three'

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

/** The wordmark's letters: Red Hat Display ExtraBold, the site's heading typeface (SIL Open Font License). Advance width and outline, 1000 units to the em. */
const glyphs: Record<string, [number, string]> = {
  H: [739, 'M63 0L63 700L209 700L209 419L530 419L530 700L675 700L675 0L530 0L530 286L209 286L209 0Z'],
  K: [697, 'M63 0L63 700L209 700L209 387L514 700L692 700L352 367L707 0L513 0L209 325L209 0Z'],
  C: [718, 'M408 -10Q330 -10 262 18Q194 45 144 94Q93 143 65 209Q36 274 36 350Q36 427 65 493Q93 558 144 607Q195 656 263 684Q330 711 408 711Q466 711 520 695Q574 679 621 650Q667 621 700 580L602 483Q564 530 515 554Q465 578 408 578Q361 578 320 561Q279 543 249 513Q219 482 202 441Q185 399 185 350Q185 302 203 261Q220 220 251 189Q281 158 323 141Q365 124 413 124Q468 124 516 147Q564 170 600 213L696 119Q663 79 617 50Q571 21 518 6Q464 -10 408 -10Z'],
  r: [408, 'M54 0L54 521L191 521L191 463Q216 497 251 515Q286 533 330 533Q368 532 387 522L387 401Q372 408 354 412Q336 415 317 415Q277 415 244 395Q211 375 191 338L191 0Z'],
  e: [586, 'M309 -10Q231 -10 168 26Q104 62 67 123Q30 184 30 260Q30 336 66 397Q101 458 162 494Q223 530 298 530Q373 530 431 494Q489 457 523 394Q556 330 556 250L556 214L170 214Q179 183 200 158Q220 133 251 120Q281 106 316 106Q351 106 381 117Q410 127 431 147L521 65Q473 26 423 8Q372 -10 309 -10ZM168 312L421 312Q414 343 396 367Q377 390 352 404Q326 417 295 417Q264 417 238 404Q212 391 194 368Q176 344 168 312Z'],
  a: [556, 'M220 -9Q164 -9 121 12Q78 32 54 68Q30 104 30 151Q30 226 87 268Q143 309 242 309Q310 309 370 288L370 326Q370 371 342 394Q314 416 260 416Q227 416 189 406Q151 396 101 374L51 475Q113 504 170 518Q226 531 283 531Q389 531 447 481Q505 430 505 338L505 0L370 0L370 37Q338 13 301 2Q264 -9 220 -9ZM160 154Q160 124 186 107Q212 89 256 89Q289 89 318 98Q347 106 370 124L370 199Q345 209 318 214Q291 219 260 219Q213 219 187 202Q160 184 160 154Z'],
  t: [425, 'M301 -8Q214 -8 170 32Q125 71 125 147L125 406L18 406L18 521L125 521L125 655L262 685L262 521L411 521L411 406L262 406L262 175Q262 139 278 124Q294 108 334 108Q354 108 371 111Q387 113 407 120L407 7Q386 0 355 -4Q324 -8 301 -8Z'],
  i: [245, 'M54 0L54 521L191 521L191 0ZM122 583Q90 583 67 606Q44 629 44 661Q44 694 67 716Q90 739 122 739Q155 739 177 716Q200 694 200 661Q200 629 177 606Q155 583 122 583Z'],
  v: [580, 'M223 0L0 521L149 521L292 174L434 521L580 521L357 0Z'],
}

function letterShapes(outline: string) {
  const path = new ShapePath()
  for (const [, command, args] of outline.matchAll(/([MLQZ])([^MLQZ]*)/g)) {
    const [a, b, c, d] = args.trim().split(' ').map((n) => Number(n) / 1000)
    if (command === 'M') path.moveTo(a, b)
    else if (command === 'L') path.lineTo(a, b)
    else if (command === 'Q') path.quadraticCurveTo(a, b, c, d)
  }
  return path.toShapes()
}

/** The three w's and the dot on the logo's screen, measured from the original artwork (100 pixels to a unit) */
const w = poly([[0, 0.52], [0.17, 0.52], [0.25, 0.2], [0.34, 0.52], [0.5, 0.52], [0.59, 0.2], [0.67, 0.52], [0.84, 0.52], [0.68, 0], [0.5, 0], [0.42, 0.28], [0.34, 0], [0.16, 0]])
const dot = poly(arc(0.1, 0.1, 0.1, 0, 345, 23))

const bevel = { bevelEnabled: true, bevelSegments: 2, curveSegments: 12 }
const solid = (shape: Shape | Shape[], depth: number, edge: number) => new ExtrudeGeometry(shape, { depth, bevelSize: edge, bevelThickness: edge, ...bevel })

export const webMark = () => [
  { x: -1.36, geometry: solid(w, 0.12, 0.012) },
  { x: -0.51, geometry: solid(w, 0.12, 0.012) },
  { x: 0.34, geometry: solid(w, 0.12, 0.012) },
  { x: 1.15, geometry: solid(dot, 0.12, 0.012) },
]

/** A word as separate letters, centred, so each one can move on its own. `size` is the em. */
export function word(text: string, size: number, depth: number) {
  const tracking = -0.012
  let x = 0
  const placed = [...text].map((c) => {
    const at = x
    x += glyphs[c][0] / 1000 + tracking
    return { c, at }
  })
  return placed.map(({ c, at }) => {
    const geometry = solid(letterShapes(glyphs[c][1]), depth / size, 0.008)
    geometry.scale(size, size, size)
    return { x: (at - x / 2) * size, geometry }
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
