import { Canvas, useFrame } from '@react-three/fiber';
import { Float, Sparkles } from '@react-three/drei';
import { Suspense, useRef } from 'react';
import { motion } from 'framer-motion';
import { useDeviceTier } from '../hooks/useDeviceTier';

function Lantern({ position }) {
  const ref = useRef();
  useFrame((s) => {
    if (!ref.current) return;
    ref.current.position.y = position[1] + Math.sin(s.clock.elapsedTime + position[0]) * 0.2;
  });
  return (
    <group ref={ref} position={position}>
      <mesh>
        <boxGeometry args={[0.4, 0.5, 0.4]} />
        <meshStandardMaterial color="#E8C77A" emissive="#FFB347" emissiveIntensity={1.5} transparent opacity={0.85} />
      </mesh>
      <pointLight color="#FFB347" intensity={1} distance={3} />
    </group>
  );
}

function Firefly({ seed }) {
  const ref = useRef();
  useFrame((s) => {
    if (!ref.current) return;
    const t = s.clock.elapsedTime + seed;
    ref.current.position.set(Math.sin(t * 0.5) * 4, Math.cos(t * 0.3) * 2 + 1, Math.sin(t * 0.4) * 3);
  });
  return (
    <mesh ref={ref}>
      <sphereGeometry args={[0.05, 8, 8]} />
      <meshBasicMaterial color="#FFF8C9" />
    </mesh>
  );
}

export default function CelebrationScene() {
  const tier = useDeviceTier();
  const lanternCount = tier === 'low' ? 5 : 12;
  const fireflyCount = tier === 'low' ? 8 : 25;

  return (
    <section className="relative h-screen w-full overflow-hidden bg-gradient-to-b from-lavender/40 to-deepRose/30 dark:from-nightSky dark:to-black">
      <Canvas dpr={tier === 'low' ? 1 : 1.5} camera={{ position: [0, 0, 7], fov: 60 }}>
        <Suspense fallback={null}>
          <ambientLight intensity={0.3} />
          {Array.from({ length: lanternCount }).map((_, i) => (
            <Float key={i} speed={1} floatIntensity={2}>
              <Lantern position={[(Math.random() - 0.5) * 8, Math.random() * 4 - 1, (Math.random() - 0.5) * 4]} />
            </Float>
          ))}
          {Array.from({ length: fireflyCount }).map((_, i) => (
            <Firefly key={i} seed={i * 1.7} />
          ))}
          <Sparkles count={tier === 'low' ? 40 : 120} scale={12} size={4} speed={0.4} color="#E8C77A" />
        </Suspense>
      </Canvas>

      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1.5 }}
        className="absolute inset-0 flex flex-col items-center justify-center text-center px-4 z-20 pointer-events-none"
      >
        <h2 className="font-vibes text-5xl sm:text-7xl shimmer-gold drop-shadow-lg">
          Happy Mother's Day
        </h2>
        <p className="mt-6 font-playfair text-xl sm:text-2xl text-cream drop-shadow">
          Forever, with all my heart ❤️
        </p>
      </motion.div>
    </section>
  );
}