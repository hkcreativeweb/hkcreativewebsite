'use client'

/* eslint-disable react-hooks/immutability -- three.js objects are changed in place on every frame by design; none of this is React state */

import { useEffect, useMemo, useRef, useState, type RefObject } from 'react'
import { Canvas, useFrame, useThree, type ThreeEvent } from '@react-three/fiber'
import { Environment, Lightformer, MeshReflectorMaterial, PerformanceMonitor, RoundedBox } from '@react-three/drei'
import * as THREE from 'three'
import { LANDSCAPE_FOV, LOGO, LOGO_SCALE, PORTRAIT_FOV, heroView, onHeroScreen } from './rig'
import { frameGeometry, webMark, word } from './shapes'
import { visitor } from './visitor'

// The site's own colours: ink for the night and violet from the logo
const NIGHT = '#0c0d1e'
const VIOLET = '#7b22c3'
const damp = THREE.MathUtils.damp
const smooth = THREE.MathUtils.smoothstep

/** The page sits on top of the scene. A click on real page content is never also a click on something behind it. */
const onPage = (e: ThreeEvent<MouseEvent | PointerEvent>) => !!(e.nativeEvent.target as Element | null)?.closest?.('a, button, input, select, textarea, label, summary, dialog, [data-solid]')
const useClick = (act: () => void) => useMemo(() => ({
  onClick: (e: ThreeEvent<MouseEvent>) => { if (!onPage(e) && e.delta < 8) { e.stopPropagation(); act() } },
  onPointerOver: (e: ThreeEvent<PointerEvent>) => { if (!onPage(e)) document.documentElement.style.cursor = 'pointer' },
  onPointerOut: () => { document.documentElement.style.cursor = '' },
}), [act])

function useMaterials() {
  return useMemo(() => ({
    steel: new THREE.MeshStandardMaterial({ color: '#807c9b', metalness: 1, roughness: 0.38 }),
    graphite: new THREE.MeshStandardMaterial({ color: '#15162f', metalness: 0.8, roughness: 0.36 }),
    violet: new THREE.MeshStandardMaterial({ color: VIOLET, emissive: VIOLET, emissiveIntensity: 0.5, metalness: 0.15, roughness: 0.35 }),
    // The logo must read at a glance, so its white parts glow instead of relying on reflections
    screen: new THREE.MeshBasicMaterial({ color: '#ffffff', toneMapped: false }),
    letter: new THREE.MeshStandardMaterial({ color: '#ffffff', emissive: '#ffffff', emissiveIntensity: 0.55, metalness: 0, roughness: 0.4 }),
    letterSoft: new THREE.MeshStandardMaterial({ color: '#cda6f3', emissive: '#b784ea', emissiveIntensity: 0.55, metalness: 0, roughness: 0.4 }),
  }), [])
}

type Materials = ReturnType<typeof useMaterials>

function CameraRig() {
  const camera = useThree((s) => s.camera) as THREE.PerspectiveCamera
  const size = useThree((s) => s.size)
  const aspect = size.width / size.height
  const view = useMemo(() => heroView(aspect), [aspect])
  const target = useMemo(() => new THREE.Vector3(), [])
  const drift = useRef({ x: 0, y: 0, away: 0 })

  useEffect(() => {
    camera.fov = aspect < 0.9 ? PORTRAIT_FOV : LANDSCAPE_FOV
    camera.updateProjectionMatrix()
  }, [camera, aspect])

  useFrame((_, dt) => {
    const d = drift.current
    d.x = damp(d.x, visitor.px, 2.5, dt)
    d.y = damp(d.y, visitor.py, 2.5, dt)
    // A small step towards the doorway as the opening scrolls away
    d.away = damp(d.away, visitor.away, 6, dt)
    camera.position.copy(view.from).addScaledVector(view.ahead, d.away * 2.5)
    target.copy(camera.position).addScaledVector(view.ahead, 10)
    camera.position.x += d.x * 0.5
    camera.position.y += d.y * 0.28
    camera.lookAt(target.x + d.x * 0.12, target.y + d.y * 0.06, target.z)
  })
  return null
}

