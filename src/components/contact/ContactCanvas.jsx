import React, { Suspense, useMemo, useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { ContactShadows, Float, Grid } from '@react-three/drei'

function usePrefersReducedMotion() {
  return useMemo(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return false
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches
  }, [])
}

function ToolingRig({ reduced }) {
  const group = useRef()
  const ring = useRef()
  const crystal = useRef()

  useFrame((_, delta) => {
    if (reduced) return
    const dt = Math.min(delta, 0.04)
    if (group.current) group.current.rotation.y += dt * 0.22
    if (ring.current) ring.current.rotation.x += dt * 0.4
    if (crystal.current) {
      crystal.current.rotation.x += dt * 0.16
      crystal.current.rotation.y += dt * 0.22
    }
  })

  return (
    <group ref={group} position={[0, 0.15, 0]}>
      <Float speed={reduced ? 0 : 1.15} rotationIntensity={reduced ? 0 : 0.2} floatIntensity={reduced ? 0 : 0.28}>
        <mesh castShadow>
          <boxGeometry args={[1.2, 1.2, 1.2]} />
          <meshStandardMaterial color="#dc2626" metalness={0.55} roughness={0.28} />
        </mesh>
      </Float>

      <mesh ref={ring} position={[0.05, -0.15, 0.85]} castShadow>
        <torusGeometry args={[0.58, 0.12, 24, 64]} />
        <meshStandardMaterial color="#e8eaee" metalness={0.9} roughness={0.16} />
      </mesh>

      <mesh position={[-0.7, -0.15, -0.45]} rotation={[0, 0.35, 0.18]} castShadow>
        <cylinderGeometry args={[0.18, 0.18, 1.35, 28]} />
        <meshStandardMaterial color="#c5c9d1" metalness={0.88} roughness={0.14} />
      </mesh>

      <mesh ref={crystal} position={[0.15, 1.05, -0.35]} castShadow>
        <icosahedronGeometry args={[0.36, 0]} />
        <meshStandardMaterial color="#f4f4f4" metalness={0.75} roughness={0.2} />
      </mesh>

      <mesh position={[0.85, 0.55, -0.15]}>
        <icosahedronGeometry args={[0.32, 0]} />
        <meshBasicMaterial color="#f87171" wireframe />
      </mesh>
    </group>
  )
}

function Scene() {
  const reduced = usePrefersReducedMotion()

  return (
    <>
      <color attach="background" args={['#1a1a1a']} />
      <fog attach="fog" args={['#1a1a1a', 8, 18]} />
      <ambientLight intensity={1.15} />
      <hemisphereLight args={['#ffffff', '#2a2a2a', 0.7]} />
      <directionalLight position={[4, 7, 5]} intensity={2.6} castShadow />
      <directionalLight position={[-5, 3, -2]} intensity={1.1} color="#ef4444" />
      <pointLight position={[1.5, 2, 3]} intensity={12} color="#ffffff" />
      <ToolingRig reduced={reduced} />
      <Grid
        position={[0, -1.05, 0]}
        args={[20, 20]}
        cellSize={0.4}
        cellThickness={0.7}
        cellColor="#3f3f3f"
        sectionSize={2}
        sectionThickness={1.2}
        sectionColor="#b91c1c"
        fadeDistance={12}
        fadeStrength={1}
        infiniteGrid
      />
      <ContactShadows position={[0, -1.04, 0]} opacity={0.5} scale={10} blur={2.2} far={4} color="#000000" />
    </>
  )
}

export default function ContactCanvas() {
  return (
    <Canvas
      className="h-full w-full"
      shadows
      dpr={[1, 1.6]}
      gl={{ antialias: true, alpha: false, powerPreference: 'high-performance' }}
      camera={{ position: [2.6, 1.7, 4.8], fov: 30 }}
      aria-hidden
    >
      <Suspense fallback={null}>
        <Scene />
      </Suspense>
    </Canvas>
  )
}
