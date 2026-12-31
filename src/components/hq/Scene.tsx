'use client'

/* eslint-disable react-hooks/immutability -- three.js objects are changed in place on every frame by design; none of this is React state */

import { Suspense, useEffect, useMemo, useRef, useState, type RefObject } from 'react'
import { Canvas, useFrame, useThree, type ThreeEvent } from '@react-three/fiber'
import { Environment, Lightformer, MeshReflectorMaterial, PerformanceMonitor, RoundedBox, useTexture } from '@react-three/drei'
import * as THREE from 'three'
import type { HallProject, HqService, ServiceShape } from '@/data/headquarters'
import { HQ, LANDSCAPE_FOV, PORTRAIT_FOV, SCREEN, atrium, followPage, onHeroScreen, rig, screenAt, summitAt } from './rig'
import { frameGeometry, gearGeometry, webMark, word } from './shapes'
import { visitor } from './visitor'

// The site's own colours: ink for the night, violet from the logo, teal as the second light
const NIGHT = '#0c0d1e'
const VIOLET = '#7b22c3'
const TEAL = '#159a9c'
const damp = THREE.MathUtils.damp
const smooth = THREE.MathUtils.smoothstep

export interface SceneProps {
  projects: HallProject[]
  services: HqService[]
  root: RefObject<HTMLElement | null>
  high: boolean
  paused: boolean
  onProject: (slug: string) => void
  onService: (i: number) => void
  onActive: (i: number) => void
  onReady: () => void
  onLost: () => void
}

/** The page sits on top of the scene. A click on real page content is never also a click on something behind it. */
const onPage = (e: ThreeEvent<MouseEvent | PointerEvent>) => !!(e.nativeEvent.target as Element | null)?.closest?.('a, button, input, select, textarea, label, summary, dialog, [data-solid]')
const useClick = (act: () => void) => useMemo(() => ({
  onClick: (e: ThreeEvent<MouseEvent>) => { if (!onPage(e) && e.delta < 8) { e.stopPropagation(); act() } },
  onPointerOver: (e: ThreeEvent<PointerEvent>) => { if (!onPage(e)) document.documentElement.style.cursor = 'pointer' },
  onPointerOut: () => { document.documentElement.style.cursor = '' },
}), [act])

/* Materials are shared, so the whole building is drawn with a handful of them */
function useMaterials() {
  return useMemo(() => ({
    silver: new THREE.MeshStandardMaterial({ color: '#d2cfdf', metalness: 1, roughness: 0.24 }),
    steel: new THREE.MeshStandardMaterial({ color: '#807c9b', metalness: 1, roughness: 0.38 }),
    graphite: new THREE.MeshStandardMaterial({ color: '#1d1f40', metalness: 0.75, roughness: 0.42 }),
    glass: new THREE.MeshPhysicalMaterial({ color: '#d6c4f5', metalness: 0.1, roughness: 0.06, transparent: true, opacity: 0.16, clearcoat: 1, side: THREE.DoubleSide, depthWrite: false, envMapIntensity: 1.6 }),
    light: new THREE.MeshBasicMaterial({ color: '#e9dcfb', toneMapped: false }),
    violet: new THREE.MeshStandardMaterial({ color: VIOLET, emissive: VIOLET, emissiveIntensity: 0.5, metalness: 0.15, roughness: 0.35 }),
    teal: new THREE.MeshStandardMaterial({ color: '#1fb0b2', emissive: TEAL, emissiveIntensity: 0.45, metalness: 0.15, roughness: 0.35 }),
    // The logo must read at a glance, so its white parts glow instead of relying on reflections
    screen: new THREE.MeshBasicMaterial({ color: '#ffffff', toneMapped: false }),
    letter: new THREE.MeshStandardMaterial({ color: '#ffffff', emissive: '#ffffff', emissiveIntensity: 0.5, metalness: 0, roughness: 0.4 }),
  }), [])
}
type Materials = ReturnType<typeof useMaterials>

function CameraRig() {
  const camera = useThree((s) => s.camera) as THREE.PerspectiveCamera
  const size = useThree((s) => s.size)
  const target = useMemo(() => new THREE.Vector3(), [])
  const drift = useRef({ x: 0, y: 0, pan: 0 })

  useEffect(() => {
    camera.fov = size.width / size.height < 0.9 ? PORTRAIT_FOV : LANDSCAPE_FOV
    camera.updateProjectionMatrix()
  }, [camera, size])

  useFrame((_, dt) => {
    const d = drift.current
    d.x = damp(d.x, visitor.px, 2.5, dt)
    d.y = damp(d.y, visitor.py, 2.5, dt)
    camera.position.set(rig.x + d.x * 0.5, rig.y + d.y * 0.28, rig.z)
    // Beside an open service panel, slide the view across so the chosen object stays in sight
    const pan = visitor.service !== null && size.width >= 1024 ? 0.41 : 0
    d.pan = damp(d.pan, pan, 5, dt)
    if (d.pan > 0.001) camera.setViewOffset(size.width, size.height, d.pan * size.width, 0, size.width, size.height)
    else if (camera.view?.enabled) camera.clearViewOffset()
    camera.lookAt(target.set(rig.tx + d.x * 0.12, rig.ty + d.y * 0.06, rig.tz))
  })
  return null
}

