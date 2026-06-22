import { Suspense, useMemo, useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Float, MeshDistortMaterial } from '@react-three/drei'

const GEOMETRIES = {
  icosahedron: (args) => <icosahedronGeometry args={args} />,
  octahedron: (args) => <octahedronGeometry args={args} />,
  torus: (args) => <torusGeometry args={args} />,
}

function FloatingShape({ position, scale, color, speed, distort, geometry = 'icosahedron', geometryArgs = [1, 0] }) {
  const mesh = useRef()

  useFrame((state) => {
    if (!mesh.current) return
    mesh.current.rotation.x = state.clock.elapsedTime * speed * 0.15
    mesh.current.rotation.y = state.clock.elapsedTime * speed * 0.1
  })

  return (
    <Float speed={speed} rotationIntensity={0.4} floatIntensity={1.2}>
      <mesh ref={mesh} position={position} scale={scale}>
        {GEOMETRIES[geometry](geometryArgs)}
        <MeshDistortMaterial
          color={color}
          distort={distort}
          speed={1.5}
          roughness={0.25}
          metalness={0.6}
          wireframe
        />
      </mesh>
    </Float>
  )
}

function ParticleLayer({ count, spread, depth, size, opacity, speed }) {
  const points = useMemo(() => {
    const arr = new Float32Array(count * 3)
    for (let i = 0; i < count; i++) {
      arr[i * 3] = (Math.random() - 0.5) * spread
      arr[i * 3 + 1] = (Math.random() - 0.5) * spread * 0.7
      arr[i * 3 + 2] = (Math.random() - 0.5) * 3 + depth
    }
    return arr
  }, [count, spread, depth])

  const ref = useRef()
  useFrame((state) => {
    if (!ref.current) return
    ref.current.rotation.y = state.clock.elapsedTime * speed
  })

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[points, 3]} />
      </bufferGeometry>
      <pointsMaterial color="#e5e5e5" size={size} transparent opacity={opacity} sizeAttenuation />
    </points>
  )
}

function RigGroup({ children }) {
  const group = useRef()
  useFrame((state) => {
    if (!group.current) return
    const x = state.pointer.x * 0.5
    const y = state.pointer.y * 0.3
    group.current.rotation.y += (x - group.current.rotation.y) * 0.03
    group.current.rotation.x += (-y - group.current.rotation.x) * 0.03

    const camX = state.pointer.x * 0.35
    const camY = state.pointer.y * 0.2
    state.camera.position.x += (camX - state.camera.position.x) * 0.04
    state.camera.position.y += (camY - state.camera.position.y) * 0.04
    state.camera.lookAt(0, 0, 0)
  })
  return <group ref={group}>{children}</group>
}

function Scene3D() {
  return (
    <div className="absolute inset-0 -z-10">
      <Canvas
        dpr={[1, 1.5]}
        camera={{ position: [0, 0, 6], fov: 45 }}
        gl={{ antialias: true, alpha: true }}
      >
        <Suspense fallback={null}>
          <fog attach="fog" args={['#0a0a0a', 4, 11]} />
          <ambientLight intensity={0.55} />
          <pointLight position={[5, 5, 5]} intensity={1.3} color="#ffffff" />
          <pointLight position={[-5, -3, 2]} intensity={0.85} color="#d4d4d8" />
          <pointLight position={[0, 0, 4]} intensity={0.4} color="#ffffff" />

          {/* far depth layer */}
          <ParticleLayer count={70} spread={16} depth={-6} size={0.018} opacity={0.35} speed={0.008} />
          {/* mid depth layer */}
          <ParticleLayer count={90} spread={12} depth={-2} size={0.022} opacity={0.5} speed={0.015} />
          {/* near depth layer */}
          <ParticleLayer count={50} spread={9} depth={1} size={0.03} opacity={0.65} speed={0.025} />

          <RigGroup>
            <FloatingShape
              position={[2.4, 0.6, -1]}
              scale={1.1}
              color="#e5e5e5"
              speed={0.8}
              distort={0.35}
              geometry="icosahedron"
              geometryArgs={[1, 0]}
            />
            <FloatingShape
              position={[-2.6, -0.8, -2]}
              scale={0.8}
              color="#ffffff"
              speed={1.1}
              distort={0.45}
              geometry="octahedron"
              geometryArgs={[1, 0]}
            />
            <FloatingShape
              position={[0.4, -1.6, -3]}
              scale={0.55}
              color="#9ca3af"
              speed={1.4}
              distort={0.3}
              geometry="icosahedron"
              geometryArgs={[1, 0]}
            />
            <FloatingShape
              position={[-1.2, 1.6, -2.4]}
              scale={0.4}
              color="#d4d4d8"
              speed={1.7}
              distort={0.4}
              geometry="torus"
              geometryArgs={[0.6, 0.2, 8, 24]}
            />
          </RigGroup>
        </Suspense>
      </Canvas>
    </div>
  )
}

export default Scene3D
