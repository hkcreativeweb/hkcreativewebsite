import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { MathUtils, Vector3 } from 'three'

/** Everything scrolling controls. GSAP writes to it and the scene reads it on every frame, so React never re-renders while scrolling. */
export const rig = { x: 0, y: 3, z: 30, tx: 0, ty: 3, tz: 0, ring: 0, open: 0, dawn: 0 }
type State = typeof rig


export const SCREEN = { w: 5.6, h: 3.5 }
export const PORTRAIT_FOV = 50
export const LANDSCAPE_FOV = 38
const GAP = 17
const TURN = 0.3

export const screenAt = (i: number) => {
  const side = i % 2 ? -1 : 1
  return { side, position: new Vector3(side * 4.4, 3.1, -42 - i * GAP), turn: -side * TURN }
}
export const atrium = (count: number) => new Vector3(0, 2.4, -42 - count * GAP - 26)
export const HQ = { logo: new Vector3(3.4, 6.2, 4), logoScale: 0.62, door: new Vector3(3.4, 4.8, -10), tower: new Vector3(5, 0, -20) }
export const summitAt = (count: number) => atrium(count).add(new Vector3(0, 46, 0))

/** A camera that looks straight at `point` along `turn`, holding it at a place on the screen (-1 to 1 each way) at a given share of its width. */
function frame(point: Vector3, turn: number, width: number, share: number, at: [number, number], fov: number, aspect: number) {
  const v = Math.tan(MathUtils.degToRad(fov / 2))
  const h = v * aspect
  const d = width / (2 * h * share)
  const n = new Vector3(Math.sin(turn), 0, Math.cos(turn))
  const right = new Vector3(Math.cos(turn), 0, -Math.sin(turn))
  const p = point.clone().addScaledVector(n, d).addScaledVector(right, -at[0] * h * d)
  p.y -= at[1] * v * d
  const t = p.clone().addScaledVector(n, -10)
  return { x: p.x, y: p.y, z: p.z, tx: t.x, ty: t.y, tz: t.z }
}

/** The opening view: the logo hangs over the entrance like a sign, leaving room for the robot below it */
const heroView = (aspect: number) => {
  const tall = aspect < 0.9
  const short = window.innerHeight < 870
  return frame(HQ.logo, 0.1, 5.4 * HQ.logoScale, tall ? 0.52 : 0.18, tall ? [0, 0.57] : [0.5, window.innerHeight < 500 ? 0.36 : short ? 0.56 : 0.62], tall ? PORTRAIT_FOV : LANDSCAPE_FOV, aspect)
}

/** Where something must be to appear at a place on the opening screen, `d` units from the camera */
export function onHeroScreen(nx: number, ny: number, d: number, aspect: number) {
  const v = heroView(aspect)
  const from = new Vector3(v.x, v.y, v.z)
  const ahead = new Vector3(v.tx, v.ty, v.tz).sub(from).normalize()
  const right = new Vector3(-ahead.z, 0, ahead.x)
  const half = Math.tan(MathUtils.degToRad((aspect < 0.9 ? PORTRAIT_FOV : LANDSCAPE_FOV) / 2))
  const p = from.addScaledVector(ahead, d).addScaledVector(right, nx * half * aspect * d)
  p.y += ny * half * d
  return p
}