/** Light follows the visitor through the building and warms from night to first light on the way up */
function Lighting({ high }: { high: boolean }) {
  const key = useRef<THREE.DirectionalLight>(null)
  const fill = useRef<THREE.PointLight>(null)
  const scene = useThree((s) => s.scene)
  const colours = useMemo(() => ({ night: new THREE.Color(NIGHT), dawn: new THREE.Color('#251a45'), now: new THREE.Color(NIGHT) }), [])
  useFrame(() => {
    const k = key.current!
    k.position.set(rig.x + 7, rig.y + 12, rig.z + 2)
    k.target.position.set(rig.x, rig.y - 2, rig.z - 10)
    k.target.updateMatrixWorld()
    k.intensity = 2.2 + rig.dawn * 1.4
    fill.current!.position.set(rig.x - 6, rig.y + 1, rig.z - 9)
    colours.now.lerpColors(colours.night, colours.dawn, rig.dawn)
    ;(scene.fog as THREE.Fog).color.copy(colours.now)
    ;(scene.background as THREE.Color).copy(colours.now)
  })
  return (
    <>
      <directionalLight ref={key} color="#eef4ff" castShadow={high} shadow-mapSize={[1536, 1536]} shadow-bias={-0.0004} shadow-normalBias={0.04}>
        <orthographicCamera attach="shadow-camera" args={[-16, 16, 14, -14, 0.5, 48]} />
      </directionalLight>
      <pointLight ref={fill} color="#9a4be0" intensity={34} distance={26} />
      <Environment resolution={high ? 256 : 128} frames={1}>
        <color attach="background" args={['#221f40']} />
        {/* Softboxes, as in a product photograph: one overhead, two at the sides, one low violet strip */}
        <Lightformer form="rect" intensity={7} color="#f4f7ff" position={[0, 7, -3]} target={[0, 0, 0]} scale={[16, 4, 1]} />
        <Lightformer form="rect" intensity={5} color="#e6eefc" position={[-8, 2, 5]} target={[0, 0, 0]} scale={[4, 9, 1]} />
        <Lightformer form="rect" intensity={3} color="#ffffff" position={[7, 4, 7]} target={[0, 0, 0]} scale={[3, 7, 1]} />
        <Lightformer form="rect" intensity={7} color="#8f3fe0" position={[9, -1, -2]} target={[0, 0, 0]} scale={[12, 1.2, 1]} />
        <Lightformer form="rect" intensity={1.6} color="#4fc4c4" position={[0, -5, 6]} target={[0, 0, 0]} scale={[14, 2, 1]} />
      </Environment>
    </>
  )
}

/** The laptop from the HK Creative logo. Its lid opens on arrival, then the letters land. Select it to play it again. */
function Logo({ m, position, scale = 1, arrive }: { m: Materials; position: THREE.Vector3; scale?: number; arrive?: boolean }) {
  const body = useRef<THREE.Group>(null)
  const lid = useRef<THREE.Group>(null)
  const parts = useRef<(THREE.Mesh | null)[]>([])
  const clock = useRef(arrive ? -0.35 : 10)
  const geometry = useMemo(() => ({
    lid: frameGeometry(3.98, 2.42, 0.16, 0.1, 0.12),
    web: webMark(),
    hk: word('HK CREATIVE WEB', 0.62, 0.12, 0.14),
  }), [])
  const click = useClick(useMemo(() => () => { if (clock.current > 1.5) clock.current = 0 }, []))

  useFrame((state, dt) => {
    const t = (clock.current += Math.min(dt, 0.05))
    const open = smooth(t, 0, 1.3)
    lid.current!.rotation.x = THREE.MathUtils.lerp(1.5, -0.13, open)
    parts.current.forEach((mesh, i) => {
      if (!mesh) return
      const k = smooth(t, 0.8 + i * 0.06, 1.5 + i * 0.06)
      mesh.position.z = THREE.MathUtils.lerp(2.4, mesh.userData.z, k)
      mesh.scale.setScalar(Math.max(0.001, k))
    })
    const b = body.current!
    b.rotation.y = damp(b.rotation.y, -0.2 + visitor.px * 0.38, 3, dt)
    b.rotation.x = damp(b.rotation.x, (arrive ? 0.2 : 0.08) - visitor.py * 0.16, 3, dt)
    b.position.y = Math.sin(state.clock.elapsedTime * 0.7) * 0.09
  })

  const geo = geometry
  // White faces with ink sides, so neighbouring letters stay apart
  const letter = useMemo(() => [m.letter, m.graphite], [m])
  return (
    <group position={position} scale={scale}>
      <group ref={body} {...click}>
        <group position={[0, -0.75, 0]}>
          <RoundedBox args={[4.89, 0.2, 2.7]} radius={0.08} smoothness={3} position={[0, 0, 1.2]} material={m.violet} castShadow />
          <mesh position={[0, 0.105, 1.05]} rotation-x={-Math.PI / 2} material={m.graphite}><planeGeometry args={[4.1, 1.25]} /></mesh>
          <mesh position={[0, 0.107, 2.15]} rotation-x={-Math.PI / 2} material={m.steel}><planeGeometry args={[1.2, 0.5]} /></mesh>
          <group ref={lid} position={[0, 0.1, -0.1]}>
            <group position={[0, 1.24, 0]}>
              <mesh geometry={geo.lid} material={m.violet} castShadow />
              <mesh position={[0, 0, -0.03]} material={m.screen}><boxGeometry args={[3.76, 2.2, 0.04]} /></mesh>
              {geo.web.map((g, i) => <mesh key={i} ref={(el) => { parts.current[i] = el }} userData={{ z: 0.02 }} geometry={g.geometry} position={[g.x, -0.12, 0.02]} material={m.violet} />)}
            </group>
          </group>
        </group>
        <group position={arrive ? [0, -1.85, 1.2] : [0, -1.6, 2.8]}>
          {geo.hk.map((g, i) => <mesh key={i} ref={(el) => { parts.current[i + 4] = el }} userData={{ z: 0 }} geometry={g.geometry} position={[g.x, 0, 0]} material={letter} castShadow />)}
        </group>
      </group>
    </group>
  )
}

