"use client";

import { motion } from "framer-motion";
import { CheckCircle2, Zap, Database, Cpu, Layout, Smartphone } from "lucide-react";

export default function About() {
    const skills = [
        { name: "Web Development", percentage: 95 },
        { name: "Mobile Apps", percentage: 90 },
        { name: "AI Systems", percentage: 88 },
        { name: "UI/UX Design", percentage: 92 },
        { name: "Backend Systems", percentage: 93 },
    ];

    const bullets = [
        "Web Platforms",
        "Mobile Applications",
        "AI & Automation",
        "Data Intelligence",
        "Startup MVPs"
    ];

    return (
        <section id="about" className="py-24 relative overflow-hidden bg-[#02040b]">
            {/* Background element */}
            <div className="absolute top-1/2 left-0 -translate-y-1/2 w-96 h-96 bg-primary-purple/10 rounded-full blur-[100px] pointer-events-none" />

            <div className="container mx-auto px-6 lg:px-12 relative z-10">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

                    {/* Left Side: 3D glowing avatar / illustration replacement (CSS based abstract 3D) */}
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true, margin: "-100px" }}
                        transition={{ duration: 0.8 }}
                        className="relative h-[500px] flex items-center justify-center"
                    >
                        <div className="relative w-full max-w-md aspect-square">
                            <motion.div
                                animate={{ rotate: 360 }}
                                transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                                className="absolute inset-0 border-2 border-dashed border-primary-purple/30 rounded-full"
                            />
                            <motion.div
                                animate={{ rotate: -360 }}
                                transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
                                className="absolute inset-4 border border-primary-blue/30 rounded-full"
                            />
                            <motion.div
                                animate={{ rotate: 360 }}
                                transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
                                className="absolute inset-12 border-2 border-primary-cyan/20 rounded-full"
                            />

                            <div className="absolute inset-0 flex items-center justify-center">
                                <div className="w-48 h-48 bg-gradient-to-br from-primary-purple to-primary-blue rounded-full relative overflow-hidden shadow-[0_0_50px_rgba(124,58,237,0.4)] flex items-center justify-center">
                                    <Zap className="w-20 h-20 text-white drop-shadow-[0_0_15px_rgba(255,255,255,0.8)]" fill="currentColor" />

                                    {/* Glowing inner effect */}
                                    <div className="absolute inset-0 bg-white/20 blur-md mix-blend-overlay"></div>
                                </div>
                            </div>

                            {/* Floating tech icons */}
                            <motion.div
                                animate={{ y: [0, -15, 0] }}
                                transition={{ duration: 4, repeat: Infinity }}
                                className="absolute top-1/4 left-0 w-14 h-14 glass-card rounded-xl flex items-center justify-center text-primary-cyan shadow-lg"
                            >
                                <Database className="w-6 h-6" />
                            </motion.div>
                            <motion.div
                                animate={{ y: [0, 15, 0] }}
                                transition={{ duration: 5, repeat: Infinity, delay: 1 }}
                                className="absolute bottom-1/4 right-0 w-16 h-16 glass-card rounded-xl flex items-center justify-center text-primary-purple shadow-lg"
                            >
                                <Cpu className="w-8 h-8" />
                            </motion.div>
                            <motion.div
                                animate={{ y: [0, -10, 0] }}
                                transition={{ duration: 4.5, repeat: Infinity, delay: 0.5 }}
                                className="absolute -top-4 right-1/4 w-12 h-12 glass-card rounded-xl flex items-center justify-center text-primary-cyan shadow-lg"
                            >
                                <Layout className="w-5 h-5" />
                            </motion.div>
                            <motion.div
                                animate={{ y: [0, 20, 0] }}
                                transition={{ duration: 6, repeat: Infinity, delay: 1.5 }}
                                className="absolute bottom-4 left-1/4 w-12 h-12 glass-card rounded-xl flex items-center justify-center text-primary-blue shadow-lg"
                            >
                                <Smartphone className="w-5 h-5" />
                            </motion.div>
                        </div>
                    </motion.div>

                    {/* Right Side: Text & Skills */}
                    <motion.div
                        initial={{ opacity: 0, x: 50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true, margin: "-100px" }}
                        transition={{ duration: 0.8 }}
                    >
                        <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold font-heading mb-4 md:mb-6 leading-tight">
                            Building Digital Experiences That <span className="text-gradient">Convert</span>
                        </h2>

                        <p className="text-base sm:text-lg text-white/70 mb-6 md:mb-8 font-body leading-relaxed">
                            Owner is a modern digital studio that builds scalable digital products for startups and global businesses. We combine high-end design with robust engineering.
                        </p>

                        {/* Expertise Bullets */}
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-10">
                            {bullets.map((bullet, i) => (
                                <motion.div
                                    key={bullet}
                                    initial={{ opacity: 0, scale: 0.9 }}
                                    whileInView={{ opacity: 1, scale: 1 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: 0.2 + (i * 0.1) }}
                                    className="flex items-center gap-3"
                                >
                                    <CheckCircle2 className="w-5 h-5 text-primary-cyan flex-shrink-0" />
                                    <span className="text-white/90 font-medium">{bullet}</span>
                                </motion.div>
                            ))}
                        </div>

                        {/* Animated Progress Bars */}
                        <div className="space-y-6">
                            {skills.map((skill, i) => (
                                <div key={skill.name}>
                                    <div className="flex justify-between mb-2">
                                        <span className="text-sm font-medium text-white/90">{skill.name}</span>
                                        <span className="text-sm font-medium text-primary-cyan">{skill.percentage}%</span>
                                    </div>
                                    <div className="h-2 w-full bg-white/10 rounded-full overflow-hidden">
                                        <motion.div
                                            initial={{ width: 0 }}
                                            whileInView={{ width: `${skill.percentage}%` }}
                                            viewport={{ once: true, margin: "-50px" }}
                                            transition={{ duration: 1.5, delay: 0.3 + (i * 0.1), ease: "easeOut" }}
                                            className="h-full bg-gradient-to-r from-primary-purple via-primary-cyan to-primary-blue rounded-full relative"
                                        >
                                            {/* Inner glow effect on the bar */}
                                            <div className="absolute right-0 top-0 bottom-0 w-10 bg-white/30 blur-[2px] rounded-full"></div>
                                        </motion.div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </motion.div>

                </div>
            </div>
        </section>
    );
}
