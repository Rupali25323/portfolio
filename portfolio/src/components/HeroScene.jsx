import React, { Suspense, useEffect, useMemo, useRef } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { Float, Html, RoundedBox, Stars, Text } from '@react-three/drei'
import * as THREE from 'three'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import usePrefersReducedMotion from '../hooks/usePrefersReducedMotion'

gsap.registerPlugin(ScrollTrigger)

function CodeSymbol({ text, position, color = '#67e8f9', size = 0.28 }) {
  return (
    <Float speed={1.6} rotationIntensity={0.4} floatIntensity={1.4}>
      <Text position={position} fontSize={size} color={color} anchorX="center" anchorY="middle">
        {text}
      </Text>
    </Float>
  )
}

function FloatingShape({ position, color, scale = 1, type = 'ico' }) {
  const ref = useRef()
  useFrame((_, d) => {
    if (!ref.current) return
    ref.current.rotation.x += d * 0.25
    ref.current.rotation.y += d * 0.35
  })
  return (
    <Float speed={1.4} rotationIntensity={1} floatIntensity={1.2}>
      <mesh ref={ref} position={position} scale={scale}>
        {type === 'torus' ? <torusKnotGeometry args={[0.55, 0.16, 120, 16]} /> :
         type === 'oct' ? <octahedronGeometry args={[0.75, 0]} /> :
         type === 'sphere' ? <sphereGeometry args={[0.55, 32, 32]} /> :
         <icosahedronGeometry args={[0.8, 0]} />}
        <meshStandardMaterial color={color} emissive={color} emissiveIntensity={0.35} metalness={0.7} roughness={0.2} wireframe={type === 'ico'} />
      </mesh>
    </Float>
  )
}

function Laptop() {
  const group = useRef()
  useFrame((state) => {
    if (!group.current) return
    const t = state.clock.getElapsedTime()
    group.current.rotation.y = Math.sin(t * 0.35) * 0.25 + 0.25
    group.current.position.y = Math.sin(t * 0.8) * 0.08 - 0.2
  })
  return (
    <group ref={group} position={[0, -0.2, 0]}>
      {/* Screen */}
      <group position={[0, 0.75, -0.55]} rotation={[-0.18, 0, 0]}>
        <RoundedBox args={[2.5, 1.55, 0.08]} radius={0.06} smoothness={4}>
          <meshStandardMaterial color="#1f2937" metalness={0.8} roughness={0.25} />
        </RoundedBox>
        <mesh position={[0, 0, 0.045]}>
          <planeGeometry args={[2.25, 1.28]} />
          <meshStandardMaterial color="#050b1f" emissive="#1d4ed8" emissiveIntensity={0.35} />
        </mesh>
        <Html transform position={[-0.78, 0.25, 0.05]} distanceFactor={2.2} style={{ pointerEvents: 'none' }}>
          <div style={{ fontFamily: 'ui-monospace, SFMono-Regular, Menlo, monospace', fontSize: '10px', color: '#93c5fd', lineHeight: 1.6, width: '160px' }}>
            <div style={{ color: '#67e8f9' }}>const dev = {'{'}</div>
            <div>&nbsp;&nbsp;name: &quot;Rupali&quot;,</div>
            <div>&nbsp;&nbsp;stack: [&quot;React&quot;,&quot;Node&quot;],</div>
            <div>&nbsp;&nbsp;build: () =&gt; impact</div>
            <div style={{ color: '#67e8f9' }}>{'}'}</div>
          </div>
        </Html>
        <pointLight position={[0, 0, 0.4]} intensity={6} color="#60a5fa" distance={3} />
      </group>
      {/* Base */}
      <RoundedBox args={[2.7, 0.1, 1.8]} radius={0.04} smoothness={4} position={[0, 0.02, 0.25]}>
        <meshStandardMaterial color="#374151" metalness={0.75} roughness={0.25} />
      </RoundedBox>
      <RoundedBox args={[0.9, 0.02, 0.55]} radius={0.02} smoothness={2} position={[0, 0.08, 0.45]}>
        <meshStandardMaterial color="#111827" metalness={0.4} roughness={0.5} />
      </RoundedBox>
      {/* Glow ring */}
      <mesh position={[0, -0.25, 0.2]} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[1.5, 1.75, 64]} />
        <meshBasicMaterial color="#6366f1" transparent opacity={0.18} side={THREE.DoubleSide} />
      </mesh>
    </group>
  )
}

