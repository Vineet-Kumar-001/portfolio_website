"use client";

import { Canvas } from "@react-three/fiber";
import { OrbitControls, Points, PointMaterial } from "@react-three/drei";
import { Suspense, useMemo } from "react";

function HeroPoints() {
  const positions = useMemo(() => {
    const count = 800;
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const r = 2 + Math.random() * 2;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      const x = r * Math.sin(phi) * Math.cos(theta);
      const y = r * Math.sin(phi) * Math.sin(theta);
      const z = r * Math.cos(phi);
      arr[i * 3] = x;
      arr[i * 3 + 1] = y;
      arr[i * 3 + 2] = z;
    }
    return arr;
  }, []);

  return (
    <group>
      <Points positions={positions} stride={3}>
        <PointMaterial
          size={0.03}
          sizeAttenuation
          transparent
          color="#38bdf8"
          opacity={0.9}
          depthWrite={false}
        />
      </Points>
    </group>
  );
}

export function HeroSection() {
  return (
    <section className="min-h-screen bg-slate-950 text-slate-100">
      <div className="mx-auto flex max-w-5xl flex-col gap-10 px-4 py-10 md:flex-row md:items-stretch">
        <div className="flex-1 space-y-4">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-sky-400">
            Applied AI &amp; ML Engineering
          </p>
          <h1 className="font-display text-3xl font-bold leading-tight md:text-4xl">
            Building systems that{" "}
            <span className="rounded-xl border border-sky-400/60 bg-slate-900/50 px-2 py-1 shadow-[0_0_25px_rgba(56,189,248,0.5)]">
              learn, adapt, and ship
            </span>
            .
          </h1>
          <p className="text-sm text-slate-300">
            I&apos;m an AIML engineer who enjoys turning research ideas into
            reliable products. I work end-to-end: from data and modeling to
            deployment, observability, and iteration in the wild.
          </p>
        </div>
        <div className="relative flex-1 overflow-hidden rounded-2xl border border-slate-600/60 bg-slate-950 shadow-2xl">
          <Canvas camera={{ position: [0, 0, 6], fov: 55 }}>
            <color attach="background" args={["#020617"]} />
            <Suspense fallback={null}>
              <HeroPoints />
              <OrbitControls
                enablePan={false}
                enableZoom={false}
                autoRotate
                autoRotateSpeed={0.5}
              />
            </Suspense>
          </Canvas>
        </div>
      </div>
    </section>
  );
}