function Lighting({ high }: { high: boolean }) {
  const target = useMemo(() => new THREE.Object3D(), [])
  const at = useThree((s) => heroView(s.size.width / s.size.height).from)
  target.position.set(at.x, at.y - 2, at.z - 10)
  return (
    <>
      <primitive object={target} />
      <directionalLight target={target} position={[at.x + 7, at.y + 12, at.z + 2]} intensity={2.2} color="#eef4ff" castShadow={high} shadow-mapSize={[1536, 1536]} shadow-bias={-0.0004} shadow-normalBias={0.04}>
        <orthographicCamera attach="shadow-camera" args={[-16, 16, 14, -14, 0.5, 48]} />
      </directionalLight>
      <pointLight position={[at.x - 6, at.y + 1, at.z - 9]} color="#9a4be0" intensity={34} distance={26} />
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
function Logo({ m }: { m: Materials }) {
  const body = useRef<THREE.Group>(null)
  const lid = useRef<THREE.Group>(null)
  const parts = useRef<(THREE.Mesh | null)[]>([])
  const clock = useRef(-0.35)
  const geometry = useMemo(() => ({
    lid: frameGeometry(3.98, 2.42, 0.16, 0.1, 0.12),
    web: webMark(),
    hk: word('HKCreative', 1.02, 0.12),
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
    b.rotation.x = damp(b.rotation.x, 0.2 - visitor.py * 0.16, 3, dt)
    b.position.y = Math.sin(state.clock.elapsedTime * 0.7) * 0.09
  })

  const geo = geometry
  // White and lilac faces, as in the header, with violet sides
  const faces = useMemo(() => [[m.letter, m.violet], [m.letterSoft, m.violet]], [m])
  return (
    <group position={LOGO} scale={LOGO_SCALE}>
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
        <group position={[0, -1.98, 1.2]}>
          {geo.hk.map((g, i) => <mesh key={i} ref={(el) => { parts.current[i + 4] = el }} userData={{ z: 0 }} geometry={g.geometry} position={[g.x, 0, 0]} material={faces[i < 2 ? 0 : 1]} castShadow />)}
        </group>
      </group>
    </group>
  )
}

function label(text: string) {
  const c = document.createElement('canvas')
  c.width = 512
  c.height = 176
  const g = c.getContext('2d')!
  g.beginPath()
  g.roundRect(5, 5, 502, 166, 40)
  g.fillStyle = 'rgba(19, 20, 43, 0.92)'
  g.fill()
  g.lineWidth = 3
  g.strokeStyle = 'rgba(205, 166, 243, 0.55)'
  g.stroke()
  g.fillStyle = '#ffffff'
  g.font = `600 60px ${getComputedStyle(document.querySelector('.hq')!).getPropertyValue('--font-heading') || 'sans-serif'}`
  g.textAlign = 'center'
  g.textBaseline = 'middle'
  g.fillText(text, 256, 92)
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
function Sign({ text, to, at, i }: { text: string; to: string; at: THREE.Vector3; i: number }) {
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
      <mesh><planeGeometry args={[1.75, 0.6]} /><meshBasicMaterial map={map} transparent toneMapped={false} /></mesh>
    </group>
  )
}

const PORTAL = 6

/** The way in: a row of lit frames leading to a bright lobby. It also makes the black robot on the page in front of it read clearly. */
function Doorway({ aspect }: { aspect: number }) {
  const tall = aspect < 0.9
  const at = useMemo(() => (tall ? new THREE.Vector3(3.4, 4.8, -10) : onHeroScreen(0.5, -0.3, 24, aspect)), [aspect, tall])
  // Turned to face the visitor, so the frames sit one inside the other
  const turn = useMemo(() => { const eye = onHeroScreen(0, 0, 0, aspect); return tall ? 0.1 : Math.atan2(eye.x - at.x, eye.z - at.z) }, [aspect, at, tall])
  const glow = useGlow()
  const kit = useMemo(() => ({
    frame: frameGeometry(8.4, 11, 0.16, 0.5, 0.45),
    strip: frameGeometry(8.02, 10.62, 0.03, 0.04, 0.4),
    steel: new THREE.MeshStandardMaterial({ color: '#2a2850', metalness: 0.85, roughness: 0.32 }),
    lights: Array.from({ length: PORTAL }, (_, i) => new THREE.MeshBasicMaterial({ color: new THREE.Color('#e9dcfb').lerp(new THREE.Color('#8a3fd0'), i / PORTAL), transparent: true, toneMapped: false })),
    lobby: new THREE.MeshBasicMaterial({ map: glow, transparent: true, opacity: 0.92, depthWrite: false, fog: false, toneMapped: false }),
  }), [glow])
  useFrame((s) => {
    // A slow wave of light runs inwards
    kit.lights.forEach((l, i) => { l.opacity = 0.62 + 0.38 * Math.sin(s.clock.elapsedTime * 1.1 - i * 0.9) })
  })
  return (
    <group position={at} rotation-y={turn}>
      <mesh position={[0, 0, -PORTAL * 3.2]} material={kit.lobby}><planeGeometry args={[13, 15]} /></mesh>
      {kit.lights.map((light, i) => (
        <group key={i} position={[0, 0, -i * 3.2]}>
          <mesh geometry={kit.frame} material={kit.steel} />
          <mesh geometry={kit.strip} material={light} position={[0, 0, 0.24]} />
        </group>
      ))}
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

/** Lets the floor show only its reflections. Lit normally, a floor this large catches the light at the horizon and turns grey. */
const polish = (material: THREE.Material | null) => {
  if (!material || material.userData.polished) return
  material.userData.polished = true
  const compile = material.onBeforeCompile.bind(material)
  material.onBeforeCompile = (shader, gl) => {
    compile(shader, gl)
    shader.fragmentShader = shader.fragmentShader.replace('#include <opaque_fragment>', 'outgoingLight = diffuseColor.rgb;\n#include <opaque_fragment>')
  }
}

function Floor({ high }: { high: boolean }) {
  return (
    <mesh rotation-x={-Math.PI / 2} position={[0, 0, -40]}>
      <planeGeometry args={[140, 200]} />
      {high
        ? <MeshReflectorMaterial ref={polish} resolution={512} mixBlur={1} blur={[160, 40]} mixStrength={0.55} roughness={1} depthScale={0.5} minDepthThreshold={0.4} maxDepthThreshold={1.4} color="#aaa2e2" mirror={0.96} />
        : <meshBasicMaterial color="#0b0c1b" />}
    </mesh>
  )
}

/** Fine dust that catches the light and gives the space its depth */
function Dust({ total }: { total: number }) {
  const glow = useGlow()
  const ref = useRef<THREE.Points>(null)
  const geometry = useMemo(() => {
    const at = (i: number, k: number) => { const v = Math.sin(i * 127.1 + k * 311.7) * 43758.5453; return v - Math.floor(v) }
    return new THREE.BufferGeometry().setFromPoints(Array.from({ length: total }, (_, i) => new THREE.Vector3((at(i, 1) - 0.5) * 26, 0.4 + at(i, 2) * 10, 14 - at(i, 3) * 36)))
  }, [total])
  useFrame((s) => { ref.current!.position.set(Math.sin(s.clock.elapsedTime * 0.12) * 0.5, Math.sin(s.clock.elapsedTime * 0.2) * 0.25, 0) })
  return <points ref={ref} geometry={geometry} frustumCulled={false}><pointsMaterial map={glow} size={0.09} transparent opacity={0.7} depthWrite={false} blending={THREE.AdditiveBlending} /></points>
}

/** Compiles everything once, then tells the page it can swap the still picture for the real thing */
function Ready({ onReady }: { onReady: () => void }) {
  const frames = useRef(0)
  useFrame(() => { if (++frames.current === 4) onReady() })
  return null
}

const signRow = [-0.78, -0.57, -0.36, -0.15]

function Entrance({ high }: { high: boolean }) {
  const m = useMaterials()
  const size = useThree((s) => s.size)
  const aspect = size.width / size.height
  const signs = useMemo(() => signRow.map((x) => onHeroScreen(x, -0.84, 6, aspect)), [aspect])
  return (
    <>
      <Logo m={m} />
      <Doorway aspect={aspect} />
      {aspect > 1.2 && size.height > 780 && places.map((p, i) => <Sign key={p.text} i={i} at={signs[i]} {...p} />)}
      <Floor high={high} />
      <Dust total={high ? 120 : 60} />
    </>
  )
}

export interface SceneProps {
  root: RefObject<HTMLElement | null>
  high: boolean
  paused: boolean
  onReady: () => void
  onLost: () => void
}

/** The opening of the homepage: the logo above a lit doorway, with the robot standing in front of it on the page */
export default function Scene({ root, high, paused, onReady, onLost }: SceneProps) {
  const [source] = useState(() => root.current!)
  const most = Math.min(typeof window === 'undefined' ? 1 : window.devicePixelRatio, high ? 1.75 : 1.5)
  const [dpr, setDpr] = useState(most)
  // React Three Fiber releases the graphics context when this is removed. That is not a failure.
  const alive = useRef(true)
  useEffect(() => { alive.current = true; return () => { alive.current = false } }, [])

  useEffect(() => {
    let from: number | null = null
    const move = (e: PointerEvent) => {
      if (e.pointerType === 'mouse') {
        visitor.px = (e.clientX / window.innerWidth) * 2 - 1
        visitor.py = 1 - (e.clientY / window.innerHeight) * 2
      } else if (from !== null) visitor.px = THREE.MathUtils.clamp((e.clientX - from) / 140, -1, 1)
    }
    const down = (e: PointerEvent) => { from = e.clientX }
    const up = (e: PointerEvent) => { from = null; if (e.pointerType !== 'mouse') visitor.px = 0 }
    const scroll = () => { visitor.away = Math.min(1, window.scrollY / window.innerHeight) }
    scroll()
    window.addEventListener('scroll', scroll, { passive: true })
    window.addEventListener('pointermove', move, { passive: true })
    window.addEventListener('pointerdown', down, { passive: true })
    window.addEventListener('pointerup', up)
    window.addEventListener('pointercancel', up)
    return () => {
      window.removeEventListener('scroll', scroll)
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
      camera={{ fov: LANDSCAPE_FOV, near: 0.1, far: 130, position: [0, 3, 30] }}
      gl={{ antialias: true, powerPreference: 'high-performance' }}
      eventSource={source}
      eventPrefix="client"
      onCreated={({ gl, setEvents }) => {
        gl.toneMappingExposure = 1.05
        gl.domElement.addEventListener('webglcontextlost', (e) => { e.preventDefault(); if (alive.current && gl.domElement.isConnected) onLost() })
        // The picture scrolls with the page, so pointer positions are measured from its own corner
        setEvents({
          compute: (event, state) => {
            const box = gl.domElement.getBoundingClientRect()
            state.pointer.set(((event.clientX - box.left) / box.width) * 2 - 1, 1 - ((event.clientY - box.top) / box.height) * 2)
            state.raycaster.setFromCamera(state.pointer, state.camera)
          },
        })
      }}
    >
      <color attach="background" args={[NIGHT]} />
      <fog attach="fog" args={[NIGHT, 14, 66]} />
      <PerformanceMonitor onDecline={() => setDpr((d) => Math.max(0.75, d - 0.25))} onIncline={() => setDpr((d) => Math.min(most, d + 0.25))} flipflops={3} />
      <CameraRig />
      <Lighting high={high} />
      <Entrance high={high} />
      <Ready onReady={onReady} />
    </Canvas>
  )
}
