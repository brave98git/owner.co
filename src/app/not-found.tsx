"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Canvas, useFrame } from "@react-three/fiber";
import { Stars, Float, Icosahedron, MeshDistortMaterial } from "@react-three/drei";
import { useRef } from "react";
import * as THREE from "three";

function AnimatedGeometry() {
    const meshRef = useRef<THREE.Mesh>(null);

    useFrame((state) => {
        if (meshRef.current) {
            meshRef.current.rotation.x = state.clock.getElapsedTime() * 0.2;
            meshRef.current.rotation.y = state.clock.getElapsedTime() * 0.3;
        }
    });

    return (
        <Float speed={2} rotationIntensity={1} floatIntensity={2}>
            <Icosahedron ref={meshRef} args={[1, 1]} scale={1.5}>
                <MeshDistortMaterial
                    color="#7c3aed"
                    envMapIntensity={1}
                    clearcoat={0.8}
                    clearcoatRoughness={0}
                    metalness={0.9}
                    roughness={0.1}
                    distort={0.4}
                    speed={2}
                    wireframe={true}
                />
            </Icosahedron>
        </Float>
    );
}

export default function NotFound() {
    return (
        <div className="min-h-screen bg-[#050816] flex flex-col items-center justify-center relative overflow-hidden">

            {/* 3D Background */}
            <div className="absolute inset-0 z-0">
                <Canvas camera={{ position: [0, 0, 5], fov: 45 }}>
                    <ambientLight intensity={0.5} />
                    <directionalLight position={[10, 10, 5]} intensity={1} color="#22d3ee" />
                    <directionalLight position={[-10, -10, -5]} intensity={0.5} color="#7c3aed" />
                    <Stars radius={100} depth={50} count={5000} factor={4} saturation={0} fade speed={1} />
                    <AnimatedGeometry />
                </Canvas>
            </div>

            {/* Content */}
            <div className="relative z-10 text-center px-4 flex flex-col items-center justify-center h-full w-full pointer-events-none">

                <motion.div
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 1, type: "spring", bounce: 0.4 }}
                    className="glass-card p-12 md:p-16 border border-white/10 rounded-3xl backdrop-blur-xl relative pointer-events-auto shadow-[0_0_50px_rgba(124,58,237,0.2)]"
                >
                    <motion.h1
                        initial={{ y: 20, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        transition={{ delay: 0.2 }}
                        className="text-7xl md:text-9xl font-heading font-bold text-transparent bg-clip-text bg-gradient-to-r from-primary-purple via-primary-cyan to-white mb-4 drop-shadow-[0_0_15px_rgba(34,211,238,0.5)]"
                    >
                        404
                    </motion.h1>

                    <motion.h2
                        initial={{ y: 20, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        transition={{ delay: 0.3 }}
                        className="text-2xl md:text-3xl font-bold text-white mb-6"
                    >
                        Lost in Cyberspace
                    </motion.h2>

                    <motion.p
                        initial={{ y: 20, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        transition={{ delay: 0.4 }}
                        className="text-white/60 mb-10 max-w-md mx-auto text-lg"
                    >
                        The digital frontier you are looking for has been moved, deleted, or never existed in this dimension.
                    </motion.p>

                    <motion.div
                        initial={{ y: 20, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        transition={{ delay: 0.5 }}
                    >
                        <Link
                            href="/"
                            className="group relative inline-flex items-center justify-center px-8 py-4 font-bold text-white transition-all duration-200 bg-white/10 border border-white/20 rounded-full hover:bg-white/20 hover:border-primary-cyan/50 hover:shadow-[0_0_30px_-5px_rgba(34,211,238,0.4)] overflow-hidden"
                        >
                            <span className="relative flex items-center gap-2">
                                Return to Base
                            </span>
                        </Link>
                    </motion.div>
                </motion.div>
            </div>

        </div>
    );
}
