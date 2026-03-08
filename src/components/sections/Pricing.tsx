"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Check } from "lucide-react";
import Link from "next/link";

type Currency = "INR" | "USD";
type PackageType = "Mobile App" | "Service Rates";

export default function Pricing() {
    const [currency, setCurrency] = useState<Currency>("INR");
    const [packageType, setPackageType] = useState<PackageType>("Mobile App");

    const appPlans = [
        {
            name: "Starter App",
            subtitle: "Ideal for MVPs & small businesses",
            priceINR: "₹2,000 – ₹3,500",
            priceUSD: "$250 – $400",
            features: [
                "Single platform (Android or iOS)",
                "Core functionality",
                "Basic UI/UX design",
                "1 month warranty"
            ],
            highlight: false,
            color: "from-teal-400 to-emerald-400",
            dotColor: "bg-emerald-400",
            borderColor: "border-teal-400/50"
        },
        {
            name: "Business App",
            subtitle: "Professional Android for businesses",
            priceINR: "₹6,500 – ₹10,000",
            priceUSD: "$800 – $1,200",
            features: [
                "Advanced functionality",
                "Custom UI/UX and animations",
                "Admin Dashboard",
                "API Integrations",
                "3 months warranty"
            ],
            highlight: true,
            color: "from-primary-purple to-indigo-500",
            dotColor: "bg-primary-purple",
            borderColor: "border-primary-purple/50"
        },
        {
            name: "Full App Solution",
            subtitle: "Android + iOS, store-ready delivery",
            priceINR: "₹16,000 – ₹28,000+",
            priceUSD: "$2,000 – $3,500+",
            features: [
                "Cross-platform (iOS & Android)",
                "Complex backend & AI",
                "Premium custom animations",
                "App Store publishing",
                "6 months warranty"
            ],
            highlight: false,
            color: "from-orange-400 to-amber-500",
            dotColor: "bg-orange-400",
            borderColor: "border-orange-400/50"
        }
    ];

    const servicePlans = [
        {
            category: "Web Development",
            colorHeader: "border-t-[#22d3ee]",
            icon: (
                <svg className="w-5 h-5 text-[#22d3ee]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9" />
                </svg>
            ),
            services: [
                { name: "Website Development", priceINR: "₹6,000 – ₹10,000", priceUSD: "$75 – $120", maintINR: "₹500 – ₹1,500/mo", maintUSD: "$10 – $20/mo" },
                { name: "E-Commerce Website Setup", priceINR: "₹12,000 – ₹60,000", priceUSD: "$150 – $700", maintINR: "₹1,500 – ₹3,000/mo", maintUSD: "$20 – $40/mo" },
                { name: "Full-Stack Web Application", priceINR: "₹12,000 – ₹30,000", priceUSD: "$150 – $350", maintINR: "₹2,000 – ₹5,000/mo", maintUSD: "$25 – $60/mo" },
                { name: "Java Desktop Applications", priceINR: "₹6,000 – ₹30,000", priceUSD: "$75 – $350", maintINR: "₹1,000 – ₹2,500/mo", maintUSD: "$15 – $30/mo" }
            ]
        },
        {
            category: "AI & Data",
            colorHeader: "border-t-[#a855f7]",
            icon: (
                <svg className="w-5 h-5 text-[#a855f7]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
            ),
            services: [
                { name: "Chatbot Development", priceINR: "₹8,000 – ₹50,000", priceUSD: "$100 – $600", maintINR: "₹1,500 – ₹4,000/mo", maintUSD: "$20 – $50/mo" },
                { name: "Data Analysis & Dashboard", priceINR: "₹3,000 – ₹20,000", priceUSD: "$40 – $250", maintINR: "₹500 – ₹1,500/mo", maintUSD: "$10 – $20/mo" },
                { name: "AI / Machine Learning Solutions", priceINR: "₹10,000 – ₹30,000", priceUSD: "$120 – $350", maintINR: "₹2,000 – ₹5,000/mo", maintUSD: "$25 – $60/mo" },
                { name: "College Project & Documentation", priceINR: "₹3,000 – ₹20,000", priceUSD: "$40 – $250", maintINR: null, maintUSD: null }
            ]
        },
        {
            category: "Android & Support",
            colorHeader: "border-t-[#10b981]",
            icon: (
                <svg className="w-5 h-5 text-[#10b981]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
                </svg>
            ),
            services: [
                { name: "Android Basic App", priceINR: "₹5,000 – ₹15,000", priceUSD: "$60 – $180", maintINR: "₹500 – ₹1,500/mo", maintUSD: "$10 – $20/mo" },
                { name: "Custom Android Application", priceINR: "₹15,000 – ₹50,000", priceUSD: "$180 – $600", maintINR: "₹1,500 – ₹4,000/mo", maintUSD: "$20 – $50/mo" },
                { name: "UI/UX Design for Android", priceINR: "₹3,000 – ₹12,000", priceUSD: "$40 – $150", maintINR: null, maintUSD: null },
                { name: "App Bug Fixing & Optimization", priceINR: "₹500 – ₹5,000 / task", priceUSD: "$10 – $60 / task", maintINR: null, maintUSD: null },
                { name: "API Integration & Backend", priceINR: "₹3,000 – ₹15,000", priceUSD: "$40 – $180", maintINR: "₹800 – ₹2,000/mo", maintUSD: "$10 – $25/mo" },
                { name: "App Publishing on Google Play", priceINR: "₹1,000 – ₹5,000", priceUSD: "$15 – $60", maintINR: null, maintUSD: null }
            ]
        }
    ];

    const activePlans = packageType === "Mobile App" ? appPlans : servicePlans;

    return (
        <section id="pricing" className="py-24 relative overflow-hidden bg-background">
            <div className="absolute bottom-0 left-0 w-full h-[500px] bg-gradient-to-t from-primary-purple/10 to-transparent pointer-events-none" />

            <div className="container mx-auto px-6 lg:px-12 relative z-10 w-full">
                <div className="text-center max-w-3xl mx-auto mb-12">
                    <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="inline-block px-4 py-1.5 rounded-full border border-white/5 bg-white/5 text-[11px] font-bold tracking-[0.2em] text-white mb-6 uppercase"
                    >
                        Pricing
                    </motion.div>

                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-4xl md:text-5xl lg:text-6xl font-bold font-heading mb-6"
                    >
                        Transparent, flexible <span className="text-primary-purple">pricing</span>
                    </motion.h2>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.2 }}
                        className="text-lg md:text-xl text-white/60 font-body max-w-2xl mx-auto leading-relaxed"
                    >
                        No hidden fees. Flat project rates so you always know what you're investing. Every project includes a free discovery call.
                    </motion.p>
                </div>

                {/* Toggles */}
                <div className="flex flex-col items-center gap-8 mb-16">
                    {/* Currency Toggle */}
                    <div className="flex bg-[#111424] p-1.5 rounded-full border border-white/5">
                        <button
                            onClick={() => setCurrency("INR")}
                            className={`px-6 py-2 rounded-full text-sm font-bold transition-all ${currency === "INR" ? "bg-primary-purple text-white shadow-lg" : "text-white/50 hover:text-white"
                                }`}
                        >
                            <span className="text-xs opacity-70 mr-1">IN</span> ₹ INR
                        </button>
                        <button
                            onClick={() => setCurrency("USD")}
                            className={`px-6 py-2 rounded-full text-sm font-bold transition-all ${currency === "USD" ? "bg-white/10 text-white" : "text-white/50 hover:text-white"
                                }`}
                        >
                            <span className="text-xs opacity-70 mr-1">US</span> $ USD
                        </button>
                    </div>

                    {/* Package Type Toggle */}
                    <div className="flex items-center gap-8 text-sm font-bold">
                        <button
                            onClick={() => setPackageType("Mobile App")}
                            className={`flex items-center gap-3 transition-all px-4 py-2 rounded-full ${packageType === "Mobile App" ? "bg-primary-purple text-white shadow-[0_0_15px_-3px_rgba(124,58,237,0.5)]" : "text-white/50 hover:text-white"}`}
                        >
                            <div className="w-4 h-4 grid grid-cols-2 gap-[2px]">
                                <div className={`rounded-[2px] ${packageType === "Mobile App" ? "bg-[#ffb03a]" : "bg-white/30"}`}></div>
                                <div className={`rounded-[2px] ${packageType === "Mobile App" ? "bg-[#22d3ee]" : "bg-white/30"}`}></div>
                                <div className={`rounded-[2px] col-span-2 ${packageType === "Mobile App" ? "bg-[#7c3aed]" : "bg-white/30"}`}></div>
                            </div>
                            Mobile App Packages
                        </button>
                        <button
                            onClick={() => setPackageType("Service Rates")}
                            className={`flex items-center gap-3 transition-all px-4 py-2 rounded-full ${packageType === "Service Rates" ? "bg-primary-cyan text-black shadow-[0_0_15px_-3px_rgba(34,211,238,0.5)]" : "text-white/50 hover:text-white"}`}
                        >
                            <div className={`p-1 rounded-[4px] border ${packageType === "Service Rates" ? "border-black text-black" : "border-white/30 text-white/30"}`}>
                                <Check className="w-3 h-3" />
                            </div>
                            Service Rates
                        </button>
                    </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8 items-stretch max-w-[1200px] mx-auto">
                    <AnimatePresence mode="wait">
                        {packageType === "Mobile App" ? (
                            activePlans.map((plan: any, i) => (
                                <motion.div
                                    key={`mobile-${plan.name}`}
                                    initial={{ opacity: 0, scale: 0.95 }}
                                    animate={{ opacity: 1, scale: plan.highlight ? 1.05 : 1 }}
                                    exit={{ opacity: 0, scale: 0.95 }}
                                    transition={{ duration: 0.3, delay: i * 0.1 }}
                                    className={`relative rounded-3xl overflow-hidden flex flex-col p-[1px] ${plan.highlight ? `bg-gradient-to-b ${plan.color} z-10` : 'bg-white/10'}`}
                                >
                                    <div className="bg-[#0b0e17] rounded-[23px] p-8 md:p-10 h-full flex flex-col relative overflow-hidden">
                                        <div className={`absolute top-0 right-0 w-32 h-32 rounded-bl-full opacity-20 bg-gradient-to-bl ${plan.color}`} />

                                        {plan.highlight && (
                                            <div className="absolute top-6 right-6 px-3 py-1 bg-[#8c52ff] rounded-full text-[10px] font-bold text-white tracking-widest uppercase shadow-md">
                                                Most Popular
                                            </div>
                                        )}

                                        <div className={`w-4 h-4 rounded-full mb-6 ${plan.dotColor} shadow-lg shadow-${plan.dotColor.split('-')[1]}-500/50`} />

                                        <h3 className="text-2xl font-bold font-heading text-white mb-1">{plan.name}</h3>
                                        <div className="text-white/50 text-sm mb-6 font-medium min-h-[40px]">{plan.subtitle}</div>

                                        <div className={`text-4xl lg:text-5xl font-bold mb-2 ${plan.highlight ? 'text-white' : `text-transparent bg-clip-text bg-gradient-to-r ${plan.color}`}`}>
                                            {currency === "INR" ? plan.priceINR.split(' ')[0] : plan.priceUSD.split(' ')[0]}
                                        </div>
                                        <div className="text-white/40 text-sm font-medium mb-8">
                                            {currency === "INR" ? plan.priceINR : plan.priceUSD}
                                        </div>

                                        <div className="space-y-4 mb-8 flex-1 border-t border-white/5 pt-8">
                                            <div className="text-[10px] font-bold tracking-[0.2em] text-white/30 uppercase mb-6">Includes</div>
                                            {plan.features.map((feature: string) => (
                                                <div key={feature} className="flex items-start gap-3">
                                                    <Check className={`w-4 h-4 shrink-0 ${plan.highlight ? 'text-primary-cyan' : plan.color.includes('orange') ? 'text-orange-400' : 'text-emerald-400'}`} />
                                                    <span className="text-white/80 text-sm">{feature}</span>
                                                </div>
                                            ))}
                                            {plan.highlight === false && plan.color.includes('emerald') && (
                                                <>
                                                    <div className="flex items-start gap-3 opacity-40">
                                                        <span className="text-red-400">×</span><span className="text-white/60 text-sm line-through">Functional iOS app</span>
                                                    </div>
                                                    <div className="flex items-start gap-3 opacity-40">
                                                        <span className="text-red-400">×</span><span className="text-white/60 text-sm line-through">App submission</span>
                                                    </div>
                                                </>
                                            )}
                                        </div>

                                        <Link href="#contact" className={`w-full py-3.5 rounded-full font-bold transition-all text-sm flex items-center justify-center gap-2 ${plan.highlight
                                            ? "bg-[#8c52ff] text-white hover:bg-[#7c3aed]"
                                            : "bg-white/5 text-white hover:bg-white/10"
                                            }`}>
                                            Get Started <span className="text-lg leading-none">→</span>
                                        </Link>
                                    </div>
                                </motion.div>
                            ))
                        ) : (
                            activePlans.map((cat: any, i) => (
                                <motion.div
                                    key={`service-${cat.category}`}
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0, y: -20 }}
                                    transition={{ duration: 0.4, delay: i * 0.1 }}
                                    className={`bg-[#0d101b] rounded-2xl border-t-[3px] border-b border-l border-r border-white/5 ${cat.colorHeader} overflow-hidden`}
                                >
                                    <div className="p-5 flex items-center gap-4 bg-[#111424] border-b border-white/5">
                                        <div className="p-2 bg-white/5 rounded-lg border border-white/10">
                                            {cat.icon}
                                        </div>
                                        <h3 className="font-bold text-white text-lg">{cat.category}</h3>
                                    </div>
                                    <div className="p-0">
                                        {cat.services.map((service: any, idx: number) => (
                                            <div key={service.name} className="p-5 border-b border-white/5 last:border-b-0 hover:bg-white/[0.02] transition-colors">
                                                <div className="font-medium text-white/90 text-[15px] mb-2">{service.name}</div>
                                                <div className="flex flex-wrap items-center gap-3">
                                                    <span className={`text-[15px] font-bold ${cat.colorHeader.includes('22d3ee') ? 'text-[#22d3ee]' :
                                                        cat.colorHeader.includes('a855f7') ? 'text-[#a855f7]' :
                                                            'text-[#10b981]'
                                                        }`}>
                                                        {currency === "INR" ? service.priceINR : service.priceUSD}
                                                    </span>
                                                    {(currency === "INR" ? service.maintINR : service.maintUSD) && (
                                                        <span className="px-2 py-[2px] rounded-full border border-white/10 bg-white/5 text-[10px] text-white/50 tracking-wider">
                                                            Maintenance: {currency === "INR" ? service.maintINR : service.maintUSD}
                                                        </span>
                                                    )}
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </motion.div>
                            ))
                        )}
                    </AnimatePresence>
                </div>
            </div>
        </section>
    );
}
