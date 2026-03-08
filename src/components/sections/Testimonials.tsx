"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence, Variants } from "framer-motion";
import { ChevronLeft, ChevronRight, Star, Quote } from "lucide-react";

const testimonials = [
    {
        id: 1,
        content: "Owner delivered our entire SaaS platform in record time. Stunning UI and flawless performance. It feels like a completely different product now.",
        author: "Sarah Jenkins",
        role: "CEO",
        company: "TechNova",
        rating: 5,
        image: "SJ"
    },
    {
        id: 2,
        content: "The level of detail and motion design they brought to our landing page increased our conversion rate by over 40% in just two weeks.",
        author: "David Chen",
        role: "Founder",
        company: "DataSync",
        rating: 5,
        image: "DC"
    },
    {
        id: 3,
        content: "We hired them for a complex AI integration and they exceeded expectations. The interface is intuitive, and the engineering is top-notch.",
        author: "Elena Rodriguez",
        role: "CTO",
        company: "InnovateAI",
        rating: 5,
        image: "ER"
    }
];

export default function Testimonials() {
    const [currentIndex, setCurrentIndex] = useState(0);
    const [direction, setDirection] = useState(1); // 1 is right, -1 is left

    useEffect(() => {
        const timer = setInterval(() => {
            next();
        }, 6000);
        return () => clearInterval(timer);
    }, [currentIndex]);

    const slideVariants: Variants = {
        hiddenRight: { x: 50, opacity: 0 },
        hiddenLeft: { x: -50, opacity: 0 },
        visible: {
            x: 0,
            opacity: 1,
            transition: { duration: 0.6, ease: "easeInOut" }
        },
        exitRight: {
            x: 50,
            opacity: 0,
            transition: { duration: 0.6, ease: "easeInOut" }
        },
        exitLeft: {
            x: -50,
            opacity: 0,
            transition: { duration: 0.6, ease: "easeInOut" }
        }
    };

    const next = () => {
        setDirection(1);
        setCurrentIndex((prev) => (prev === testimonials.length - 1 ? 0 : prev + 1));
    };

    const prev = () => {
        setDirection(-1);
        setCurrentIndex((prev) => (prev === 0 ? testimonials.length - 1 : prev - 1));
    };

    return (
        <section className="py-24 relative overflow-hidden bg-[#02040b]">
            {/* Background elements */}
            <div className="absolute top-1/2 right-0 w-[600px] h-[600px] bg-primary-blue/5 rounded-full blur-[120px] pointer-events-none -translate-y-1/2" />

            <div className="container mx-auto px-6 lg:px-12 relative z-10">
                <div className="text-center max-w-3xl mx-auto mb-16">
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-3xl md:text-5xl font-bold font-heading mb-6"
                    >
                        What Our <span className="text-gradient">Clients Say</span>
                    </motion.h2>
                </div>

                <div className="max-w-4xl mx-auto">
                    <div className="relative glass-card border-[0.5px] border-white/10 p-8 md:p-12 min-h-[400px] flex items-center shadow-2xl overflow-hidden rounded-[2rem]">

                        <Quote className="absolute top-8 left-8 w-24 h-24 text-white/5 rotate-180" />

                        <AnimatePresence mode="wait" custom={direction}>
                            <motion.div
                                key={currentIndex}
                                custom={direction}
                                variants={slideVariants}
                                initial={direction === 1 ? "hiddenRight" : "hiddenLeft"}
                                animate="visible"
                                exit={direction === 1 ? "exitLeft" : "exitRight"}
                                className="w-full relative z-10"
                            >
                                <div className="flex flex-col items-center text-center">
                                    <div className="flex gap-1 mb-8">
                                        {[...Array(testimonials[currentIndex].rating)].map((_, i) => (
                                            <Star key={i} className="w-5 h-5 fill-yellow-500 text-yellow-500" />
                                        ))}
                                    </div>

                                    <p className="text-xl md:text-3xl font-body text-white/90 leading-relaxed mb-6 md:mb-10 max-w-3xl font-light px-2">
                                        "{testimonials[currentIndex].content}"
                                    </p>

                                    <div className="flex items-center gap-4">
                                        <div className="w-14 h-14 rounded-full bg-gradient-to-br from-primary-purple to-primary-cyan flex items-center justify-center p-[2px]">
                                            <div className="w-full h-full bg-[#0a0f25] rounded-full flex items-center justify-center font-bold text-white tracking-wider">
                                                {testimonials[currentIndex].image}
                                            </div>
                                        </div>
                                        <div className="text-left">
                                            <div className="font-bold text-white text-lg">{testimonials[currentIndex].author}</div>
                                            <div className="text-primary-cyan text-sm font-medium">{testimonials[currentIndex].role}, {testimonials[currentIndex].company}</div>
                                        </div>
                                    </div>
                                </div>
                            </motion.div>
                        </AnimatePresence>

                        {/* Carousel Controls */}
                        <button
                            onClick={prev}
                            className="absolute left-4 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full glass-card border border-white/10 flex items-center justify-center text-white/70 hover:text-white hover:bg-white/10 hover:border-white/20 transition-all z-20 hidden md:flex"
                        >
                            <ChevronLeft className="w-6 h-6" />
                        </button>
                        <button
                            onClick={next}
                            className="absolute right-4 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full glass-card border border-white/10 flex items-center justify-center text-white/70 hover:text-white hover:bg-white/10 hover:border-white/20 transition-all z-20 hidden md:flex"
                        >
                            <ChevronRight className="w-6 h-6" />
                        </button>

                        {/* Pagination Dots */}
                        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-2 z-20">
                            {testimonials.map((_, idx) => (
                                <button
                                    key={idx}
                                    onClick={() => {
                                        setDirection(idx > currentIndex ? 1 : -1);
                                        setCurrentIndex(idx);
                                    }}
                                    className={`h-2 rounded-full transition-all duration-300 ${idx === currentIndex
                                        ? "w-8 bg-primary-cyan shadow-[0_0_10px_rgba(34,211,238,0.5)]"
                                        : "w-2 bg-white/20 hover:bg-white/40"
                                        }`}
                                />
                            ))}
                        </div>

                    </div>
                </div>
            </div>
        </section>
    );
}