function stateFor(name: string, count: number, aspect: number): Partial<State> {
  const tall = aspect < 0.9
  const fov = tall ? PORTRAIT_FOV : LANDSCAPE_FOV
  const look = (point: Vector3, turn: number, width: number, wide: [number, number, number], phone: [number, number, number]) => {
    const [share, x, y] = tall ? phone : wide
    return frame(point, turn, width, share, [x, y], fov, aspect)
  }
  if (name === 'hero') return { ...heroView(aspect), ring: 0, open: 0, dawn: 0 }
  if (name === 'door') return { ...frame(HQ.door, 0.1, 8.4, 1.05, [0, -0.1], fov, aspect), open: 0.7 }
  if (name === 'work') return { x: 0, y: 3.4, z: 0, tx: 0, ty: 3.6, tz: -40, open: 1 }
  if (name.startsWith('project-')) {
    const { position, turn, side } = screenAt(Number(name.slice(8)))
    return { ...look(position, turn, SCREEN.w, [0.46, side * 0.37, 0.02], [0.88, 0, 0.36]), open: 1, dawn: 0 }
  }
  const centre = atrium(count)
  if (name === 'services') return { ...look(centre, 0, 11, [0.56, 0.42, 0.02], [1.45, 0, 0.3]), ring: 0, dawn: 0.15 }
  if (name === 'services-end') return { ...stateFor('services', count, aspect), ring: 7 }
  if (name === 'rise') return { x: 9, y: centre.y + 15, z: centre.z + 17, tx: 0, ty: centre.y + 21, tz: centre.z, dawn: 0.45 }
  if (name === 'climb') return { x: -10, y: centre.y + 30, z: centre.z + 16, tx: 0, ty: centre.y + 37, tz: centre.z, dawn: 0.75 }
  return { ...look(summitAt(count), 0, 5.4, [0.19, -0.44, -0.42], [0.6, 0, 1.7]), dawn: 1 }
}

/** Ties the camera's route to where the page's sections really are, and rebuilds it whenever the page changes size. */
export function followPage(root: HTMLElement, count: number) {
  gsap.registerPlugin(ScrollTrigger)
  let timeline: gsap.core.Timeline | undefined
  let trigger: ScrollTrigger | undefined

  const build = () => {
    trigger?.kill()
    timeline?.kill()
    const view = window.innerHeight
    const aspect = window.innerWidth / view
    const max = Math.max(1, document.documentElement.scrollHeight - view)
    const stops: { at: number; state: Partial<State> }[] = []
    root.querySelectorAll<HTMLElement>('[data-stop]').forEach((el) => {
      const name = el.dataset.stop!
      const box = el.getBoundingClientRect()
      const top = box.top + window.scrollY
      const state = stateFor(name, count, aspect)
      if (name === 'hero') stops.push({ at: 0, state })
      // On phones the robot is further down the page than the logo, so the camera has to go and find it
      else if (name === 'door') { if (aspect < 0.9) stops.push({ at: view * 0.45, state }, { at: top + box.height / 2 - view / 2, state }) }
      else if (name === 'services') stops.push({ at: top, state }, { at: Math.max(top + 1, top + box.height - view), state: stateFor('services-end', count, aspect) })
      else {
        const middle = top + box.height / 2 - view / 2
        const hold = name.startsWith('project-') ? view * 0.14 : 0
        stops.push({ at: middle - hold, state })
        if (hold) stops.push({ at: middle + hold, state })
      }
    })
    stops.forEach((s) => { s.at = MathUtils.clamp(s.at, 0, max) })
    stops.sort((a, b) => a.at - b.at)
    timeline = gsap.timeline({ paused: true })
    timeline.set(rig, stops[0].state, 0)
    stops.slice(1).forEach((s, i) => {
      const from = stops[i].at
      timeline!.to(rig, { ...s.state, duration: Math.max(0.001, s.at - from), ease: s.state.ring === 7 ? 'none' : 'sine.inOut' }, from)
    })
    // Pad to the very end of the page so scroll distance and timeline agree
    timeline.set({}, {}, max)
    trigger = ScrollTrigger.create({ start: 0, end: max, scrub: 0.9, animation: timeline })
    timeline.progress(window.scrollY / max)
  }

  build()
  let timer = 0
  let size = `${root.offsetHeight} ${window.innerWidth}`
  const watch = new ResizeObserver(() => {
    const now = `${root.offsetHeight} ${window.innerWidth}`
    if (now === size) return
    size = now
    window.clearTimeout(timer)
    timer = window.setTimeout(build, 150)
  })
  watch.observe(root)
  return () => {
    watch.disconnect()
    window.clearTimeout(timer)
    trigger?.kill()
    timeline?.kill()
  }
}