function label(text: string) {
  const c = document.createElement('canvas')
  c.width = 512
  c.height = 160
  const g = c.getContext('2d')!
  g.fillStyle = '#ffffff'
  g.font = `600 66px ${getComputedStyle(document.querySelector('.hq')!).getPropertyValue('--font-heading') || 'sans-serif'}`
  g.textAlign = 'center'
  g.textBaseline = 'middle'
  g.fillText(text, 256, 84)
  const t = new THREE.CanvasTexture(c)
  t.colorSpace = THREE.SRGBColorSpace
  t.anisotropy = 4
  return t
}

const places = [
  { text: 'Work', to: '#work' },
  { text: 'Services', to: '#services' },
  { text: 'Process', to: '#process' },
  { text: 'Contact', to: '#contact' },
]

/** Floating glass signs in front of the building. They repeat links the page already has. */
function Sign({ m, text, to, at, i }: { m: Materials; text: string; to: string; at: THREE.Vector3; i: number }) {
  const ref = useRef<THREE.Group>(null)
  const near = useRef(false)
  const map = useMemo(() => label(text), [text])
  const click = useClick(useMemo(() => () => document.querySelector(to)?.scrollIntoView({ behavior: 'smooth' }), [to]))
  useFrame((s, dt) => {
    const g = ref.current!
    g.position.y = at.y + Math.sin(s.clock.elapsedTime * 0.6 + i * 1.7) * 0.06
    g.position.z = damp(g.position.z, at.z + (near.current ? 0.3 : 0), 6, dt)
    g.rotation.y = damp(g.rotation.y, (0.42 - i * 0.06) * (near.current ? 0.2 : 1) + visitor.px * 0.12, 5, dt)
  })
  return (
    <group ref={ref} position={at} scale={0.35} onClick={click.onClick} onPointerOver={(e) => { near.current = !onPage(e); click.onPointerOver(e) }} onPointerOut={() => { near.current = false; click.onPointerOut() }}>
      <RoundedBox args={[1.75, 0.62, 0.07]} radius={0.035} smoothness={2} material={m.glass} />
      <mesh position={[0, -0.33, 0]} material={m.light}><boxGeometry args={[1.2, 0.012, 0.03]} /></mesh>
      <mesh position={[0, 0, 0.05]}><planeGeometry args={[1.7, 0.53]} /><meshBasicMaterial map={map} transparent toneMapped={false} /></mesh>
    </group>
  )
}

/** Light from the lobby, so the black robot standing on the page in front of it reads clearly */
function Doorway({ m, aspect }: { m: Materials; aspect: number }) {
  const tall = aspect < 0.9
  const at = useMemo(() => (tall ? HQ.door : onHeroScreen(0.56, -0.3, 24, aspect)), [aspect, tall])
  const glow = useGlow()
  const frame = useMemo(() => frameGeometry(8.4, 11, 0.3, 0.5, 0.2), [])
  const door = useRef<THREE.Group>(null)
  const light = useRef<THREE.MeshBasicMaterial>(null)
  useFrame(() => {
    // Slides out of the way as you go in
    const gone = smooth(rig.open, tall ? 0.7 : 0.05, 0.98)
    door.current!.position.x = at.x + gone * 22
    light.current!.opacity = 1 - gone
  })
  return (
    <group ref={door} position={at}>
      <mesh position={[0, 0, -0.4]}><planeGeometry args={[17, 17]} /><meshBasicMaterial ref={light} map={glow} transparent depthWrite={false} fog={false} toneMapped={false} /></mesh>
      <mesh geometry={frame} material={m.steel} />
    </group>
  )
}

/** A soft pool of light */
function useGlow() {
  return useMemo(() => {
    const c = document.createElement('canvas')
    c.width = c.height = 256
    const g = c.getContext('2d')!
    const r = g.createRadialGradient(128, 128, 0, 128, 128, 128)
    r.addColorStop(0, 'rgba(243,236,251,0.95)')
    r.addColorStop(0.35, 'rgba(168,110,226,0.6)')
    r.addColorStop(0.7, 'rgba(110,40,180,0.2)')
    r.addColorStop(1, 'rgba(60,20,110,0)')
    g.fillStyle = r
    g.fillRect(0, 0, 256, 256)
    const t = new THREE.CanvasTexture(c)
    t.colorSpace = THREE.SRGBColorSpace
    return t
  }, [])
}

const floors = [
  { y: 9.2, w: 17, d: 13, x: 0, turn: 0 },
  { y: 12.2, w: 12, d: 10, x: 2.4, turn: 0.16 },
  { y: 15.2, w: 15, d: 9, x: -1.4, turn: -0.12 },
  { y: 18, w: 9, d: 8, x: 1, turn: 0.26 },
]

