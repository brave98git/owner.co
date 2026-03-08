"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ExternalLink, Github } from "lucide-react";

type Category = "All" | "Web Apps" | "Mobile Apps" | "AI Projects";

const categories: Category[] = ["All", "Web Apps", "Mobile Apps", "AI Projects"];

const projects = [
    {
        id: 1,
        title: "NexFinance Dashboard",
        category: "Web Apps",
        image: "bg-gradient-to-br from-indigo-500 to-purple-600",
        description: "A comprehensive real-time financial tracking dashboard built for enterprise clients.",
        tech: ["Next.js", "TailwindCSS", "Recharts", "Supabase"]
    },
    {
        id: 2,
        title: "Aura AI Assistant",
        category: "AI Projects",
        image: "bg-gradient-to-br from-emerald-400 to-cyan-500",
        description: "Multi-modal AI assistant capable of analyzing data and generating reports.",
        tech: ["Python", "FastAPI", "React", "OpenAI"]
    },
    {
        id: 3,
        title: "FitLife Tracker",
        category: "Mobile Apps",
        image: "bg-gradient-to-br from-orange-400 to-rose-500",
        description: "Cross-platform fitness application with AI-powered personalized workout plans.",
        tech: ["Flutter", "Firebase", "TensorFlow Lite"]
    },
    {
        id: 4,
        title: "Lumina E-Commerce",
        category: "Web Apps",
        image: "bg-gradient-to-br from-blue-400 to-indigo-500",
        description: "High-performance headless e-commerce platform with 3D product previews.",
        tech: ["Next.js", "Three.js", "Shopify", "Stripe"]
    },
    {
        id: 5,
        title: "Neural Vision API",
        category: "AI Projects",
        image: "bg-gradient-to-br from-purple-500 to-pink-500",
        description: "Computer vision API for real-time object detection and classification.",
        tech: ["PyTorch", "AWS", "Docker", "Node.js"]
    },
    {
        id: 6,
        title: "GoDelivery User App",
        category: "Mobile Apps",
        image: "bg-gradient-to-br from-teal-400 to-emerald-500",
        description: "On-demand delivery app with real-time GPS tracking and live status updates.",
        tech: ["React Native", "Google Maps", "Socket.io"]
    }
];

export default function Portfolio() {
    const [activeFilter, setActiveFilter] = useState<Category>("All");

    const filteredProjects = projects.filter(
        proj => activeFilter === "All" || proj.category === activeFilter
    );

    return (
        <section id="portfolio" className="py-24 relative overflow-hidden bg-[#02040b]">
            <div className="container mx-auto px-6 lg:px-12 relative z-10">
                <div className="text-center max-w-3xl mx-auto mb-16">
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-3xl md:text-5xl font-bold font-heading mb-6"
                    >
                        Featured <span className="text-gradient">Projects</span>
                    </motion.h2>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.2 }}
                        className="text-lg md:text-xl text-white/60 font-body"
                    >
                        A selection of our best work across web, mobile, and AI.
                    </motion.p>
                </div>

                {/* Filters */}
                <div className="flex flex-wrap justify-center gap-3 mb-12">
                    {categories.map((cat, i) => (
                        <motion.button
                            key={cat}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.3 + (i * 0.1) }}
                            onClick={() => setActiveFilter(cat)}
                            className={`px-6 py-2 rounded-full font-medium transition-all duration-300 ${activeFilter === cat
                                ? "bg-primary-cyan text-black shadow-[0_0_20px_rgba(34,211,238,0.4)]"
                                : "bg-white/5 text-white/70 hover:bg-white/10 hover:text-white border border-white/10"
                                }`}
                        >
                            {cat}
                        </motion.button>
                    ))}
                </div>

                {/* Projects Grid */}
                <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    <AnimatePresence>
                        {filteredProjects.map((project) => (
                            <motion.div
                                key={project.id}
                                layout
                                initial={{ opacity: 0, scale: 0.9 }}
                                animate={{ opacity: 1, scale: 1 }}
                                exit={{ opacity: 0, scale: 0.9 }}
                                transition={{ duration: 0.4 }}
                                className="group glass-card overflow-hidden border border-white/10 hover:border-primary-cyan/50 hover:shadow-[0_0_30px_-5px_rgba(34,211,238,0.3)] transition-all duration-500 aspect-[4/5] flex flex-col"
                            >
                                {/* Project Image Placeholder */}
                                <div className={`w-full h-1/2 ${project.image} relative overflow-hidden`}>
                                    <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors duration-500" />

                                    {/* Hover Overlay */}
                                    <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-4 backdrop-blur-sm">
                                        <a href="#" target="_blank" className="w-12 h-12 rounded-full bg-white text-black flex items-center justify-center hover:scale-110 transition-transform">
                                            <ExternalLink className="w-5 h-5" />
                                        </a>
                                        <a href="#" target="_blank" className="w-12 h-12 rounded-full bg-white/20 text-white border border-white/30 flex items-center justify-center hover:scale-110 hover:bg-white hover:text-black transition-all">
                                            <Github className="w-5 h-5" />
                                        </a>
                                    </div>
                                </div>

                                {/* Project Details */}
                                <div className="p-6 flex-1 flex flex-col">
                                    <div className="text-primary-cyan text-sm font-semibold mb-2">{project.category}</div>
                                    <h3 className="text-2xl font-bold font-heading text-white mb-3 group-hover:text-primary-cyan transition-colors">{project.title}</h3>
                                    <p className="text-white/60 font-body text-sm mb-6 flex-1">
                                        {project.description}
                                    </p>

                                    {/* Tech Stack */}
                                    <div className="flex flex-wrap gap-2">
                                        {project.tech.map(t => (
                                            <span key={t} className="text-xs px-2 py-1 rounded bg-white/5 text-white/70 border border-white/10 group-hover:border-white/20">
                                                {t}
                                            </span>
                                        ))}
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </AnimatePresence>
                </motion.div>
            </div>
        </section>
    );
}
