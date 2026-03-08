"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import { Send, ChevronDown } from "lucide-react";

// Social Icons SVGs
const WhatsAppIcon = () => (
    <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
        <path d="M12.031 0C5.385 0 0 5.385 0 12.031c0 2.115.553 4.181 1.6 5.99L.515 24l6.126-1.606A11.961 11.961 0 0012.031 24c6.645 0 12.03-5.385 12.03-12.031S18.676 0 12.031 0zm6.541 17.3c-.273.766-1.577 1.455-2.181 1.515-.568.056-1.304.182-4.15-1.025-3.447-1.463-5.69-5.021-5.865-5.253-.171-.233-1.4-1.864-1.4-3.553 0-1.689.873-2.541 1.189-2.887.31-.341.68-.426.906-.426.223 0 .445.004.64.012.203.008.473-.081.741.564.275.666.938 2.29.102 2.492-.083.18-.135.292-.275.457-.142.164-.298.35-.429.479-.145.143-.298.303-.135.586.163.284.726 1.205 1.565 1.956 1.082.97 1.99 1.258 2.274 1.397.284.14.452.115.621-.077.168-.191.73-8.52 9.24-1.08.192-.229.386-.179.534-.105.148.077.939.444 1.1.523.16.08.267.12.308.188.04.067.04.385-.233 1.15z" />
    </svg>
);

const InstagramIcon = () => (
    <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
        <path d="M12 0C8.74 0 8.333.015 7.053.072 5.775.132 4.905.333 4.14.63c-.789.306-1.459.717-2.126 1.384S.935 3.35.63 4.14C.333 4.905.131 5.775.072 7.053.012 8.333 0 8.74 0 12s.015 3.667.072 4.947c.06 1.277.261 2.148.558 2.913.306.788.717 1.459 1.384 2.126.667.666 1.336 1.079 2.126 1.384.766.296 1.636.499 2.913.558C8.333 23.988 8.74 24 12 24s3.667-.015 4.947-.072c1.277-.06 2.148-.262 2.913-.558.788-.306 1.459-.718 2.126-1.384.666-.667 1.079-1.335 1.384-2.126.296-.765.499-1.636.558-2.913.06-1.28.072-1.687.072-4.947s-.015-3.667-.072-4.947c-.06-1.277-.262-2.149-.558-2.913-.306-.789-.718-1.459-1.384-2.126C21.319 1.347 20.651.935 19.86.63c-.765-.297-1.636-.499-2.913-.558C15.667.012 15.26 0 12 0zm0 2.16c3.203 0 3.585.016 4.85.071 1.17.055 1.805.249 2.227.415.562.217.96.477 1.382.896.419.42.679.819.896 1.381.164.422.36 1.057.413 2.227.057 1.266.07 1.646.07 4.85s-.015 3.585-.074 4.85c-.061 1.17-.256 1.805-.421 2.227-.224.562-.479.96-.899 1.382-.419.419-.824.679-1.38.896-.42.164-1.065.36-2.235.413-1.274.057-1.649.07-4.859.07-3.211 0-3.586-.015-4.859-.074-1.171-.061-1.816-.256-2.236-.421-.569-.224-.96-.479-1.379-.899-.421-.419-.69-.824-.9-1.38-.165-.42-.359-1.065-.42-2.235-.045-1.26-.061-1.649-.061-4.844 0-3.196.016-3.586.061-4.861.061-1.17.255-1.814.42-2.234.21-.57.479-.96.9-1.381.419-.419.81-.689 1.379-.898.42-.166 1.051-.361 2.221-.421 1.275-.045 1.65-.06 4.859-.06l.045.03zm0 3.678c-3.405 0-6.162 2.76-6.162 6.162 0 3.405 2.757 6.162 6.162 6.162 3.405 0 6.162-2.757 6.162-6.162 0-3.402-2.757-6.162-6.162-6.162zM12 16c-2.21 0-4-1.79-4-4s1.79-4 4-4 4 1.79 4 4-1.79 4-4 4zm7.846-10.405c0 .795-.646 1.44-1.44 1.44-.795 0-1.44-.646-1.44-1.44 0-.794.646-1.439 1.44-1.439.793-.001 1.44.645 1.44 1.439z" />
    </svg>
);

const LinkedInIcon = () => (
    <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
    </svg>
);

const EmailIcon = () => (
    <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
        <path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z" />
    </svg>
);