/** The headquarters from outside: floors that hang above the entrance and drift apart as you go in */
function Tower({ m }: { m: Materials }) {
  const refs = useRef<(THREE.Group | null)[]>([])
  const all = useRef<THREE.Group>(null)
  const mullions = useMemo(() => floors.map(({ w, d }) => {
    const step = 0.75
    const mesh = new THREE.InstancedMesh(new THREE.BoxGeometry(0.05, 2.1, 0.09), m.steel, 200)
    const o = new THREE.Object3D()
    let n = 0
    const add = (x: number, z: number) => { o.position.set(x, 0, z); o.updateMatrix(); mesh.setMatrixAt(n++, o.matrix) }
    for (let x = -w / 2 + 0.6; x <= w / 2 - 0.6; x += step) { add(x, d / 2 - 0.6); add(x, -d / 2 + 0.6) }
    for (let z = -d / 2 + 0.6; z <= d / 2 - 0.6; z += step) { add(-w / 2 + 0.6, z); add(w / 2 - 0.6, z) }
    mesh.count = n
    return mesh
  }), [m])
  useFrame((s, dt) => {
    all.current!.visible = rig.z > -26
    refs.current.forEach((g, i) => {
      if (!g) return
      const f = floors[i]
      g.position.y = f.y + rig.open * i * 1.5 + Math.sin(s.clock.elapsedTime * 0.35 + i) * 0.12
      g.rotation.y = damp(g.rotation.y, f.turn * (1 + rig.open * 3) + visitor.px * 0.03 * (i + 1), 2, dt)
    })
  })
  return (
    <group ref={all} position={HQ.tower}>
      {floors.map((f, i) => (
        <group key={f.y} ref={(el) => { refs.current[i] = el }} position={[f.x, f.y, 0]}>
          <mesh material={m.graphite} position={[0, -1.25, 0]} castShadow receiveShadow><boxGeometry args={[f.w, 0.34, f.d]} /></mesh>
          <mesh material={m.graphite} position={[0, 1.2, 0]}><boxGeometry args={[f.w - 0.5, 0.22, f.d - 0.5]} /></mesh>
          <mesh material={m.light} position={[0, -1.06, 0]}><boxGeometry args={[f.w - 1.6, 0.03, f.d - 1.6]} /></mesh>
          <mesh material={m.glass}><boxGeometry args={[f.w - 1.2, 2.1, f.d - 1.2]} /></mesh>
          <primitive object={mullions[i]} />
        </group>
      ))}
    </group>
  )
}

const RIB_GAP = 8.5

/** The hall. Frames ahead hang twisted in the dark and turn true as you reach them. */
function Hall({ m, count, high }: { m: Materials; count: number; high: boolean }) {
  const end = atrium(count).z + 14
  const total = Math.floor((-14 - end) / RIB_GAP)
  const [ribs, strips] = useMemo(() => {
    const make = (g: THREE.BufferGeometry, mat: THREE.Material) => {
      const mesh = new THREE.InstancedMesh(g, mat, total)
      mesh.frustumCulled = false
      return mesh
    }
    return [make(frameGeometry(17, 9, 0.42, 0.5, 0.3), m.graphite), make(frameGeometry(16.1, 8.1, 0.035, 0.05, 0.25), new THREE.MeshBasicMaterial({ color: '#a06fdb' }))]
  }, [m, total])
  const o = useMemo(() => new THREE.Object3D(), [])

  useFrame(() => {
    for (let i = 0; i < total; i++) {
      const z = -14 - i * RIB_GAP
      const ahead = rig.z - z
      const twist = smooth(ahead, 14, 80)
      o.position.set(0, 4.1 + twist * 0.8, z)
      o.rotation.set(0, 0, twist * 0.9)
      // Frames behind the camera are folded away
      o.scale.setScalar(ahead < -6 || ahead > 95 ? 0.0001 : 1 + twist * 0.12)
      o.updateMatrix()
      ribs.setMatrixAt(i, o.matrix)
      strips.setMatrixAt(i, o.matrix)
    }
    ribs.instanceMatrix.needsUpdate = true
    strips.instanceMatrix.needsUpdate = true
  })

  const length = 60 - end + 30
  return (
    <>
      <primitive object={ribs} />
      <primitive object={strips} />
      <mesh rotation-x={-Math.PI / 2} position={[0, 0, 60 - length / 2]} receiveShadow={high}>
        <planeGeometry args={[120, length]} />
        {high
          ? <MeshReflectorMaterial resolution={512} mixBlur={1} blur={[220, 60]} mixStrength={9} envMapIntensity={0.12} roughness={0.85} depthScale={0.6} minDepthThreshold={0.3} maxDepthThreshold={1.3} color="#12122a" metalness={1} mirror={0.75} />
          : <meshStandardMaterial color="#12122a" metalness={0.8} roughness={0.38} envMapIntensity={0.3} />}
      </mesh>
    </>
  )
}

const shotFor = (image: string, high: boolean) => ({
  wide: image.replace('-desktop-1600.webp', high ? '-desktop-1200.webp' : '-desktop-800.webp'),
  phone: image.replace('-desktop-1600.webp', '-mobile-390.webp'),
})

/** Shows the top of a screenshot, cropped to the screen's shape */
function fit(t: THREE.Texture, aspect: number) {
  const img = t.image as { width: number; height: number }
  const share = img.width / img.height / aspect
  t.colorSpace = THREE.SRGBColorSpace
  t.anisotropy = 8
  t.repeat.set(1, Math.min(1, share))
  t.offset.set(0, 1 - Math.min(1, share))
  t.needsUpdate = true
}

