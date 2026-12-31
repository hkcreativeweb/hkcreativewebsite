import { ExtrudeGeometry, Path, Shape, ShapePath } from 'three'

// The HK Creative logo and the doorway's frames, as real geometry. Nothing is downloaded.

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

/** The wordmark's letters: Unbounded Bold, the homepage's heading typeface (SIL Open Font License), with overlaps merged. Advance width and outline, 1000 units to the em. */
const glyphs: Record<string, [number, string]> = {
  H: [938, 'M70 750L277 750L277 473L660 473L660 750L868 750L868 0L660 0L660 289L277 289L277 0L70 0Z'],
  K: [870, 'M70 750L276 750L276 278L646 750L865 750L610 435L875 0L640 0L478 273L257 0L70 0Z'],
  C: [934, 'M455 766L502 765L542 762L583 756L621 748L655 737L692 722L728 703L760 683L791 657L817 632L839 605L858 576L874 545L887 511L897 474L903 437L902 436L695 436L687 465L674 492L658 516L638 536L613 553L585 567L551 578L518 584L481 587L445 586L416 582L383 574L353 562L328 548L307 531L289 511L274 489L265 470L256 444L251 421L248 394L247 365L250 336L256 306L265 281L274 262L289 239L302 224L318 210L339 196L361 185L385 176L407 170L439 165L464 163L496 164L523 166L546 170L573 177L594 185L615 196L632 208L648 222L660 236L671 252L681 271L689 291L695 314L903 314L898 283L890 250L880 220L866 190L851 164L831 136L814 116L791 93L768 74L741 55L710 37L682 23L653 12L619 2L583 -6L546 -12L502 -15L444 -15L396 -11L358 -5L315 5L276 19L238 36L203 57L169 82L138 110L113 139L92 170L74 203L59 240L48 278L40 321L37 364L38 408L44 453L53 493L66 529L84 567L107 603L134 636L166 666L198 690L238 714L275 731L315 745L358 755L404 762Z'],
  r: [553, 'M457 588L499 586L539 580L539 406L488 414L459 416L418 416L388 412L358 402L336 390L316 373L300 352L289 332L282 314L276 290L272 263L271 236L271 0L67 0L67 379L29 571L237 571L262 420L278 457L297 492L317 520L339 543L368 564L389 574L420 583Z'],
  e: [734, 'M361 588L400 587L436 584L472 577L502 568L530 556L559 539L585 520L609 498L631 471L651 442L667 412L679 381L689 347L697 310L701 271L703 227L253 226L264 207L279 190L295 176L316 162L339 152L364 144L391 138L418 135L457 134L488 136L522 140L553 146L592 156L626 167L659 182L688 197L688 67L648 43L610 25L573 12L528 -1L483 -9L437 -14L384 -16L343 -14L300 -8L260 2L223 15L187 32L155 51L125 75L101 99L80 125L61 155L46 189L36 228L31 267L31 309L35 346L45 383L59 418L77 448L100 477L129 505L163 530L198 549L234 565L277 577L317 584ZM371 444L349 441L328 436L308 428L290 417L273 402L261 387L250 369L243 350L513 350L503 374L492 393L478 409L461 422L442 433L420 440L397 443Z'],
  a: [826, 'M302 588L343 587L381 581L416 571L448 557L476 541L508 515L531 491L558 458L572 571L784 571L748 286L784 0L572 0L557 115L537 88L512 61L489 42L460 22L432 8L403 -3L369 -11L336 -15L305 -16L265 -12L232 -5L201 5L175 18L145 37L120 58L98 82L76 114L56 153L44 191L35 234L32 285L35 333L42 375L56 417L73 453L96 487L121 514L152 540L184 559L220 574L262 584ZM367 432L339 427L313 417L291 403L272 384L255 357L245 332L240 301L240 270L245 241L254 217L269 191L288 171L313 155L337 145L362 141L391 141L420 146L445 154L472 168L496 186L516 205L536 232L552 260L562 285L549 316L533 344L509 373L485 394L456 412L427 424L397 431Z'],
  t: [603, 'M210 725L326 725L326 571L566 571L566 420L326 420L326 245L328 223L331 205L336 189L341 179L348 169L357 160L369 153L382 148L401 143L423 141L453 140L483 142L506 146L530 151L555 159L576 167L576 13L546 4L513 -4L480 -10L446 -14L409 -16L370 -15L342 -13L310 -9L282 -2L257 6L234 17L213 29L196 42L180 57L165 74L151 97L141 118L133 141L127 169L123 196L122 224L122 420L6 420L6 509L122 556Z'],
  i: [317, 'M149 825L174 824L193 822L213 816L231 808L246 798L257 787L267 773L273 758L277 742L278 720L275 699L268 681L258 666L246 654L229 643L209 634L184 629L153 627L127 630L104 636L82 647L64 661L52 677L44 694L39 720L40 742L46 763L57 783L74 799L95 812L122 821ZM56 580L159 560L261 580L261 0L56 0Z'],
  v: [769, 'M1 571L227 571L387 182L550 571L768 571L501 0L268 0Z'],
}

function letterShapes(outline: string) {
  const path = new ShapePath()
  for (const [, command, args] of outline.matchAll(/([MLZ])([^MLZ]*)/g)) {
    const [a, b] = args.trim().split(' ').map((n) => Number(n) / 1000)
    if (command === 'M') path.moveTo(a, b)
    else if (command === 'L') path.lineTo(a, b)
  }
  return path.toShapes()
}

/** The three w's and the dot on the logo's screen, measured from the original artwork (100 pixels to a unit) */
const w = poly([[0, 0.52], [0.17, 0.52], [0.25, 0.2], [0.34, 0.52], [0.5, 0.52], [0.59, 0.2], [0.67, 0.52], [0.84, 0.52], [0.68, 0], [0.5, 0], [0.42, 0.28], [0.34, 0], [0.16, 0]])
const dot = poly(arc(0.1, 0.1, 0.1, 0, 345, 23))

const bevel = { bevelEnabled: true, bevelSegments: 2, curveSegments: 12 }
const solid = (shape: Shape | Shape[], depth: number, edge: number) => new ExtrudeGeometry(shape, { depth, bevelSize: edge, bevelThickness: edge, ...bevel })

// Drawn a little larger than on the artwork, so it can be read at a glance
const WEB = 1.12
export const webMark = () => [[-1.36, w], [-0.51, w], [0.34, w], [1.15, dot]].map(([x, shape]) => {
  const geometry = solid(shape as Shape, 0.06, 0.006)
  geometry.scale(WEB, WEB, 1)
  return { x: ((x as number) + 0.055) * WEB, geometry }
})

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
