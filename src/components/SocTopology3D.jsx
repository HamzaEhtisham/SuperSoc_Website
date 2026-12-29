import { useMemo, useRef, useLayoutEffect, useEffect, useState } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { Float } from '@react-three/drei/core/Float.js'
import * as THREE from 'three'
import { packetAt } from '../utils/topology'
import { site } from '../data/siteContent'
import RadarFallback from './RadarFallback'
import { SceneBoundary } from './TopologyDeck'
const { nodes } = site.topology
const tau = 2 * Math.PI
const cyan = '#38bdf8'
const floor = -1.55

function Ring({ r, width = 0.013, color = cyan, opacity = 0.33, y = 0, start = 0, angle = tau }) {
  return (
    <mesh rotation={[-Math.PI / 2, 0, 0]} position-y={y}>
      <ringGeometry args={[r - width, r, Math.max(16, Math.round(r * 27)), 1, start, angle]} />
      <meshBasicMaterial
        color={color}
        transparent
        opacity={opacity}
        side={THREE.DoubleSide}
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </mesh>
  )
}

function Plate() {
  const sweep = useRef(),
    ping = useRef()
  const ticks = useMemo(() => {
    const lines = []
    for (let i = 0; i < 240; i++) {
      const a = (i * tau) / 240
      for (const r of [i % 20 === 0 ? 1.1 : i % 5 ? 5.25 : 5.16, i % 5 ? 5.36 : 5.61])
        lines.push(Math.cos(a) * r, 0, Math.sin(a) * r)
    }
    return new Float32Array(lines)
  }, [])
  useFrame((_, delta) => {
    sweep.current.rotation.y -= Math.min(delta, 0.05) * 0.19
    const phase = (Math.abs(sweep.current.rotation.y) * 0.45) % 1
    ping.current.visible = phase < 0.12
    ping.current.scale.setScalar(0.1 + phase * 9)
    ping.current.material.opacity = Math.max(0, 0.85 - phase * 7)
  })
  return (
    <group position-y={floor}>
      {[1.3, 1.9, 2.4, 3, 3.84, 4.52, 4.85, 5.2, 5.5, 5.76].map((r, i) => (
        <Ring
          key={r}
          r={r}
          width={i % 3 ? 0.017 : 0.031}
          color={i % 3 ? cyan : '#64748b'}
          opacity={i % 2 ? 0.24 : 0.35}
        />
      ))}
      <lineSegments>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[ticks, 3]} />
        </bufferGeometry>
        <lineBasicMaterial color={cyan} transparent opacity={0.42} />
      </lineSegments>
      <group ref={sweep}>
        <Ring r={5.28} width={5.22} angle={0.81} opacity={0.065} />
        <Ring r={5.28} width={5.22} angle={0.42} opacity={0.075} />
        <Ring r={5.28} width={5.22} angle={0.009} opacity={0.5} />
      </group>
      <mesh
        ref={ping}
        position={[-3.58, 0.02, 3.12]}
        rotation={[-Math.PI / 2, 0, 0]}
        visible={false}
      >
        <ringGeometry args={[0.23, 0.26, 32]} />
        <meshBasicMaterial color="#ef4444" transparent depthWrite={false} />
      </mesh>
    </group>
  )
}