function Pictures({ image, high }: { image: string; high: boolean }) {
  const { wide, phone } = shotFor(image, high)
  const [a, b] = useTexture([wide, phone], (ts) => {
    fit(ts[0], SCREEN.w / SCREEN.h)
    fit(ts[1], 390 / 844)
  })
  return (
    <>
      <mesh position={[0, 0, 0.071]}><planeGeometry args={[SCREEN.w - 0.16, SCREEN.h - 0.16]} /><meshBasicMaterial map={a} toneMapped={false} /></mesh>
      <mesh position={[SCREEN.w / 2 - 0.35, -0.78, 0.735]}><planeGeometry args={[0.94, 2.03]} /><meshBasicMaterial map={b} toneMapped={false} /></mesh>
    </>
  )
}

/** One project on a floating display. It swings to face you as you approach. */
function ProjectScreen({ m, p, i, high, onOpen }: { m: Materials; p: HallProject; i: number; high: boolean; onOpen: (slug: string) => void }) {
  const { position, turn, side } = useMemo(() => screenAt(i), [i])
  const ref = useRef<THREE.Group>(null)
  const near = useRef(0)
  const [load, setLoad] = useState(false)
  const click = useClick(useMemo(() => () => onOpen(p.slug), [onOpen, p.slug]))

  useFrame((s, dt) => {
    const g = ref.current!
    const ahead = rig.z - position.z
    if (!load && ahead < 58) setLoad(true)
    g.visible = ahead < 40 && ahead > -4
    if (!g.visible) return
    const arrive = 1 - smooth(ahead, 17, 40)
    g.scale.setScalar(Math.max(0.001, 1 - smooth(ahead, 31, 40)))
    g.position.y = position.y + (1 - arrive) * 2.6 + Math.sin(s.clock.elapsedTime * 0.5 + i) * 0.05
    g.position.x = position.x + side * (1 - arrive) * 2.5
    g.rotation.y = turn + side * (1 - arrive) * 1.25 + visitor.px * 0.07
    g.rotation.x = -visitor.py * 0.04
    g.position.z = damp(g.position.z, position.z + near.current * 0.35, 6, dt)
  })

  return (
    <group ref={ref} position={position} rotation-y={turn} onClick={click.onClick} onPointerOver={(e) => { near.current = onPage(e) ? 0 : 1; click.onPointerOver(e) }} onPointerOut={() => { near.current = 0; click.onPointerOut() }}>
      <RoundedBox args={[SCREEN.w, SCREEN.h, 0.12]} radius={0.05} smoothness={2} material={m.graphite} castShadow />
      <mesh material={m.glass} position={[side * -0.35, 0.3, -0.55]}><boxGeometry args={[SCREEN.w * 1.08, SCREEN.h * 1.08, 0.05]} /></mesh>
      <mesh material={m.silver} position={[0, -SCREEN.h / 2 - 0.05, 0]}><boxGeometry args={[SCREEN.w * 0.6, 0.04, 0.16]} /></mesh>
      <RoundedBox args={[1.06, 2.15, 0.09]} radius={0.04} smoothness={2} material={m.graphite} position={[SCREEN.w / 2 - 0.35, -0.78, 0.68]} castShadow />
      {load && <Suspense fallback={null}><Pictures image={p.image} high={high} /></Suspense>}
    </group>
  )
}

