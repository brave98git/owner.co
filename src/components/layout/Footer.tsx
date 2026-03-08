"use client";

import Link from "next/link";
import { Zap, ArrowRight, ArrowUp } from "lucide-react";

// Social Icons SVGs
const GithubIcon = () => (
    <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
        <path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0112 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z" />
    </svg>
);

const LinkedInIcon = () => (
    <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
    </svg>
);

const TwitterIcon = () => (
    <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
        <path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723 10.054 10.054 0 01-3.127 1.184 4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z" />
    </svg>
);

const YouTubeIcon = () => (
    <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
        <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
    </svg>
);

export default function Footer() {
    const scrollToTop = () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    return (
        <footer className="bg-[#030510] pt-24 pb-12 overflow-hidden relative border-t border-white/5">
            <div className="container mx-auto px-6 lg:px-12 relative z-10 max-w-[1200px]">

                {/* Top Banner Call to Action */}
                <div className="w-full bg-[#110f22] border border-[#2d254c] rounded-2xl p-8 md:p-12 flex flex-col md:flex-row items-center justify-between gap-6 mb-20 shadow-[0_10px_40px_-10px_rgba(124,58,237,0.1)]">
                    <div>
                        <h3 className="text-2xl md:text-3xl font-bold font-heading text-white mb-2">Have a project in mind?</h3>
                        <p className="text-white/60 text-lg">Let's build something amazing together.</p>
                    </div>
                    <Link href="#contact" className="shrink-0 bg-[#a855f7] hover:bg-[#9333ea] text-white font-bold py-4 px-8 rounded-full transition-all duration-300 flex items-center gap-2">
                        Start a Conversation <ArrowRight className="w-4 h-4 ml-1" />
                    </Link>
                </div>

                {/* Main Footer Links */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 lg:gap-8 mb-20">

                    {/* Brand Column */}
                    <div className="lg:col-span-5 pr-0 lg:pr-12">
                        <Link href="/" className="flex items-center gap-3 mb-6 inline-flex">
                            <div className="w-8 h-8 rounded-md bg-[#a855f7] flex items-center justify-center shadow-[0_0_15px_-3px_rgba(168,85,247,0.5)]">
                                <Zap className="w-4 h-4 text-white" fill="currentColor" />
                            </div>
                            <span className="font-heading font-bold text-2xl tracking-wide text-white">
                                OWNER<span className="text-white/80">.</span>
                            </span>
                        </Link>
                        <p className="text-white/50 text-base leading-relaxed mb-8 max-w-sm">
                            Crafting digital experiences that inspire, convert, and scale. Available for freelance work worldwide.
                        </p>

                        {/* Social Icons */}
                        <div className="flex items-center gap-4">
                            {[
                                { icon: <GithubIcon />, link: "#" },
                                { icon: <LinkedInIcon />, link: "#" },
                                { icon: <TwitterIcon />, link: "#" },
                                { icon: <YouTubeIcon />, link: "#" }
                            ].map((social, idx) => (
                                <a
                                    key={idx}
                                    href={social.link}
                                    className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center text-white/60 hover:text-white hover:border-white/50 hover:bg-white/5 transition-all"
                                >
                                    {social.icon}
                                </a>
                            ))}
                        </div>
                    </div>

                    {/* Services Column */}
                    <div className="lg:col-span-2">
                        <h4 className="text-white/40 text-xs font-bold tracking-widest uppercase mb-8">Services</h4>
                        <ul className="space-y-5 text-white/70 text-[15px] font-medium">
                            <li><Link href="#services" className="hover:text-white transition-colors">Web Development</Link></li>
                            <li><Link href="#services" className="hover:text-white transition-colors">UI/UX Design</Link></li>
                            <li><Link href="#services" className="hover:text-white transition-colors">AI Integration</Link></li>
                            <li><Link href="#services" className="hover:text-white transition-colors">Automation</Link></li>
                        </ul>
                    </div>

                    {/* Navigation Column */}
                    <div className="lg:col-span-2">
                        <h4 className="text-white/40 text-xs font-bold tracking-widest uppercase mb-8">Navigation</h4>
                        <ul className="space-y-5 text-white/70 text-[15px] font-medium">
                            <li><Link href="#about" className="hover:text-white transition-colors">About</Link></li>
                            <li><Link href="#portfolio" className="hover:text-white transition-colors">Portfolio</Link></li>
                            <li><Link href="#testimonials" className="hover:text-white transition-colors">Testimonials</Link></li>
                            <li><Link href="#pricing" className="hover:text-white transition-colors">Pricing</Link></li>
                        </ul>
                    </div>

                    {/* Contact Column */}
                    <div className="lg:col-span-3">
                        <h4 className="text-white/40 text-xs font-bold tracking-widest uppercase mb-8">Contact</h4>
                        <ul className="space-y-5 text-white/70 text-[15px] font-medium">
                            <li><Link href="#contact" className="hover:text-white transition-colors">Start a Project</Link></li>
                            <li><a href="mailto:owner00@gmail.com" className="hover:text-white transition-colors">owner00@gmail.com</a></li>
                            <li><a href="tel:+911111111111" className="hover:text-white transition-colors">+91 11111 11111</a></li>
                        </ul>
                    </div>

                </div>

                {/* Bottom Bar */}
                <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row items-center justify-between gap-6">
                    <p className="text-white/40 text-sm">
                        &copy; 2026 OWNER Digital Agency. All rights reserved. Built with Next.js & ❤️
                    </p>

                    <button
                        onClick={scrollToTop}
                        className="flex items-center gap-2 text-white/40 hover:text-white transition-colors text-sm group"
                    >
                        Back to top
                        <span className="w-8 h-8 rounded-full border border-white/20 flex items-center justify-center group-hover:border-white/50 group-hover:bg-white/5 transition-all">
                            <ArrowUp className="w-3.5 h-3.5" />
                        </span>
                    </button>
                </div>

            </div>
        </footer>
    );
}