function Pod({ r, y, h, color = cyan }) {
  return (
    <group position-y={y}>
      <mesh>
        <cylinderGeometry args={[r, r * 0.96, h, 8]} />
        <meshStandardMaterial
          color="#0f172a"
          metalness={0.76}
          roughness={0.24}
          emissive="#081b38"
          flatShading
        />
      </mesh>
      <mesh position-y={h / 2 + 0.004}>
        <cylinderGeometry args={[r * 0.97, r, 0.023, 8]} />
        <meshBasicMaterial color={color} toneMapped={false} />
      </mesh>
      <mesh position-y={h / 2 + 0.022}>
        <cylinderGeometry args={[r * 0.93, r * 0.95, 0.024, 8]} />
        <meshStandardMaterial color="#123462" metalness={0.48} roughness={0.4} />
      </mesh>
    </group>
  )
}
function Glow({ color, size, y }) {
  const uniforms = useMemo(() => ({ tint: { value: new THREE.Color(color) } }), [color])
  return (
    <mesh position-y={y} rotation-x={-Math.asin(0.46)}>
      <planeGeometry args={[size, size]} />
      <shaderMaterial
        uniforms={uniforms}
        transparent
        depthWrite={false}
        blending={THREE.AdditiveBlending}
        vertexShader="varying vec2 coord; void main(){coord=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}"
        fragmentShader="varying vec2 coord; uniform vec3 tint; void main(){float falloff=max(0.,1.-2.*distance(coord,vec2(.5)));gl_FragColor=vec4(tint,.68*falloff*falloff);}"
      />
    </mesh>
  )
}
function Hub() {
  const orbit = useRef(),
    other = useRef(),
    gem = useRef()
  useFrame((_, dt) => {
    const d = Math.min(dt, 0.05)
    orbit.current.rotation.y += d * 0.35
    other.current.rotation.y -= d * 0.29
    gem.current.rotation.y += d * 0.16
  })
  return (
    <group position-y={floor}>
      <Ring r={2.06} width={0.026} opacity={0.85} />
      <Pod r={1.83} h={0.18} y={0.1} />
      <Pod r={1.64} h={0.18} y={0.34} color="#2563eb" />
      <Pod r={1.46} h={0.18} y={0.58} />
      <Ring r={1.17} width={0.066} y={0.73} opacity={0.95} />
      <Ring r={0.93} width={0.04} y={0.74} opacity={1} />
      <mesh position-y={0.7} scale={[1, 0.99, 1]}>
        <sphereGeometry args={[1.98, 12, 5, 0, tau, 0, Math.PI / 2]} />
        <meshBasicMaterial wireframe color={cyan} transparent opacity={0.22} depthWrite={false} />
      </mesh>
      <Glow color="#197bff" size={4.83} y={1.78} />
      <Float rotationIntensity={0} floatIntensity={0.48} speed={1.4}>
        <group position-y={1.79} ref={gem} scale={[0.85, 1.22, 0.85]}>
          <mesh rotation-y={0.32}>
            <octahedronGeometry />
            <meshStandardMaterial
              color={cyan}
              emissive="#2563eb"
              emissiveIntensity={0.82}
              metalness={0.27}
              roughness={0.25}
              flatShading
            />
          </mesh>
          <mesh rotation-y={0.32}>
            <octahedronGeometry args={[1.003]} />
            <meshBasicMaterial wireframe color="#caffff" toneMapped={false} />
          </mesh>
          <mesh rotation-y={0.95}>
            <octahedronGeometry args={[1.08]} />
            <meshBasicMaterial color="#66ccff" wireframe transparent opacity={0.68} />
          </mesh>
        </group>
      </Float>
      {[orbit, other].map((ref, i) => (
        <group key={i} position-y={1.44} rotation={[i ? -0.2 : 0.06, 0, i ? 0.26 : -0.23]}>
          <group ref={ref}>
            <Ring r={2.07} width={0.024} opacity={0.89} color={i ? '#388aff' : cyan} />
            <Ring r={2.09} width={0.05} angle={1.1} opacity={0.83} />
            <mesh position-x={2.05}>
              <sphereGeometry args={[0.042, 8, 6]} />
              <meshBasicMaterial color="#ebfaff" />
            </mesh>
          </group>
        </group>
      ))}
    </group>
  )
}
function Module({ node, index, highlight }) {
  const { x, z, height, color, flow } = node
  const packet = useRef(),
    crystal = useRef()
  const elapsed = useRef(index * 0.42)
  const curve = useMemo(
    () =>
      new THREE.CatmullRomCurve3([
        new THREE.Vector3(x, floor + height + 0.23, z),
        new THREE.Vector3(x * 0.62, floor + 1.08 + height * 0.3, z * 0.62),
        new THREE.Vector3(x * 0.31, floor + 1.21, z * 0.31),
        new THREE.Vector3(0, floor + 1.34, 0),
      ]),
    [x, z, height],
  )
  useFrame((_, dt) => {
    elapsed.current += Math.min(0.05, dt)
    const t = elapsed.current
    const amount = packetAt(flow, t)
    packet.current.visible = amount !== null
    if (flow === 'response') packet.current.material.color.set(t % 7 < 2.1 ? '#f59e0b' : '#10b981')
    if (amount !== null) curve.getPointAt(amount, packet.current.position)
    crystal.current.rotation.y = t * 0.64
  })
  return (
    <>
      <mesh>
        <tubeGeometry args={[curve, 36, highlight ? 0.034 : 0.014, 5, false]} />
        <meshBasicMaterial
          color={color}
          toneMapped={false}
          transparent
          opacity={highlight ? 1 : 0.8}
        />
      </mesh>
      <mesh ref={packet}>
        <sphereGeometry args={[0.061, 10, 8]} />
        <meshBasicMaterial color={flow === 'in' ? '#82f4ff' : color} toneMapped={false} />
      </mesh>
      <group position={[x, floor, z]}>
        <Ring r={0.73} width={0.023} color={color} opacity={highlight ? 1 : 0.6} />
        <mesh position-y={height / 2}>
          <cylinderGeometry args={[0.37, 0.37, height, 12]} />
          <meshBasicMaterial color={color} transparent opacity={0.14} />
        </mesh>
        <Pod r={0.56} y={height} h={0.13} color={color} />
        <Ring r={0.38} width={0.04} color={color} y={height + 0.135} opacity={1} />
        <Glow color={color} size={1.32} y={height + 0.44} />
        <group ref={crystal} position-y={height + 0.49} scale={highlight ? 1.26 : 1}>
          <mesh scale-y={1.24}>
            <octahedronGeometry args={[0.293]} />
            <meshStandardMaterial
              color={color}
              emissive={color}
              emissiveIntensity={0.54}
              flatShading
              toneMapped={false}
            />
          </mesh>
          <mesh scale-y={1.24}>
            <octahedronGeometry args={[0.296]} />
            <meshBasicMaterial color="#eeffff" transparent opacity={0.72} wireframe />
          </mesh>
        </group>
      </group>
    </>
  )
}
function AnalystStream() {
  const curve = useMemo(
    () =>
      new THREE.CatmullRomCurve3([
        new THREE.Vector3(3.91, -1.3, 2.91),
        new THREE.Vector3(4.48, -1.02, 3.7),
        new THREE.Vector3(5.27, -1.25, 4.45),
      ]),
    [],
  )
  return (
    <>
      <mesh>
        <tubeGeometry args={[curve, 20, 0.014, 4, false]} />
        <meshBasicMaterial color="#f59e0b" />
      </mesh>
      <mesh position={[5.27, -1.25, 4.45]}>
        <boxGeometry args={[0.37, 0.26, 0.04]} />
        <meshBasicMaterial color={cyan} wireframe />
      </mesh>
    </>
  )
}
function Model({ active, onLost }) {
  const group = useRef()
  const { camera, gl, size } = useThree()
  const clock = useRef(0)
  useLayoutEffect(() => {
    camera.zoom = Math.min(size.width / 12, size.height / 6.5)
    camera.updateProjectionMatrix()
  }, [camera, size])
  useEffect(() => {
    const canvas = gl.domElement
    canvas.addEventListener('webglcontextlost', onLost)
    return () => canvas.removeEventListener('webglcontextlost', onLost)
  }, [gl, onLost])
  useFrame(({ pointer }, dt) => {
    const d = Math.min(0.05, dt)
    clock.current += d
    const g = group.current
    g.rotation.y = THREE.MathUtils.damp(
      g.rotation.y,
      0.028 * Math.sin(clock.current * 0.26) + pointer.x * 0.049,
      3,
      d,
    )
    g.rotation.x = THREE.MathUtils.damp(g.rotation.x, Math.asin(0.46) - pointer.y * 0.046, 3, d)
  })
  return (
    <>
      <ambientLight intensity={1.3} />
      <directionalLight position={[-3, 6, 3]} color="#b4eeff" intensity={3.4} />
      <pointLight position={[0, 1, 1.2]} color="#258bff" intensity={22} distance={8} />
      <group ref={group} rotation-x={Math.asin(0.46)} position-y={-0.25}>
        <group position-y={-floor}>
          <Plate />
          <Hub />
          {nodes.map((node, i) => (
            <Module
              key={node.name}
              node={node}
              index={i}
              highlight={active === i || active === 7 || (active === 8 && node.flow === 'response')}
            />
          ))}
          <AnalystStream />
        </group>
      </group>
    </>
  )
}
const camera = { position: [0, 0, 15], near: 0.1, far: 40 }
export default function SocTopology3D({ active, moving }) {
  const [lost, setLost] = useState(false)
  const [ready, setReady] = useState(false)
  const onLost = useMemo(() => () => setLost(true), [])
  if (lost) return <RadarFallback active={active} />
  return (
    <SceneBoundary active={active}>
      {!ready && <RadarFallback active={active} />}
      <Canvas
        orthographic
        camera={camera}
        dpr={[1, 1.5]}
        frameloop={moving ? 'always' : 'demand'}
        gl={{ antialias: true, alpha: true, powerPreference: 'low-power' }}
        onCreated={() => setReady(true)}
      >
        <Model active={active} onLost={onLost} />
      </Canvas>
    </SceneBoundary>
  )
}