function ServiceObject({ shape, m }: { shape: ServiceShape; m: Materials }) {
  const moving = useRef<THREE.Group>(null)
  const g = useMemo(() => ({
    frame: frameGeometry(1.7, 1.2, 0.05, 0.12, 0.08),
    big: gearGeometry(0.46, 12, 0.2),
    small: gearGeometry(0.29, 8, 0.2),
    nodes: Array.from({ length: 14 }, (_, i) => {
      const y = 1 - (i / 13) * 2
      const r = Math.sqrt(1 - y * y)
      return new THREE.Vector3(Math.cos(i * 2.4) * r, y, Math.sin(i * 2.4) * r).multiplyScalar(0.72)
    }),
  }), [])
  const links = useMemo(() => {
    const points: THREE.Vector3[] = []
    g.nodes.forEach((a, i) => g.nodes.slice(i + 1).forEach((b) => { if (a.distanceTo(b) < 0.82) points.push(a, b) }))
    return new THREE.BufferGeometry().setFromPoints(points)
  }, [g])
  const edges = useMemo(() => new THREE.EdgesGeometry(new THREE.BoxGeometry(1.25, 1.25, 1.25)), [])

  useFrame((s) => {
    const t = s.clock.elapsedTime
    const kids = moving.current?.children
    if (!kids) return
    if (shape === 'gears') { kids[0].rotation.z = t * 0.5; kids[1].rotation.z = -t * 0.75 + 0.2 }
    if (shape === 'layers') kids.forEach((k, i) => { k.position.y = (i - 1.5) * (0.34 + Math.sin(t * 0.8) * 0.06) })
    if (shape === 'dial') kids[0].rotation.z = Math.sin(t * 0.6) * 1.2
    if (shape === 'cube') { kids[0].rotation.set(t * 0.35, t * 0.5, 0) }
    if (shape === 'steps') kids.forEach((k, i) => { k.scale.y = 0.35 + i * 0.32 + Math.sin(t * 1.1 - i * 0.6) * 0.07; k.position.y = -0.65 + k.scale.y / 2 })
    if (shape === 'parcel') kids[0].rotation.x = -0.45 - Math.sin(t * 0.9) * 0.3
  })

  switch (shape) {
    case 'browser': return (
      <group ref={moving}>
        <mesh geometry={g.frame} material={m.silver} castShadow />
        <mesh material={m.graphite}><boxGeometry args={[1.62, 1.12, 0.04]} /></mesh>
        <mesh material={m.steel} position={[0, 0.46, 0.05]}><boxGeometry args={[1.56, 0.12, 0.05]} /></mesh>
        <mesh material={m.violet} position={[-0.32, 0.12, 0.16]}><boxGeometry args={[0.8, 0.4, 0.06]} /></mesh>
        <mesh material={m.silver} position={[0.48, 0.12, 0.24]}><boxGeometry args={[0.5, 0.4, 0.06]} /></mesh>
        {[-0.5, 0, 0.5].map((x) => <mesh key={x} material={m.steel} position={[x, -0.32, 0.16]}><boxGeometry args={[0.42, 0.32, 0.06]} /></mesh>)}
      </group>
    )
    case 'parcel': return (
      <group>
        <mesh material={m.graphite} position={[0, -0.12, 0]} castShadow><boxGeometry args={[1.3, 0.85, 1]} /></mesh>
        <mesh material={m.teal} position={[0, -0.12, 0]}><boxGeometry args={[0.18, 0.87, 1.02]} /></mesh>
        <group ref={moving} position={[0, 0.33, -0.5]}>
          <group><mesh material={m.silver} position={[0, 0, 0.5]}><boxGeometry args={[1.34, 0.06, 1.04]} /></mesh></group>
        </group>
      </group>
    )
    case 'layers': return (
      <group ref={moving} rotation={[0.35, 0.6, 0]}>
        {[m.silver, m.teal, m.violet, m.graphite].map((mat, i) => <mesh key={i} material={mat} position={[0, (i - 1.5) * 0.34, 0]} castShadow><boxGeometry args={[1.35, 0.1, 1.35]} /></mesh>)}
      </group>
    )
    case 'network': return (
      <group>
        <lineSegments geometry={links}><lineBasicMaterial color="#cda6f3" transparent opacity={0.55} /></lineSegments>
        {g.nodes.map((n, i) => <mesh key={i} position={n} material={i % 5 ? m.silver : i % 2 ? m.teal : m.violet}><sphereGeometry args={[i % 5 ? 0.075 : 0.12, 16, 12]} /></mesh>)}
      </group>
    )
    case 'dial': return (
      <group>
        <mesh material={m.graphite} castShadow><torusGeometry args={[0.72, 0.09, 14, 56]} /></mesh>
        <mesh material={m.light}><torusGeometry args={[0.58, 0.014, 6, 56, Math.PI * 1.4]} /></mesh>
        <group ref={moving}>
          <group>
            <mesh material={m.silver} rotation-x={Math.PI / 2} castShadow><cylinderGeometry args={[0.42, 0.46, 0.3, 48]} /></mesh>
            <mesh material={m.violet} position={[0, 0.27, 0.17]}><boxGeometry args={[0.06, 0.2, 0.04]} /></mesh>
          </group>
        </group>
      </group>
    )
    case 'cube': return (
      <group>
        <lineSegments geometry={edges}><lineBasicMaterial color="#e9dcfb" /></lineSegments>
        <mesh material={m.glass}><boxGeometry args={[1.25, 1.25, 1.25]} /></mesh>
        <group ref={moving}><mesh material={m.silver} castShadow><octahedronGeometry args={[0.44]} /></mesh></group>
      </group>
    )
    case 'steps': return (
      <group ref={moving}>
        {[m.graphite, m.steel, m.teal, m.violet].map((mat, i) => <mesh key={i} material={mat} position={[(i - 1.5) * 0.42, 0, 0]} castShadow><boxGeometry args={[0.36, 1, 0.5]} /></mesh>)}
      </group>
    )
    case 'gears': return (
      <group ref={moving}>
        <mesh geometry={g.big} material={m.silver} position={[-0.3, -0.12, 0]} castShadow />
        <mesh geometry={g.small} material={m.teal} position={[0.5, 0.34, 0]} castShadow />
      </group>
    )
  }
}

/** Eight objects on a turning ring. The nearest one is the service named on the page. */
function Services({ m, services, count, onOpen, onActive }: { m: Materials; services: HqService[]; count: number; onOpen: (i: number) => void; onActive: (i: number) => void }) {
  const centre = useMemo(() => atrium(count), [count])
  const ring = useRef<THREE.Group>(null)
  const items = useRef<(THREE.Group | null)[]>([])
  const shown = useRef(0)
  const last = useRef(-1)
  const each = (Math.PI * 2) / services.length
  const R = 4.3

  useFrame((s, dt) => {
    const root = ring.current!.parent!
    root.visible = rig.z - centre.z < 80
    if (!root.visible) return
    const want = visitor.service ?? rig.ring
    shown.current = damp(shown.current, want, 5, dt)
    ring.current!.rotation.y = -shown.current * each
    const at = Math.round(rig.ring)
    if (at !== last.current) { last.current = at; onActive(at) }
    items.current.forEach((g, i) => {
      if (!g) return
      const near = Math.max(0, 1 - Math.abs(shown.current - i))
      const chosen = visitor.service === i ? 1 : 0
      g.scale.setScalar(damp(g.scale.x, 0.78 + near * 0.5 + chosen * 0.35, 6, dt))
      g.position.y = 0.4 + near * 0.35 + Math.sin(s.clock.elapsedTime * 0.8 + i) * 0.05
      const face = shown.current * each - i * each
      g.rotation.y = i * each + face * (near > 0 ? 1 : 0) + (chosen ? visitor.spin + Math.sin(s.clock.elapsedTime * 0.4) * 0.4 : -0.35 * near + s.clock.elapsedTime * 0.15 * (1 - near))
    })
  })

  return (
    <group position={centre}>
      <mesh material={m.graphite} position={[0, -1.1, 0]} receiveShadow><cylinderGeometry args={[6, 6.3, 0.3, 72]} /></mesh>
      <mesh material={m.light} position={[0, -0.94, 0]} rotation-x={Math.PI / 2}><torusGeometry args={[5.6, 0.018, 6, 96]} /></mesh>
      <mesh material={m.graphite} position={[0, 1.9, 0]}><cylinderGeometry args={[1.1, 1.1, 6, 40]} /></mesh>
      <mesh material={m.steel} position={[0, 4.6, 0]} rotation-x={Math.PI / 2}><torusGeometry args={[5.4, 0.12, 10, 96]} /></mesh>
      <group ref={ring}>
        {services.map((s, i) => <Pedestal key={s.id} m={m} angle={i * each} radius={R} shape={s.shape} i={i} onOpen={onOpen} hold={(el) => { items.current[i] = el }} />)}
      </group>
    </group>
  )
}