function SceneRig({ reduced }) {
  const group = useRef()
  const { camera } = useThree()
  const mouse = useRef({ x: 0, y: 0 })

  useEffect(() => {
    if (reduced) return
    const onMove = (e) => {
      mouse.current.x = (e.clientX / window.innerWidth) * 2 - 1
      mouse.current.y = (e.clientY / window.innerHeight) * 2 - 1
    }
    window.addEventListener('pointermove', onMove)
    return () => window.removeEventListener('pointermove', onMove)
  }, [reduced])

  useEffect(() => {
    if (reduced) return
    const ctx = gsap.context(() => {
      gsap.to(camera.position, {
        z: 5.2,
        y: 0.2,
        scrollTrigger: { trigger: '#home', start: 'top top', end: 'bottom top', scrub: 1 },
      })
    })
    return () => ctx.revert()
  }, [camera, reduced])

  useFrame(() => {
    if (!group.current || reduced) return
    group.current.rotation.y += (mouse.current.x * 0.25 - group.current.rotation.y) * 0.03
    group.current.rotation.x += (-mouse.current.y * 0.12 - group.current.rotation.x) * 0.03
  })

  return (
    <group ref={group}>
      <ambientLight intensity={0.55} />
      <directionalLight position={[5, 5, 4]} intensity={1.2} color="#c4b5fd" />
      <pointLight position={[-4, 2, 3]} intensity={18} color="#22d3ee" />
      <pointLight position={[4, -2, 2]} intensity={14} color="#818cf8" />
      <Laptop />
      <FloatingShape position={[-2.8, 1.2, -0.8]} color="#22d3ee" scale={0.7} type="oct" />
      <FloatingShape position={[2.9, 0.8, -1]} color="#a78bfa" scale={0.75} type="torus" />
      <FloatingShape position={[2.4, -1.2, -0.6]} color="#60a5fa" scale={0.5} type="sphere" />
      <FloatingShape position={[-2.5, -1.1, -0.4]} color="#818cf8" scale={0.8} type="ico" />
      <CodeSymbol text="</>" position={[-1.8, 1.8, 0.2]} color="#67e8f9" size={0.34} />
      <CodeSymbol text="{}" position={[2.1, 1.9, 0.1]} color="#c4b5fd" size={0.32} />
      <CodeSymbol text="API" position={[3.1, -0.2, 0.4]} color="#93c5fd" size={0.24} />
      <CodeSymbol text="SQL" position={[-3.1, 0.1, 0.3]} color="#a5f3fc" size={0.24} />
      <CodeSymbol text="JS" position={[1.3, -1.7, 0.6]} color="#67e8f9" size={0.24} />
      <CodeSymbol text="<React/>" position={[-1.4, -1.8, 0.5]} color="#c4b5fd" size={0.2} />
      <Stars radius={70} depth={40} count={reduced ? 400 : 1600} factor={3} saturation={0} fade speed={reduced ? 0 : 0.6} />
    </group>
  )
}

export default function HeroScene() {
  const reduced = usePrefersReducedMotion()
  return (
    <div className="w-full h-[340px] sm:h-[440px] md:h-[560px] lg:h-[640px]" aria-hidden="true">
      <Canvas
        camera={{ position: [0, 0.2, 6.2], fov: 48 }}
        dpr={[1, 1.6]}
        gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      >
        <Suspense fallback={null}>
          <SceneRig reduced={reduced} />
        </Suspense>
      </Canvas>
    </div>
  )
}
