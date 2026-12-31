import { MathUtils, Vector3 } from 'three'

export const PORTRAIT_FOV = 50
export const LANDSCAPE_FOV = 38
export const LOGO = new Vector3(3.4, 6.2, 4)
export const LOGO_SCALE = 0.62
export const TURN = 0.1

/** Where the camera stands so the logo hangs above the doorway, leaving room for the robot below it */
export function heroView(aspect: number) {
  const tall = aspect < 0.9
  const height = window.innerHeight
  const share = tall ? 0.52 : height < 870 ? 0.15 : 0.18
  const [x, y] = tall ? [0, 0.57] : [0.5, height < 500 ? 0.36 : 0.62]
  const v = Math.tan(MathUtils.degToRad((tall ? PORTRAIT_FOV : LANDSCAPE_FOV) / 2))
  const h = v * aspect
  const d = (5.4 * LOGO_SCALE) / (2 * h * share)
  const back = new Vector3(Math.sin(TURN), 0, Math.cos(TURN))
  const right = new Vector3(Math.cos(TURN), 0, -Math.sin(TURN))
  const from = LOGO.clone().addScaledVector(back, d).addScaledVector(right, -x * h * d)
  from.y -= y * v * d
  return { from, ahead: back.negate(), right, h, v }
}

/** Where something must be to appear at a place on the opening screen (-1 to 1 each way), `d` units from the camera */
export function onHeroScreen(nx: number, ny: number, d: number, aspect: number) {
  const { from, ahead, right, h, v } = heroView(aspect)
  const p = from.clone().addScaledVector(ahead, d).addScaledVector(right, nx * h * d)
  p.y += ny * v * d
  return p
}