function Pedestal({ m, angle, radius, shape, i, onOpen, hold }: { m: Materials; angle: number; radius: number; shape: ServiceShape; i: number; onOpen: (i: number) => void; hold: (el: THREE.Group | null) => void }) {
  const click = useClick(useMemo(() => () => onOpen(i), [onOpen, i]))
  return (
    <group position={[Math.sin(angle) * radius, 0, Math.cos(angle) * radius]} {...click}>
      <mesh material={m.steel} position={[0, -0.82, 0]}><cylinderGeometry args={[0.72, 0.78, 0.16, 40]} /></mesh>
      <group ref={hold}><ServiceObject shape={shape} m={m} /></group>
      {/* A generous, invisible target for fingers */}
      <mesh visible={false}><boxGeometry args={[2, 2.4, 2]} /></mesh>
    </group>
  )
}

/** The way up: glass floors that part around the shaft as you climb towards first light */
function Shaft({ m, count }: { m: Materials; count: number }) {
  const base = useMemo(() => atrium(count), [count])
  const refs = useRef<(THREE.Group | null)[]>([])
  const all = useRef<THREE.Group>(null)
  const levels = useMemo(() => Array.from({ length: 9 }, (_, i) => ({ y: 9 + i * 4, w: 9 + ((i * 5) % 4) * 1.4, side: i % 2 ? 1 : -1 })), [])
  useFrame((s, dt) => {
    all.current!.visible = rig.z - base.z < 60
    if (!all.current!.visible) return
    refs.current.forEach((g, i) => {
      if (!g) return
      const near = 1 - smooth(Math.abs(rig.y - base.y - levels[i].y), 0, 14)
      g.rotation.y = damp(g.rotation.y, i * 0.42 + near * levels[i].side * 0.9, 2, dt)
      g.position.x = damp(g.position.x, near * levels[i].side * -2.2, 2, dt)
      g.position.y = levels[i].y + Math.sin(s.clock.elapsedTime * 0.4 + i) * 0.1
    })
  })
  return (
    <group ref={all} position={base}>
      {levels.map((l, i) => (
        <group key={l.y} ref={(el) => { refs.current[i] = el }} position={[0, l.y, 0]}>
          <mesh material={i % 3 ? m.glass : m.graphite}><boxGeometry args={[l.w, 0.16, l.w * 0.62]} /></mesh>
          <mesh material={m.steel} position={[0, 0, (l.w * 0.62) / 2]}><boxGeometry args={[l.w, 0.2, 0.06]} /></mesh>
          <mesh material={m.light} position={[0, -0.11, (l.w * 0.62) / 2 - 0.1]}><boxGeometry args={[l.w * 0.7, 0.02, 0.03]} /></mesh>
        </group>
      ))}
    </group>
  )
}

/** Small polished pieces hanging in the space. Scrolling stirs them. */
function Pieces({ m, count, total }: { m: Materials; count: number; total: number }) {
  const end = atrium(count).z
  const spin = useRef(0)
  const lastZ = useRef(rig.z)
  const [mesh, seeds] = useMemo(() => {
    const at = (i: number, k: number) => { const v = Math.sin(i * 127.1 + k * 311.7) * 43758.5453; return v - Math.floor(v) }
    const inst = new THREE.InstancedMesh(new THREE.OctahedronGeometry(0.16), m.silver, total)
    inst.frustumCulled = false
    return [inst, Array.from({ length: total }, (_, i) => ({
      x: (at(i, 1) > 0.5 ? 1 : -1) * (5.5 + at(i, 2) * 5), y: 1 + at(i, 3) * 7, z: 8 + (end - 8) * at(i, 4), s: 0.4 + at(i, 5) * 1.1, r: at(i, 6) * 6,
    }))]
  }, [m, end, total])
  const o = useMemo(() => new THREE.Object3D(), [])
  useFrame((s, dt) => {
    spin.current += dt * 0.25 + Math.min(0.3, Math.abs(rig.z - lastZ.current) * 0.05)
    lastZ.current = rig.z
    seeds.forEach((p, i) => {
      o.position.set(p.x, p.y + Math.sin(s.clock.elapsedTime * 0.5 + p.r) * 0.2, p.z)
      o.rotation.set(spin.current + p.r, spin.current * 0.7 + p.r, 0)
      o.scale.setScalar(p.s)
      o.updateMatrix()
      mesh.setMatrixAt(i, o.matrix)
    })
    mesh.instanceMatrix.needsUpdate = true
  })
  return <primitive object={mesh} />
}

