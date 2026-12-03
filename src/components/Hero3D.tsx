import { useRef, useState, useEffect } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, Sparkles, MeshTransmissionMaterial, OrbitControls } from '@react-three/drei';
import * as THREE from 'three';

function GlassSphereAndRings() {
  const groupRef = useRef<THREE.Group>(null);
  const ring1Ref = useRef<THREE.Mesh>(null);
  const ring2Ref = useRef<THREE.Mesh>(null);
  const ring3Ref = useRef<THREE.Mesh>(null);

  useFrame((state, delta) => {
    if (groupRef.current) {
      // Smooth mouse-responsive tilt
      const targetX = (state.pointer.y * Math.PI) / 12;
      const targetY = (state.pointer.x * Math.PI) / 10;
      groupRef.current.rotation.x = THREE.MathUtils.lerp(groupRef.current.rotation.x, targetX, 0.05);
      groupRef.current.rotation.y = THREE.MathUtils.lerp(groupRef.current.rotation.y, targetY, 0.05);
    }
    if (ring1Ref.current) ring1Ref.current.rotation.z += delta * 0.25;
    if (ring2Ref.current) ring2Ref.current.rotation.z -= delta * 0.18;
    if (ring3Ref.current) ring3Ref.current.rotation.x += delta * 0.15;
  });

  return (
    <group ref={groupRef}>
      <Float speed={2} rotationIntensity={0.4} floatIntensity={0.8}>
        {/* Central Translucent Glass Sphere */}
        <mesh>
          <sphereGeometry args={[1.35, 64, 64]} />
          <MeshTransmissionMaterial
            backside
            samples={4}
            thickness={0.9}
            chromaticAberration={0.15}
            anisotropy={0.3}
            distortion={0.25}
            distortionScale={0.3}
            temporalDistortion={0.1}
            iridescence={0.6}
            iridescenceIOR={1.3}
            color="#8857FF"
            roughness={0.08}
          />
        </mesh>

        {/* Inner Glowing Core */}
        <mesh>
          <sphereGeometry args={[0.62, 32, 32]} />
          <meshStandardMaterial
            color="#45B8FF"
            emissive="#8857FF"
            emissiveIntensity={1.6}
            roughness={0.2}
          />
        </mesh>

        {/* Orbital Ring 1 - Electric Violet */}
        <mesh ref={ring1Ref} rotation={[Math.PI / 3, 0.3, 0]}>
          <torusGeometry args={[2.05, 0.028, 16, 100]} />
          <meshStandardMaterial
            color="#8857FF"
            emissive="#8857FF"
            emissiveIntensity={2}
            toneMapped={false}
          />
        </mesh>

        {/* Orbital Ring 2 - Neon Blue */}
        <mesh ref={ring2Ref} rotation={[-Math.PI / 3.5, -0.4, 0.2]}>
          <torusGeometry args={[2.35, 0.022, 16, 100]} />
          <meshStandardMaterial
            color="#45B8FF"
            emissive="#45B8FF"
            emissiveIntensity={2}
            toneMapped={false}
          />
        </mesh>

        {/* Orbital Ring 3 - Soft Cyan */}
        <mesh ref={ring3Ref} rotation={[Math.PI / 2.2, 0.8, 0]}>
          <torusGeometry args={[1.75, 0.015, 16, 100]} />
          <meshStandardMaterial
            color="#72E7FF"
            emissive="#72E7FF"
            emissiveIntensity={1.5}
            toneMapped={false}
          />
        </mesh>
      </Float>

      {/* Subtle Particles */}
      <Sparkles count={45} scale={6} size={2.2} speed={0.35} opacity={0.7} color="#72E7FF" />
    </group>
  );
}

function WebGLFallback() {
  return (
    <div className="relative flex h-full w-full items-center justify-center">
      <div className="h-64 w-64 rounded-full bg-gradient-to-br from-[#8857FF]/40 via-[#45B8FF]/30 to-[#72E7FF]/20 blur-2xl animate-pulse" />
      <div className="absolute h-44 w-44 rounded-full border border-[#8857FF]/50 bg-[#141B30]/70 backdrop-blur-xl shadow-2xl shadow-[#8857FF]/30 flex items-center justify-center">
        <span className="font-display text-sm font-bold tracking-widest text-[#72E7FF]">
          COPYCRAFT AI
        </span>
      </div>
    </div>
  );
}

export default function Hero3D() {
  const [webglSupported, setWebglSupported] = useState(true);

  useEffect(() => {
    try {
      const canvas = document.createElement('canvas');
      const gl = canvas.getContext('webgl') || canvas.getContext('experimental-webgl');
      if (!gl) setWebglSupported(false);
    } catch {
      setWebglSupported(false);
    }
  }, []);

  if (!webglSupported) {
    return <WebGLFallback />;
  }

  return (
    <div className="relative h-[380px] sm:h-[440px] lg:h-[500px] w-full">
      {/* Floating UI Content Cards & Typography Fragments */}
      <div className="pointer-events-none absolute left-2 top-8 z-10 hidden sm:block rounded-xl border border-white/10 bg-[#141B30]/80 px-3.5 py-2.5 backdrop-blur-md shadow-xl">
        <p className="text-[10px] font-semibold uppercase tracking-wider text-[#72E7FF]">Headline</p>
        <p className="text-xs font-medium text-white">Crafted for conversion</p>
      </div>

      <div className="pointer-events-none absolute right-2 bottom-10 z-10 hidden sm:block rounded-xl border border-white/10 bg-[#141B30]/80 px-3.5 py-2.5 backdrop-blur-md shadow-xl">
        <p className="text-[10px] font-semibold uppercase tracking-wider text-[#8857FF]">Tone</p>
        <p className="text-xs font-medium text-white">Confident &amp; Persuasive</p>
      </div>

      <Canvas camera={{ position: [0, 0, 5.5], fov: 45 }} dpr={[1, 1.5]}>
        <ambientLight intensity={0.6} />
        <directionalLight position={[5, 5, 5]} intensity={1.5} color="#ffffff" />
        <pointLight position={[-4, -2, 3]} intensity={2} color="#8857FF" />
        <pointLight position={[4, 2, -2]} intensity={2} color="#45B8FF" />
        <GlassSphereAndRings />
        <OrbitControls enableZoom={false} enablePan={false} autoRotate autoRotateSpeed={0.4} />
      </Canvas>
    </div>
  );
}
