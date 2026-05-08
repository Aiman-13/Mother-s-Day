import { Canvas } from '@react-three/fiber';
import { Float, OrbitControls } from '@react-three/drei';
import { Suspense, useState } from 'react';
import { motion } from 'framer-motion';
import { memories } from '../assets/data/memories';
import FlowerModal from '../components/FlowerModal';
import { useDeviceTier } from '../hooks/useDeviceTier';

function ClickableFlower({ memory, onClick }) {
  const [hover, setHover] = useState(false);
  return (
    <Float speed={1.5} rotationIntensity={0.3} floatIntensity={1}>
      <group
        position={memory.position}
        onClick={(e) => { e.stopPropagation(); onClick(memory); }}
        onPointerOver={() => { setHover(true); document.body.style.cursor = 'pointer'; }}
        onPointerOut={() => { setHover(false); document.body.style.cursor = 'default'; }}
        scale={hover ? 1.2 : 1}
      >
        {Array.from({ length: 6 }).map((_, i) => {
          const angle = (i / 6) * Math.PI * 2;
          return (
            <mesh key={i} position={[Math.cos(angle) * 0.35, 0, Math.sin(angle) * 0.35]}>
              <sphereGeometry args={[0.2, 16, 16]} />
              <meshStandardMaterial
                color={memory.color}
                emissive={memory.color}
                emissiveIntensity={hover ? 0.9 : 0.4}
              />
            </mesh>
          );
        })}
        <mesh>
          <sphereGeometry args={[0.18, 16, 16]} />
          <meshStandardMaterial color="#E8C77A" emissive="#E8C77A" emissiveIntensity={0.8} />
        </mesh>
      </group>
    </Float>
  );
}

export default function MemoryGarden() {
  const [selected, setSelected] = useState(null);
  const tier = useDeviceTier();

  return (
    <section className="relative min-h-screen py-20 px-4">
      <motion.h2
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="font-playfair text-4xl sm:text-5xl text-center shimmer-gold mb-3"
      >
        Memory Garden
      </motion.h2>
      <p className="text-center font-vibes text-xl mb-10 opacity-80">
        Tap a flower to bloom a memory 🌸
      </p>

      <div className="h-[60vh] sm:h-[70vh] glass rounded-3xl overflow-hidden max-w-6xl mx-auto">
        <Canvas dpr={tier === 'low' ? 1 : 1.5} camera={{ position: [0, 1, 5], fov: 60 }}>
          <Suspense fallback={null}>
            <ambientLight intensity={0.7} />
            <pointLight position={[3, 3, 3]} intensity={1} color="#FFD6E0" />
            <pointLight position={[-3, 2, -3]} intensity={0.6} color="#D6C9F4" />
            {memories.map((m) => (
              <ClickableFlower key={m.id} memory={m} onClick={setSelected} />
            ))}
            <OrbitControls enableZoom={false} enablePan={false} autoRotate autoRotateSpeed={0.6} />
          </Suspense>
        </Canvas>
      </div>

      <FlowerModal memory={selected} onClose={() => setSelected(null)} />
    </section>
  );
}