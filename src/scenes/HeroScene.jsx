import { Canvas, useFrame } from '@react-three/fiber';
import { Float, Stars, Sparkles } from '@react-three/drei';
import { motion } from 'framer-motion';
import { Suspense, useRef } from 'react';
import { useDeviceTier } from '../hooks/useDeviceTier';

function FloatingHeart({ position, color = '#FFB6C1' }) {
  const ref = useRef();
  useFrame((s) => {
    if (ref.current) ref.current.rotation.y = s.clock.elapsedTime * 0.4;
  });
  return (
    <Float speed={2} rotationIntensity={0.6} floatIntensity={1.2}>
      <mesh ref={ref} position={position}>
        <icosahedronGeometry args={[0.4, 1]} />
        <meshStandardMaterial color={color} emissive={color} emissiveIntensity={0.6} roughness={0.3} />
      </mesh>
    </Float>
  );
}

function FloatingFlower({ position }) {
  return (
    <Float speed={1.6} rotationIntensity={0.4} floatIntensity={1.5}>
      <group position={position}>
        {Array.from({ length: 6 }).map((_, i) => {
          const angle = (i / 6) * Math.PI * 2;
          return (
            <mesh key={i} position={[Math.cos(angle) * 0.3, 0, Math.sin(angle) * 0.3]}>
              <sphereGeometry args={[0.18, 16, 16]} />
              <meshStandardMaterial color="#FFD6E0" emissive="#FFB6C1" emissiveIntensity={0.3} />
            </mesh>
          );
        })}
        <mesh>
          <sphereGeometry args={[0.15, 16, 16]} />
          <meshStandardMaterial color="#E8C77A" emissive="#E8C77A" emissiveIntensity={0.8} />
        </mesh>
      </group>
    </Float>
  );
}

export default function HeroScene() {
  const tier = useDeviceTier();
  const dpr = tier === 'low' ? 1 : tier === 'mid' ? 1.5 : 2;
  const sparkleCount = tier === 'low' ? 30 : 80;

  return (
    <section className="relative h-screen w-full overflow-hidden">
      <Canvas
        dpr={dpr}
        camera={{ position: [0, 0, 6], fov: 60 }}
        gl={{ antialias: tier !== 'low', powerPreference: 'high-performance' }}
      >
        <Suspense fallback={null}>
          <ambientLight intensity={0.6} />
          <pointLight position={[5, 5, 5]} intensity={1.2} color="#FFD6E0" />
          <pointLight position={[-5, -3, 2]} intensity={0.8} color="#D6C9F4" />

          <FloatingHeart position={[-2.4, 1, 0]} color="#FFB6C1" />
          <FloatingHeart position={[2.6, -0.6, -1]} color="#D6C9F4" />
          <FloatingHeart position={[1.6, 1.8, 1]} color="#E8C77A" />
          <FloatingFlower position={[-2.8, -1.2, 0.5]} />
          <FloatingFlower position={[3, 1.4, -0.5]} />
          <FloatingFlower position={[-1.6, -1.8, 1.2]} />

          <Sparkles count={sparkleCount} scale={10} size={3} speed={0.5} color="#E8C77A" />
          {tier === 'high' && <Stars radius={50} depth={30} count={800} factor={2} fade />}
        </Suspense>
      </Canvas>

      {/* Overlay text */}
      <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-4 z-20 pointer-events-none">
        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2 }}
          className="font-vibes text-2xl sm:text-3xl text-deepRose dark:text-blush mb-3"
        >
          With all my love…
        </motion.p>
        <motion.h1
          initial={{ opacity: 0, scale: 0.85 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.4, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
          className="font-playfair font-bold text-4xl sm:text-6xl md:text-7xl shimmer-gold leading-tight max-w-4xl"
        >
          To The Best Mom <br className="sm:hidden" />In The World ❤️
        </motion.h1>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5, duration: 1 }}
          className="mt-6 text-base sm:text-lg max-w-md text-deepRose/80 dark:text-cream/80"
        >
          Scroll down to journey through our memories ✨
        </motion.p>
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
          className="absolute bottom-8 text-2xl"
        >
          ⌄
        </motion.div>
      </div>
    </section>
  );
}