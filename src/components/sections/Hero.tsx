"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import HeroBackground from "@/components/3d/HeroBackground";
import { ArrowRight, Sparkles, Rocket, Palette } from "lucide-react";

export default function Hero() {
    return (
        <section className="relative min-h-[100vh] flex items-center justify-center pt-20 overflow-hidden">
            <HeroBackground />

            <div className="container mx-auto px-6 lg:px-12 relative z-10 w-full">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">

                    {/* Text Content */}
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                        className="max-w-2xl"
                    >
                        <motion.div
                            initial={{ opacity: 0, scale: 0.8 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ delay: 0.2 }}
                            className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-card border-primary-cyan/30 text-primary-cyan mb-6 text-sm font-semibold"
                        >
                            <Sparkles className="w-4 h-4" />
                            <span>Next-Generation Digital Agency</span>
                        </motion.div>

                        <h1 className="text-4xl sm:text-5xl md:text-7xl font-bold font-heading mb-4 md:mb-6 leading-tight">
                            We Build Digital Products That <span className="text-gradient">Feel Alive</span>
                        </h1>

                        <p className="text-lg md:text-xl text-white/70 mb-8 font-body max-w-xl leading-relaxed">
                            Owner creates interactive websites, mobile apps, AI systems, dashboards and premium portfolios for startups and creators worldwide.
                        </p>

                        <div className="flex flex-col sm:flex-row gap-4 mb-12 lg:mb-0">
                            <Link href="#contact" className="group relative inline-flex items-center justify-center px-8 py-4 font-bold text-white transition-all duration-200 bg-gradient-to-r from-primary-purple to-primary-cyan rounded-full hover:shadow-[0_0_30px_-5px_rgba(34,211,238,0.5)] overflow-hidden scale-100 hover:scale-105">
                                <span className="relative flex items-center gap-2">
                                    <Rocket className="w-5 h-5" /> Start a Project
                                </span>
                            </Link>

                            <Link href="#portfolio" className="group relative inline-flex items-center justify-center px-8 py-4 font-bold text-white transition-all duration-200 bg-white/5 border border-white/10 rounded-full hover:bg-white/10 overflow-hidden scale-100 hover:scale-105">
                                <span className="relative flex items-center gap-2">
                                    <Palette className="w-5 h-5" /> Explore Work
                                    <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                                </span>
                            </Link>
                        </div>
                    </motion.div>

                    {/* Floating UI Cards */}
                    <div className="relative h-[600px] hidden lg:block perspective-1000 mt-10">
                        {/* Main Mockup Card */}
                        <motion.div
                            animate={{
                                y: [0, -20, 0],
                                rotateY: [-5, 5, -5],
                                rotateX: [5, -5, 5]
                            }}
                            transition={{
                                duration: 6,
                                repeat: Infinity,
                                ease: "easeInOut"
                            }}
                            className="absolute right-0 top-10 w-80 h-96 glass-card border/20 p-4 neon-border rounded-2xl z-20 bg-[#0a0f25]/80 backdrop-blur-xl"
                        >
                            <div className="w-full h-full bg-[#050816] rounded-xl overflow-hidden relative shadow-inner">
                                <div className="absolute top-0 left-0 right-0 h-8 border-b border-white/10 flex items-center px-3 gap-1.5 bg-white/5">
                                    <div className="w-2.5 h-2.5 rounded-full bg-red-400"></div>
                                    <div className="w-2.5 h-2.5 rounded-full bg-yellow-400"></div>
                                    <div className="w-2.5 h-2.5 rounded-full bg-green-400"></div>
                                </div>
                                <div className="mt-12 mx-4 h-24 bg-gradient-to-br from-primary-purple/40 to-primary-cyan/40 rounded-lg animate-pulse"></div>

                                <div className="mt-4 mx-4 flex gap-3">
                                    <div className="h-6 w-1/3 bg-white/10 rounded-full"></div>
                                    <div className="h-6 w-1/4 bg-primary-blue/30 rounded-full"></div>
                                </div>
                                <div className="mt-4 mx-4 h-3 bg-white/5 rounded-full w-4/5"></div>
                                <div className="mt-2 mx-4 h-3 bg-white/5 rounded-full w-2/3"></div>

                                <div className="absolute bottom-4 left-4 right-4 flex gap-2">
                                    <div className="h-10 flex-1 bg-white/5 rounded-lg border border-white/5"></div>
                                    <div className="h-10 flex-1 bg-primary-purple/20 rounded-lg border border-primary-purple/30"></div>
                                </div>
                            </div>
                        </motion.div>

                        {/* Secondary Floating Card */}
                        <motion.div
                            animate={{
                                y: [0, 20, 0],
                                rotateY: [5, -5, 5],
                                rotateX: [-5, 5, -5]
                            }}
                            transition={{
                                duration: 7,
                                repeat: Infinity,
                                ease: "easeInOut",
                                delay: 1
                            }}
                            className="absolute right-40 top-44 w-72 h-72 glass-card bg-[#050816]/90 border border-primary-cyan/30 p-4 shadow-[0_0_30px_-5px_rgba(6,182,212,0.3)] z-30"
                        >
                            <div className="flex flex-col gap-4 h-full">
                                <div className="h-8 bg-white/5 rounded-lg flex items-center px-4 justify-between border border-white/10">
                                    <div className="h-2 bg-primary-cyan w-16 rounded-full"></div>
                                    <div className="h-3 w-3 rounded-full bg-primary-purple shadow-[0_0_8px_rgba(124,58,237,0.8)]"></div>
                                </div>

                                <div className="flex-1 rounded-lg border border-white/5 bg-gradient-to-b from-white/5 to-transparent p-4 flex flex-col justify-center gap-3 relative overflow-hidden">
                                    <div className="absolute right-[-20px] top-[-20px] w-20 h-20 bg-primary-cyan/20 rounded-full blur-xl"></div>

                                    <div className="flex items-center gap-3">
                                        <div className="w-10 h-10 rounded-full bg-primary-blue/30 border border-primary-blue/50 flex flex-shrink-0"></div>
                                        <div className="flex flex-col gap-2 w-full">
                                            <div className="h-2 bg-white/20 w-3/4 rounded-full"></div>
                                            <div className="h-2 bg-white/10 w-1/2 rounded-full"></div>
                                        </div>
                                    </div>

                                    <div className="mt-2 h-16 w-full rounded-lg bg-[repeating-linear-gradient(45deg,transparent,transparent_10px,rgba(255,255,255,0.03)_10px,rgba(255,255,255,0.03)_20px)] border border-white/5 flex items-end p-2 gap-1">
                                        <div className="w-1/4 h-1/3 bg-primary-cyan/50 rounded-sm"></div>
                                        <div className="w-1/4 h-2/3 bg-primary-blue/50 rounded-sm"></div>
                                        <div className="w-1/4 h-1/2 bg-primary-purple/50 rounded-sm"></div>
                                        <div className="w-1/4 h-full bg-white/50 rounded-sm"></div>
                                    </div>
                                </div>
                            </div>
                        </motion.div>

                        {/* Third smaller floating element */}
                        <motion.div
                            animate={{
                                y: [0, -15, 0],
                                x: [0, 10, 0]
                            }}
                            transition={{
                                duration: 5,
                                repeat: Infinity,
                                ease: "easeInOut",
                                delay: 2
                            }}
                            className="absolute right-[-20px] top-64 w-24 h-24 glass-card rounded-2xl bg-gradient-to-br from-primary-purple/20 to-primary-blue/20 border border-white/20 flex items-center justify-center shadow-lg z-10 backdrop-blur-xl"
                        >
                            <Sparkles className="w-8 h-8 text-white drop-shadow-[0_0_10px_rgba(255,255,255,0.8)] animate-pulse" />
                        </motion.div>
                    </div>

                </div>
            </div>

            {/* Full-width Stats Strip */}
            <div className="absolute bottom-0 left-0 right-0 z-20 w-full border-t border-white/5 bg-[#030510]/80 backdrop-blur-md py-8">
                <div className="absolute inset-0 overflow-hidden pointer-events-none">
                    {/* Simulated subtle stars/particles */}
                    <div className="absolute w-[2px] h-[2px] bg-white rounded-full top-[20%] left-[10%] opacity-30"></div>
                    <div className="absolute w-[3px] h-[3px] bg-white rounded-full top-[80%] left-[25%] opacity-40 shadow-[0_0_8px_rgba(255,255,255,0.8)]"></div>
                    <div className="absolute w-[2px] h-[2px] bg-white/50 rounded-full top-[40%] left-[40%]"></div>
                    <div className="absolute w-[4px] h-[4px] bg-primary-cyan rounded-full top-[15%] left-[60%] opacity-40 shadow-[0_0_10px_rgba(6,182,212,0.8)]"></div>
                    <div className="absolute w-[2px] h-[2px] bg-white rounded-full top-[70%] left-[80%] opacity-20"></div>
                    <div className="absolute w-[3px] h-[3px] bg-primary-purple rounded-full top-[30%] left-[90%] opacity-50 shadow-[0_0_12px_rgba(124,58,237,0.8)]"></div>
                </div>

                <div className="container mx-auto px-6 lg:px-12 relative z-10 flex flex-wrap justify-between gap-8 md:gap-12">
                    {[
                        { label: "Projects", value: "150+" },
                        { label: "Clients", value: "80+" },
                        { label: "Years", value: "5+" },
                        { label: "Satisfaction", value: "99%" }
                    ].map((stat, i) => (
                        <motion.div
                            key={stat.label}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.6 + (i * 0.1) }}
                            className="flex-1 text-center min-w-[120px]"
                        >
                            <div className="text-4xl md:text-5xl font-bold font-heading text-white mb-2">{stat.value}</div>
                            <div className="text-sm md:text-base text-white/50 tracking-wide">{stat.label}</div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