type ContactMethod = "email" | "whatsapp" | "instagram" | "linkedin";

export default function Contact() {
    const [activeMethod, setActiveMethod] = useState<ContactMethod>("email");

    const themes = {
        email: {
            color: "text-[#a855f7]", // purple
            bgIcon: "bg-[#a855f7]/20",
            glow: "rgba(168,85,247,0.15)",
            borderActive: "border-[#a855f7]/50",
            gradient: "from-[#a855f7] to-[#8b5cf6]",
            title: "EMAIL",
            subtitle: "owner00@gmail.com",
            icon: <EmailIcon />
        },
        whatsapp: {
            color: "text-[#10b981]", // green
            bgIcon: "bg-[#10b981]/20",
            glow: "rgba(16,185,129,0.15)",
            borderActive: "border-[#10b981]/50",
            gradient: "from-[#10b981] to-[#059669]",
            title: "PHONE / WHATSAPP",
            subtitle: "+91 1111111111",
            icon: <WhatsAppIcon />
        },
        instagram: {
            color: "text-[#ec4899]", // pink
            bgIcon: "bg-[#ec4899]/20",
            glow: "rgba(236,72,153,0.15)",
            borderActive: "border-[#ec4899]/50",
            gradient: "from-[#ec4899] to-[#db2777]",
            title: "INSTAGRAM",
            subtitle: "@owner.agency",
            icon: <InstagramIcon />
        },
        linkedin: {
            color: "text-[#3b82f6]", // blue
            bgIcon: "bg-[#3b82f6]/20",
            glow: "rgba(59,130,246,0.15)",
            borderActive: "border-[#3b82f6]/50",
            gradient: "from-[#3b82f6] to-[#2563eb]",
            title: "LINKEDIN / LOCATION",
            subtitle: "Maharashtra, India — Remote Worldwide",
            icon: <LinkedInIcon />
        }
    };

    const currentTheme = themes[activeMethod];

    return (
        <section id="contact" className="py-24 relative overflow-hidden bg-background">
            {/* Dynamic Background Aura */}
            <motion.div
                animate={{ backgroundColor: currentTheme.glow }}
                transition={{ duration: 1 }}
                className="absolute top-1/2 left-1/2 w-[800px] h-[800px] rounded-full blur-[200px] pointer-events-none -translate-x-1/2 -translate-y-1/2"
            />

            <div className="container mx-auto px-6 lg:px-12 relative z-10 max-w-[1200px]">
                {/* Top Centered Header */}
                <div className="text-center mb-16">
                    <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold font-heading mb-6 tracking-tight">
                        Let's build something <span className="text-gradient">amazing</span>
                    </h2>
                    <p className="text-lg md:text-xl text-white/50 font-body max-w-2xl mx-auto leading-relaxed">
                        Have a project in mind? I'd love to hear about it. Send me a message and I'll get back to you within 24 hours.
                    </p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.5fr] gap-12 lg:gap-20">

                    {/* Left Side: Contact Methods List */}
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                        className="flex flex-col"
                    >
                        <h3 className="text-2xl font-bold font-heading mb-4 text-white">Get in touch</h3>
                        <p className="text-white/50 font-body mb-8 leading-relaxed">
                            Whether you need a full-stack web app, a slick UI redesign, or an AI feature added to your product — I'm here to help you ship something great.
                        </p>

                        <div className="flex flex-col gap-4">
                            {(Object.keys(themes) as ContactMethod[]).map((method) => {
                                const theme = themes[method];
                                const isActive = activeMethod === method;
                                return (
                                    <div
                                        key={method}
                                        onClick={() => setActiveMethod(method)}
                                        className={`flex items-center gap-5 p-4 rounded-3xl cursor-pointer transition-all duration-300 border ${isActive
                                            ? `bg-white/5 ${theme.borderActive} shadow-lg scale-100`
                                            : "bg-transparent border-white/5 hover:border-white/10 hover:bg-white/5 scale-95 origin-left"
                                            }`}
                                    >
                                        <div className={`w-12 h-12 rounded-xl flex items-center justify-center transition-colors ${isActive ? theme.bgIcon : "bg-white/5"} ${isActive ? theme.color : "text-white/50"}`}>
                                            {theme.icon}
                                        </div>
                                        <div>
                                            <div className="text-[11px] font-bold tracking-widest uppercase text-white/40 mb-1">{theme.title}</div>
                                            <div className={`font-semibold text-sm md:text-base transition-colors ${isActive ? "text-white" : "text-white/70"}`}>
                                                {theme.subtitle}
                                            </div>
                                        </div>
                                    </div>
                                )
                            })}
                        </div>

                        <div className="mt-12 text-xs font-bold tracking-widest text-white/30 uppercase">
                            Follow Me
                        </div>
                    </motion.div>

                    {/* Right Side: Detailed Inquiry Form */}
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                        className="relative"
                    >
                        <motion.div
                            animate={{ borderColor: currentTheme.glow.replace('0.15', '0.4') }}
                            className="bg-[#080b14] border p-8 md:p-10 rounded-[2rem] relative z-10 transition-colors duration-500 shadow-2xl"
                        >
                            <form
                                onSubmit={(e) => {
                                    e.preventDefault();
                                    alert("Thank you! Your message has been sent successfully.");
                                }}
                                className="flex flex-col gap-6"
                            >

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <div className="flex flex-col gap-2">
                                        <label className="text-[10px] font-bold uppercase tracking-widest text-white/40 ml-1">Your Name *</label>
                                        <input
                                            type="text"
                                            placeholder="John Smith"
                                            className="w-full bg-[#111524] border border-white/5 rounded-2xl px-5 py-4 text-white text-sm placeholder-white/20 focus:outline-none focus:border-white/20 transition-all"
                                        />
                                    </div>
                                    <div className="flex flex-col gap-2">
                                        <label className="text-[10px] font-bold uppercase tracking-widest text-white/40 ml-1">Email Address *</label>
                                        <input
                                            type="email"
                                            placeholder="john@company.com"
                                            className="w-full bg-[#111524] border border-white/5 rounded-2xl px-5 py-4 text-white text-sm placeholder-white/20 focus:outline-none focus:border-white/20 transition-all"
                                        />
                                    </div>
                                </div>

                                <div className="flex flex-col gap-2">
                                    <label className="text-[10px] font-bold uppercase tracking-widest text-white/40 ml-1">Subject</label>
                                    <input
                                        type="text"
                                        placeholder="Project Inquiry — SaaS Dashboard"
                                        className="w-full bg-[#111524] border border-white/5 rounded-2xl px-5 py-4 text-white text-sm placeholder-white/20 focus:outline-none focus:border-white/20 transition-all"
                                    />
                                </div>

                                <div className="flex flex-col gap-2 relative">
                                    <label className="text-[10px] font-bold uppercase tracking-widest text-white/40 ml-1">Project Budget</label>
                                    <div className="relative">
                                        <select className="w-full bg-[#111524] border border-white/5 rounded-2xl px-5 py-4 text-white text-sm appearance-none focus:outline-none focus:border-white/20 transition-all select-dropdown-arrow">
                                            <option value="1k">&lt; $1,000</option>
                                            <option value="1k-5k">$1,000 - $5,000</option>
                                            <option value="5k+">$5,000+</option>
                                        </select>
                                        <ChevronDown className="absolute right-5 top-1/2 -translate-y-1/2 w-4 h-4 text-white/40 pointer-events-none" />
                                    </div>
                                </div>

                                <div className="flex flex-col gap-2">
                                    <label className="text-[10px] font-bold uppercase tracking-widest text-white/40 ml-1">Message *</label>
                                    <textarea
                                        rows={5}
                                        placeholder="Tell me about your project — what you want to build, your timeline, and any technical requirements..."
                                        className="w-full bg-[#111524] border border-white/5 rounded-2xl px-5 py-4 text-white text-sm placeholder-white/20 focus:outline-none focus:border-white/20 transition-all resize-none"
                                    ></textarea>
                                </div>

                                <div className="pt-4">
                                    <motion.button
                                        whileHover={{ scale: 1.02 }}
                                        whileTap={{ scale: 0.98 }}
                                        type="submit"
                                        className={`w-full group relative inline-flex items-center justify-center px-8 py-4 font-bold text-white transition-all bg-gradient-to-r rounded-2xl overflow-hidden shadow-lg ${currentTheme.gradient}`}
                                    >
                                        <span className="relative flex items-center gap-2 text-sm uppercase tracking-wider">
                                            Send Message <Send className="w-4 h-4 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                                        </span>
                                    </motion.button>
                                </div>
                            </form>
                        </motion.div>
                    </motion.div>

                </div>
            </div>
        </section>
    );
}
