"use client";

import { motion } from "framer-motion";
import { Globe, Smartphone, BrainCircuit, BarChart3, ArrowRight } from "lucide-react";
import React, { useState } from "react";

const services = [
    {
        title: "Web Development",
        icon: <Globe className="w-10 h-10" />,
        description: "Next.js & React websites optimized for extreme performance.",
        features: ["Landing pages", "SaaS dashboards", "E-commerce", "Web platforms"],
        color: "from-blue-500 to-cyan-400"
    },
    {
        title: "Mobile Apps",
        icon: <Smartphone className="w-10 h-10" />,
        description: "Native and cross-platform applications for iOS and Android.",
        features: ["Android apps", "Flutter apps", "Backend APIs", "Firebase"],
        color: "from-purple-500 to-pink-400"
    },
    {
        title: "AI Development",
        icon: <BrainCircuit className="w-10 h-10" />,
        description: "Intelligent systems to automate and scale your business.",
        features: ["Chatbots", "GPT integrations", "RAG systems", "AI assistants"],
        color: "from-emerald-400 to-cyan-500"
    },
    {
        title: "Data Dashboards",
        icon: <BarChart3 className="w-10 h-10" />,
        description: "Complex data turned into beautiful, actionable dashboards.",
        features: ["Power BI dashboards", "Analytics tools", "Automation scripts", "Reporting systems"],
        color: "from-orange-400 to-red-500"
    }
];

export default function Services() {
    return (
        <section id="services" className="py-24 relative overflow-hidden bg-background">
            {/* Background Decor */}
            <div className="absolute top-0 right-0 w-full h-[500px] bg-gradient-to-b from-primary-cyan/5 to-transparent pointer-events-none" />

            <div className="container mx-auto px-6 lg:px-12 relative z-10">
                <div className="text-center max-w-3xl mx-auto mb-20">
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-3xl md:text-5xl font-bold font-heading mb-6"
                    >
                        Services That Drive <span className="text-gradient">Real Results</span>
                    </motion.h2>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.2 }}
                        className="text-lg md:text-xl text-white/60 font-body"
                    >
                        We don't just build software. We engineer premium digital experiences designed to convert users into customers.
                    </motion.p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10">
                    {services.map((service, index) => (
                        <ServiceCard key={service.title} service={service} index={index} />
                    ))}
                </div>
            </div>
        </section>
    );
}

function ServiceCard({ service, index }: { service: any, index: number }) {
    // Simple CSS hover tilt effect without complex 3D math
    return (
        <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            whileHover={{ y: -10 }}
            className="group relative h-full glass-card p-8 lg:p-10 transition-all duration-300 hover:shadow-[0_0_40px_-10px_rgba(34,211,238,0.2)] overflow-hidden border border-white/5 hover:border-primary-cyan/40"
        >
            {/* Hover Background Gradient */}
            <div className={`absolute -inset-2 bg-gradient-to-br ${service.color} opacity-0 group-hover:opacity-5 blur-2xl transition-opacity duration-500 rounded-[3rem]`} />

            {/* Icon */}
            <div className="relative z-10 mb-8">
                <div className="w-16 h-16 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center text-white mb-6 group-hover:scale-110 transition-transform duration-300 group-hover:bg-white/10">
                    {service.icon}
                </div>
                <h3 className="text-2xl font-bold font-heading text-white mb-3 tracking-wide">{service.title}</h3>
                <p className="text-white/60 font-body leading-relaxed max-w-sm">
                    {service.description}
                </p>
            </div>

            <div className="relative z-10 space-y-3 mb-8">
                {service.features.map((feature: string) => (
                    <div key={feature} className="flex items-center gap-3">
                        <div className="w-1.5 h-1.5 rounded-full bg-primary-cyan/80" />
                        <span className="text-white/80 font-medium">{feature}</span>
                    </div>
                ))}
            </div>

            <div className="relative z-10 pt-6 border-t border-white/10 mt-auto">
                <a href="#contact" className="inline-flex items-center gap-2 text-primary-cyan font-semibold group-hover:text-white transition-colors">
                    Discuss Project <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </a>
            </div>
        </motion.div>
    );
}
