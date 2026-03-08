"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Menu, X, Zap, Rocket } from "lucide-react";

export default function Navbar() {
    const [scrolled, setScrolled] = useState(false);
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const [hoveredLink, setHoveredLink] = useState<string | null>(null);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 50);
        };

        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    const navLinks = [
        { name: "Home", href: "/" },
        { name: "About", href: "#about" },
        { name: "Services", href: "#services" },
        { name: "Portfolio", href: "#portfolio" },
        { name: "Pricing", href: "#pricing" },
        { name: "FAQ", href: "#faq" },
        { name: "Contact", href: "#contact" },
    ];

    return (
        <motion.header
            initial={{ y: -100 }}
            animate={{ y: 0 }}
            transition={{ type: "spring", stiffness: 100, damping: 20 }}
            className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? "glass-nav py-4" : "bg-transparent py-6"
                }`}
        >
            <div className="container mx-auto px-6 lg:px-12 flex items-center justify-between">
                {/* Logo */}
                <Link href="/" className="flex items-center gap-2 group">
                    <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary-purple to-primary-cyan flex items-center justify-center p-[2px]">
                        <div className="w-full h-full bg-background rounded-xl flex items-center justify-center group-hover:bg-transparent transition-colors duration-300">
                            <Zap className="w-5 h-5 text-white" />
                        </div>
                    </div>
                    <span className="font-heading font-bold text-2xl tracking-wider text-white">
                        OWNER
                    </span>
                </Link>

                {/* Desktop Menu */}
                <nav className="hidden lg:flex items-center gap-8 relative" onMouseLeave={() => setHoveredLink(null)}>
                    {navLinks.map((link) => (
                        <Link
                            key={link.name}
                            href={link.href}
                            onMouseEnter={() => setHoveredLink(link.name)}
                            className="relative text-white/70 hover:text-white transition-colors duration-300 font-medium text-sm tracking-wide py-2 px-1"
                        >
                            {link.name}
                            {hoveredLink === link.name && (
                                <motion.span
                                    layoutId="navbar-hover"
                                    className="absolute bottom-0 left-0 w-full h-[2px] bg-primary-cyan shadow-[0_0_8px_rgba(6,182,212,0.8)]"
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    exit={{ opacity: 0 }}
                                    transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                                />
                            )}
                        </Link>
                    ))}
                </nav>

                {/* CTA Button */}
                <div className="hidden lg:block">
                    <Link
                        href="#contact"
                        className="group relative inline-flex items-center justify-center px-6 py-2.5 font-semibold text-white transition-all duration-200 bg-background border border-white/20 rounded-full hover:bg-white/5 hover:border-primary-cyan overflow-hidden"
                    >
                        <span className="absolute inset-0 w-full h-full -mt-1 rounded-lg opacity-30 bg-gradient-to-b from-transparent via-transparent to-primary-cyan group-hover:opacity-100 transition-opacity"></span>
                        <span className="relative flex items-center gap-2">
                            <Rocket className="w-5 h-5" /> Start Your Project
                        </span>
                    </Link>
                </div>

                {/* Mobile Menu Toggle */}
                <button
                    className="lg:hidden text-white p-2 focus:outline-none"
                    onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                >
                    {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
                </button>
            </div>

            {/* Mobile Menu Dropdown */}
            {mobileMenuOpen && (
                <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    className="lg:hidden glass-nav border-t border-white/10 mt-4"
                >
                    <div className="container mx-auto px-6 py-4 flex flex-col gap-4">
                        {navLinks.map((link) => (
                            <Link
                                key={link.name}
                                href={link.href}
                                onClick={() => setMobileMenuOpen(false)}
                                className="text-white/80 hover:text-primary-cyan py-2 text-lg font-medium border-b border-white/5"
                            >
                                {link.name}
                            </Link>
                        ))}
                        <Link
                            href="#contact"
                            onClick={() => setMobileMenuOpen(false)}
                            className="mt-4 px-6 py-3 rounded-xl bg-gradient-to-r from-primary-purple to-primary-cyan text-white text-center font-semibold"
                        >
                            Start Your Project
                        </Link>
                    </div>
                </motion.div>
            )}
        </motion.header>
    );
}
