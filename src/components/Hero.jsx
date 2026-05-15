import React, { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, MeshWobbleMaterial, Environment } from '@react-three/drei';
import { motion, useScroll, useTransform } from 'framer-motion';

function RotatingScoop() {
  const meshRef = useRef();
  
  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    meshRef.current.rotation.y = t * 0.4;
    meshRef.current.rotation.x = Math.sin(t * 0.2) * 0.15;
  });

  return (
    <Float speed={3} floatIntensity={2} floatingRange={[-0.2, 0.2]}>
      {/* Giant Melt-Gloss Ice Cream Core */}
      <mesh ref={meshRef} scale={1.6}>
        <sphereGeometry args={[1, 64, 64]} />
        <MeshWobbleMaterial
          color="#ff8fa3"
          factor={0.4} // Wave strength for melting configuration
          speed={2} // Animation speed
          roughness={0.08}
          metalness={0.1}
          clearcoat={1.0}
          clearcoatRoughness={0.05}
        />
      </mesh>
    </Float>
  );
}

function FloatingFruits() {
  const groupRef = useRef();
  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    groupRef.current.rotation.y = t * 0.1;
  });

  return (
    <group ref={groupRef}>
      {/* Mango Cube Fragment */}
      <mesh position={[2.2, 1, -0.5]}>
        <boxGeometry args={[0.4, 0.4, 0.4]} />
        <meshStandardMaterial color="#ffb703" roughness={0.1} clearcoat={1} />
      </mesh>
      {/* Strawberry Fragment */}
      <mesh position={[-2, -0.8, 1]}>
        <coneGeometry args={[0.3, 0.6, 16]} />
        <meshStandardMaterial color="#fb6f92" roughness={0.2} />
      </mesh>
    </group>
  );
}

export default function Hero() {
  return (
    <section className="relative w-full h-screen flex items-center justify-center overflow-hidden bg-gradient-to-b from-[#fff0f3] via-[#ffeaec] to-[#fffdf9]">
      
      {/* 3D Render Port */}
      <div className="absolute inset-0 z-0">
        <Canvas camera={{ position: [0, 0, 5], fov: 50 }}>
          <ambientLight intensity={0.9} />
          <directionalLight position={[4, 5, 3]} intensity={1.5} color="#fff" />
          <pointLight position={[-4, 3, -2]} intensity={1} color="#00f5d4" />
          <RotatingScoop />
          <FloatingFruits />
          <Environment preset="apartment" />
        </Canvas>
      </div>

      {/* Floating Graphic Layout Clouds / Waves Overlay */}
      <div className="absolute bottom-0 left-0 w-full pointer-events-none z-10 select-none">
        <svg className="w-full h-24 fill-current text-[#fffdf9]" viewBox="0 0 1440 100" preserveAspectRatio="none">
          <path d="M0,32L60,42.7C120,53,240,75,360,74.7C480,75,600,53,720,48C840,43,960,53,1080,58.7C1200,64,1320,64,1380,64L1440,64L1440,100L1380,100C1320,100,1200,100,1080,100C960,100,840,100,720,100C600,100,480,100,360,100C240,100,120,100,60,100L0,100Z"></path>
        </svg>
      </div>

      {/* Interface Core Content */}
      <div className="relative z-20 text-center px-4 max-w-5xl mx-auto pointer-events-none">
        <motion.div
          initial={{ opacity: 0, scale: 0.85 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, ease: [0.175, 0.885, 0.32, 1.275] }}
          className="space-y-4"
        >
          <span className="inline-block bg-[#ffccd5] text-[#ff4d6d] text-xs font-bold uppercase tracking-widest px-4 py-1.5 rounded-full shadow-sm animate-bounce">
            ☀️ Best of Summer 2026
          </span>
          <h1 className="text-6xl md:text-[11rem] font-black tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-[#ff595e] via-[#ffb703] to-[#ff924c] leading-none">
            Veloura
          </h1>
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.8 }}
          className="text-base md:text-2xl font-medium text-[#7a5c65] max-w-xl mx-auto mt-6 tracking-wide leading-relaxed"
        >
          An explosion of pure tropical sunshine, dripping syrups, and creamy frozen happiness. 🍦✨
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7, duration: 0.8 }}
          className="mt-8 pointer-events-auto"
        >
          <button className="px-8 py-4 rounded-full bg-[#ff595e] hover:bg-[#ffb703] text-white font-bold tracking-wider text-sm uppercase shadow-[0_12px_24px_rgba(255,89,94,0.3)] transition-all duration-300 hover:scale-105 active:scale-95 cursor-pointer">
            Dive into Flavors 🌊
          </button>
        </motion.div>
      </div>
    </section>
  );
}