/** Compiles everything once, then tells the page it can swap the still picture for the real thing */
function Ready({ onReady }: { onReady: () => void }) {
  const frames = useRef(0)
  useFrame(() => { if (++frames.current === 4) onReady() })
  return null
}

export default function Scene({ projects, services, root, high, paused, onProject, onService, onActive, onReady, onLost }: SceneProps) {
  const [source] = useState(() => root.current!)
  const most = Math.min(typeof window === 'undefined' ? 1 : window.devicePixelRatio, high ? 1.75 : 1.5)
  const [dpr, setDpr] = useState(most)
  // React Three Fiber releases the graphics context when this is removed. That is not a failure.
  const alive = useRef(true)
  useEffect(() => { alive.current = true; return () => { alive.current = false } }, [])
  const portrait = typeof window !== 'undefined' && window.innerWidth / window.innerHeight < 0.9

  useEffect(() => followPage(source, projects.length), [source, projects.length])

  useEffect(() => {
    let from: number | null = null
    const move = (e: PointerEvent) => {
      if (e.pointerType === 'mouse') {
        visitor.px = (e.clientX / window.innerWidth) * 2 - 1
        visitor.py = 1 - (e.clientY / window.innerHeight) * 2
      } else if (from !== null) visitor.px = THREE.MathUtils.clamp((e.clientX - from) / 140, -1, 1)
      if (from !== null && visitor.service !== null) visitor.spin += e.movementX * 0.012
    }
    const down = (e: PointerEvent) => { from = e.clientX }
    const up = (e: PointerEvent) => { from = null; if (e.pointerType !== 'mouse') visitor.px = 0 }
    window.addEventListener('pointermove', move, { passive: true })
    window.addEventListener('pointerdown', down, { passive: true })
    window.addEventListener('pointerup', up)
    window.addEventListener('pointercancel', up)
    return () => {
      window.removeEventListener('pointermove', move)
      window.removeEventListener('pointerdown', down)
      window.removeEventListener('pointerup', up)
      window.removeEventListener('pointercancel', up)
      document.documentElement.style.cursor = ''
    }
  }, [])

  return (
    <Canvas
      aria-hidden="true"
      frameloop={paused ? 'never' : 'always'}
      dpr={dpr}
      shadows={high}
      camera={{ fov: portrait ? PORTRAIT_FOV : LANDSCAPE_FOV, near: 0.1, far: 130, position: [0, 3, 30] }}
      gl={{ antialias: true, powerPreference: 'high-performance' }}
      eventSource={source}
      eventPrefix="client"
      onCreated={({ gl }) => {
        gl.toneMappingExposure = 1.05
        gl.domElement.addEventListener('webglcontextlost', (e) => { e.preventDefault(); if (alive.current && gl.domElement.isConnected) onLost() })
      }}
    >
      <color attach="background" args={[NIGHT]} />
      <fog attach="fog" args={[NIGHT, 16, 74]} />
      <PerformanceMonitor onDecline={() => setDpr((d) => Math.max(0.75, d - 0.25))} onIncline={() => setDpr((d) => Math.min(most, d + 0.25))} flipflops={3} />
      <CameraRig />
      <Lighting high={high} />
      <World projects={projects} services={services} high={high} portrait={portrait} onProject={onProject} onService={onService} onActive={onActive} />
      <Ready onReady={onReady} />
    </Canvas>
  )
}

const signRow = [-0.78, -0.57, -0.36, -0.15]

function World({ projects, services, high, portrait, onProject, onService, onActive }: Pick<SceneProps, 'projects' | 'services' | 'high' | 'onProject' | 'onService' | 'onActive'> & { portrait: boolean }) {
  const m = useMaterials()
  const count = projects.length
  const size = useThree((s) => s.size)
  const aspect = size.width / size.height
  const signs = useMemo(() => signRow.map((x) => onHeroScreen(x, -0.84, 6, aspect)), [aspect])
  const summit = useMemo(() => summitAt(count), [count])
  const entrance = useRef<THREE.Group>(null)
  const top = useRef<THREE.Group>(null)
  const glow = useGlow()
  const sign = useRef<THREE.Group>(null)
  useFrame(() => {
    // The sign lifts away as you walk in under it
    sign.current!.position.y = smooth(rig.open, 0, 1) * 14
    entrance.current!.visible = rig.z > -6
    top.current!.visible = rig.y > summit.y - 24
  })
  return (
    <>
      <group ref={entrance}>
        <group ref={sign}><Logo m={m} position={HQ.logo} scale={HQ.logoScale} arrive /></group>
        <Doorway m={m} aspect={aspect} />
        {!portrait && aspect > 1.2 && size.height > 780 && places.map((p, i) => <Sign key={p.text} m={m} i={i} at={signs[i]} {...p} />)}
      </group>
      <Tower m={m} />
      <Hall m={m} count={count} high={high} />
      {projects.map((p, i) => <ProjectScreen key={p.slug} m={m} p={p} i={i} high={high} onOpen={onProject} />)}
      <Services m={m} services={services} count={count} onOpen={onService} onActive={onActive} />
      <Shaft m={m} count={count} />
      <Pieces m={m} count={count} total={high ? 70 : 34} />
      <group ref={top}>
        <Logo m={m} position={summit} />
        <mesh position={[summit.x + 4, summit.y - 4, summit.z - 22]}><planeGeometry args={[90, 52]} /><meshBasicMaterial map={glow} transparent opacity={0.4} depthWrite={false} fog={false} toneMapped={false} /></mesh>
      </group>
    </>
  )
}
