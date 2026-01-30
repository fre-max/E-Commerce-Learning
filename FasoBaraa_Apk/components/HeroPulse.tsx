"use client";

import { AnimatePresence, motion, useScroll, useTransform } from "framer-motion";
import {
    Activity,
    ArrowRight,
    Bot,
    Code2,
    Database,
    Globe,
    LayoutDashboard,
    MessageSquare,
    Search,
    Shield,
    Sparkles,
    Zap
} from "lucide-react";
import Link from "next/link";
import React, { useEffect, useState } from "react";

// --- Components Helpers ---

const PulseLogo = () => (
    <div className="relative flex items-center justify-center">
        <motion.div
            animate={{
                scale: [1, 1.2, 1],
                opacity: [0.5, 1, 0.5],
            }}
            transition={{
                duration: 2,
                repeat: Infinity,
                ease: "easeInOut",
            }}
            className="absolute w-10 h-10 bg-red-500/30 rounded-full blur-md"
        />
        <Activity className="w-8 h-8 text-red-500 relative z-10" />
    </div>
);

const NavLink = ({ href, children }: { href: string; children: React.ReactNode }) => (
    <Link
        href={href}
        className="relative group text-gray-400 hover:text-white transition-colors text-sm font-medium tracking-wide"
    >
        {children}
        <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-red-500 via-yellow-500 to-green-500 transition-all group-hover:w-full" />
    </Link>
);

const BeamButton = ({ children, className = "", ...props }: any) => (
    <button
        className={`relative group px-8 py-4 rounded-full bg-red-950/20 overflow-hidden ${className}`}
        {...props}
    >
        <div className="absolute inset-0 w-full h-full bg-gradient-to-r from-transparent via-yellow-500/50 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-in-out" />
        <div className="absolute inset-[1px] rounded-full bg-black/90 flex items-center justify-center">
            <div className="relative z-10 font-bold text-white flex items-center gap-2">
                {children}
            </div>
        </div>
        {/* Glow effect around button */}
        <div className="absolute -inset-1 bg-gradient-to-r from-red-600 via-yellow-500 to-green-600 rounded-full opacity-20 group-hover:opacity-60 blur transition-opacity" />
    </button>
);

const TechBadge = ({ icon: Icon, label }: { icon: any; label: string }) => (
    <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/5 border border-white/10 backdrop-blur-sm group hover:border-yellow-500/50 transition-colors">
        <Icon className="w-3 h-3 text-yellow-400" />
        <span className="text-xs text-gray-300 font-mono group-hover:text-white transition-colors">{label}</span>
    </div>
);

// --- Background Effects ---

const GridBackground = () => (
    <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
        {/* Base Grid */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#1f2937_1px,transparent_1px),linear-gradient(to_bottom,#1f2937_1px,transparent_1px)] bg-[size:40px_40px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)] opacity-20" />

        {/* Moving Scanline */}
        <motion.div
            initial={{ top: "-10%" }}
            animate={{ top: "110%" }}
            transition={{
                duration: 8,
                repeat: Infinity,
                ease: "linear",
            }}
            className="absolute left-0 right-0 h-1 bg-gradient-to-r from-transparent via-green-500/50 to-transparent blur-sm opacity-30"
        />
    </div>
);

const EcgLine = () => {
    return (
        <div className="absolute top-1/2 left-0 w-full h-32 -translate-y-1/2 overflow-hidden pointer-events-none opacity-20 z-0">
            <svg viewBox="0 0 1000 100" className="w-full h-full" preserveAspectRatio="none">
                <motion.path
                    d="M0,50 L100,50 L110,20 L120,80 L130,50 L200,50 L210,10 L230,90 L240,50 L350,50 L360,30 L370,70 L380,50 L1000,50"
                    fill="none"
                    stroke="url(#ecgGradient)"
                    strokeWidth="2"
                    initial={{ pathLength: 0, opacity: 0 }}
                    animate={{ pathLength: 1, opacity: 1 }}
                    transition={{ duration: 2, repeat: Infinity, ease: "linear", repeatType: "loop" }}
                />
                <defs>
                    <linearGradient id="ecgGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                        <stop offset="0%" stopColor="transparent" />
                        <stop offset="30%" stopColor="#ef4444" /> {/* Red */}
                        <stop offset="50%" stopColor="#eab308" /> {/* Yellow */}
                        <stop offset="70%" stopColor="#22c55e" /> {/* Green */}
                        <stop offset="100%" stopColor="transparent" />
                    </linearGradient>
                </defs>
            </svg>
        </div>
    )
}


// --- Main Component ---

export default function HeroPulse() {
    const [isLoaded, setIsLoaded] = useState(false);
    const { scrollY } = useScroll();
    const opacity = useTransform(scrollY, [0, 30], [0, 1]);

    useEffect(() => {
        setIsLoaded(true);
    }, []);

    const marqueeIcons = [
        { Icon: Zap, label: "Fast" },
        { Icon: Shield, label: "Secure" },
        { Icon: Bot, label: "AI Powered" },
        { Icon: Search, label: "Smart Search" },
        { Icon: Globe, label: "Local Ops" },
        { Icon: Database, label: "Data Driven" },
        { Icon: MessageSquare, label: "Instant Chat" },
        { Icon: LayoutDashboard, label: "Analytics" },
    ];

    return (
        <div className="relative w-full  min-h-screen bg-[#f8f7f7] text-black overflow-hidden font-sans selection:bg-yellow-500/30">
            {/* Tour SVG en arrière-plan complet */}
            {/* <ReactSVG
                src="/SVG/Home_Tour.svg"
                className="absolute  inset-0 w-full h-7xl pointer-events-none right-0   [&_svg]:object-cover fill-transparent stroke-6 stroke-gray-400 opacity-50"
            /> */}
            {/* Curtain Reveal Animation */}
            <AnimatePresence>
                {!isLoaded && (
                    <motion.div className="fixed inset-0 z-50 flex">
                        <motion.div
                            initial={{ x: 0 }}
                            animate={{ x: "-100%" }}
                            transition={{ duration: 1, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
                            className="w-1/2 h-full bg-black border-r border-red-900/30"
                        />
                        <motion.div
                            initial={{ x: 0 }}
                            animate={{ x: "100%" }}
                            transition={{ duration: 1, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
                            className="w-1/2 h-full bg-black border-l border-green-900/30"
                        />
                        <motion.div
                            initial={{ opacity: 1, scaleY: 0 }}
                            animate={{ opacity: 0, scaleY: 1.5 }}
                            transition={{ duration: 0.8 }}
                            className="absolute inset-0 bg-gradient-to-b from-red-600 via-yellow-500 to-green-600 blur-3xl opacity-20 pointer-events-none"
                        />
                    </motion.div>
                )}
            </AnimatePresence>

            <GridBackground />
            <EcgLine />

            {/* Navbar */}
            {/* <motion.nav
                initial={{ y: -100 }}
                animate={{ y: 0 }}
                transition={{ delay: 1.2, duration: 0.8 }}
                className="fixed top-0 left-0 right-0 z-40 border-b border-white/5 bg-black/50 backdrop-blur-md"
            >
                <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                        <PulseLogo />
                        <span className="text-xl font-bold tracking-tighter bg-clip-text text-transparent bg-gradient-to-r from-red-500 via-yellow-500 to-green-500">
                            Faso Baraa
                        </span>
                    </div>

                    <div className="hidden md:flex items-center gap-8">
                        <NavLink href="/Offres">Opportunités</NavLink>
                        <NavLink href="/Candidat/Mon_CV">CV IA</NavLink>
                        <NavLink href="/Blog">Blog</NavLink>
                        <Link href="/Inscription">
                            <button className="px-5 py-2 rounded-full bg-white/5 hover:bg-white/10 text-yellow-400 border border-yellow-500/20 transition-all text-sm font-semibold hover:border-yellow-500/50">
                                Connexion
                            </button>
                        </Link>
                    </div>

                    <button className="md:hidden text-gray-300">
                        <Menu className="w-6 h-6" />
                    </button>
                </div>
            </motion.nav> */}

            {/* Main Content */}
            <main className="relative z-10 pt-32 pb-20 px-6 max-w-7xl mx-auto flex flex-col lg:flex-row items-center justify-between gap-12 lg:gap-20 min-h-screen">

                {/* Left Column: Text & CTA */}
                <div className="flex-1 max-w-2xl text-center lg:text-left pt-20 lg:pt-0">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 1.4 }}
                        className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-red-900/10 border border-red-500/30 text-red-400 text-sm font-medium mb-8"
                    >
                        <span className="relative flex h-2 w-2">
                            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
                            <span className="relative inline-flex rounded-full h-2 w-2 bg-red-500"></span>
                        </span>
                        Opportunités locales en temps réel
                    </motion.div>

                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 1.6 }}
                        className="text-5xl md:text-7xl font-bold leading-tight mb-6 tracking-tight"
                    >
                        Saisissez les
                        <br />
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-500 via-yellow-400 to-green-500">
                            Opportunités
                        </span>
                    </motion.h1>

                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 1.8 }}
                        className="text-lg md:text-xl text-gray-400 mb-10 leading-relaxed max-w-xl mx-auto lg:mx-0"
                    >
                        Faso Baraa centralise pour vous les offres d'emploi du Burkina Faso, collectées sur <span className="text-white font-semibold">Facebook, TikTok</span> et plus encore. Boostez votre carrière avec notre <span className="text-yellow-400">Assistant IA</span>.
                    </motion.p>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 2.0 }}
                        className="flex flex-col sm:flex-row items-center gap-4 justify-center lg:justify-start"
                    >
                        <Link href="/Offres">
                            <BeamButton>
                                Explorer les Offres <ArrowRight className="w-4 h-4" />
                            </BeamButton>
                        </Link>
                        <Link href="/Inscription">
                            <button className="px-8 py-4 rounded-full text-gray-400 hover:text-white font-medium transition-colors hover:bg-white/5">
                                Créer un compte gratuit
                            </button>
                        </Link>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 2.5 }}
                        className="mt-12 flex items-center justify-center lg:justify-start gap-4 text-sm text-gray-500 font-mono"
                    >
                        <Code2 className="w-4 h-4 text-green-500" />
                        <span>Powered by Advanced AI Algorithms</span>
                    </motion.div>
                </div>

                {/* Right Column: Abstract Dashboard */}
                <div className="flex-1 w-full max-w-lg lg:max-w-none perspective-1000 relative">
                    <motion.div
                        initial={{ opacity: 0, rotateX: 20, rotateY: -20 }}
                        animate={{ opacity: 1, rotateX: 5, rotateY: -5 }}
                        transition={{ delay: 2, duration: 1.5, ease: "easeOut" }}
                        className="relative z-10"
                        style={{ transformStyle: "preserve-3d" }}
                    >
                        {/* Main Card */}
                        <div className="bg-gray-900/80 border border-white/10 rounded-2xl p-6 backdrop-blur-xl shadow-2xl shadow-green-900/20">
                            {/* Header */}
                            <div className="flex items-center justify-between mb-8 border-b border-white/5 pb-4">
                                <div className="flex items-center gap-3">
                                    <div className="w-3 h-3 rounded-full bg-red-500" />
                                    <div className="w-3 h-3 rounded-full bg-yellow-500" />
                                    <div className="w-3 h-3 rounded-full bg-green-500" />
                                </div>
                                <div className="text-xs font-mono text-gray-500">Live Feed • Ouagadougou</div>
                            </div>

                            {/* Content Placeholder */}
                            <div className="space-y-4">
                                {/* Fake Job Item 1 */}
                                <motion.div
                                    animate={{ x: [0, 5, 0] }}
                                    transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                                    className="bg-white/5 p-4 rounded-lg border border-white/5 flex items-center gap-4 group hover:border-green-500/30 transition-colors"
                                >
                                    <div className="w-10 h-10 rounded-full bg-green-500/20 flex items-center justify-center">
                                        <BriefcaseIcon className="w-5 h-5 text-green-400" />
                                    </div>
                                    <div className="flex-1">
                                        <div className="h-2 w-24 bg-white/20 rounded mb-2" />
                                        <div className="h-2 w-16 bg-white/10 rounded" />
                                    </div>
                                    <div className="text-xs text-green-400 font-mono">+98% Match</div>
                                </motion.div>

                                {/* Fake Job Item 2 */}
                                <motion.div
                                    animate={{ x: [0, -5, 0] }}
                                    transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
                                    className="bg-white/5 p-4 rounded-lg border border-white/5 flex items-center gap-4 group hover:border-yellow-500/30 transition-colors"
                                >
                                    <div className="w-10 h-10 rounded-full bg-yellow-500/20 flex items-center justify-center">
                                        <Bot className="w-5 h-5 text-yellow-400" />
                                    </div>
                                    <div className="flex-1">
                                        <div className="h-2 w-32 bg-white/20 rounded mb-2" />
                                        <div className="h-2 w-20 bg-white/10 rounded" />
                                    </div>
                                    <div className="text-xs text-yellow-400 font-mono">IA Analysis</div>
                                </motion.div>

                                {/* Fake Graph */}
                                <div className="pt-4 flex items-end gap-2 h-24 mt-4 border-t border-white/5">
                                    {[40, 70, 45, 90, 60, 80, 50].map((h, i) => (
                                        <motion.div
                                            key={i}
                                            initial={{ height: 0 }}
                                            animate={{ height: `${h}%` }}
                                            transition={{ delay: 2.5 + i * 0.1, duration: 1 }}
                                            className={`flex-1 rounded-t-sm ${i % 3 === 0 ? 'bg-gradient-to-t from-red-900/20 to-red-500/50' :
                                                i % 3 === 1 ? 'bg-gradient-to-t from-yellow-900/20 to-yellow-500/50' :
                                                    'bg-gradient-to-t from-green-900/20 to-green-500/50'
                                                }`}
                                        />
                                    ))}
                                </div>
                            </div>
                        </div>

                        {/* Floating Elements */}
                        <motion.div
                            animate={{ y: [0, -20, 0] }}
                            transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                            className="absolute -top-10 -right-10 bg-black/80 backdrop-blur border border-green-500/30 p-4 rounded-xl shadow-lg z-20"
                        >
                            <div className="flex items-center gap-3">
                                <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                                <span className="text-sm font-bold text-green-400">Nouveau Post Facebook</span>
                            </div>
                        </motion.div>

                        <motion.div
                            animate={{ y: [0, 20, 0] }}
                            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                            className="absolute -bottom-5 -left-5 bg-black/80 backdrop-blur border border-red-500/30 p-4 rounded-xl shadow-lg z-20"
                        >
                            <div className="flex items-center gap-3">
                                <Sparkles className="w-4 h-4 text-red-500" />
                                <span className="text-sm font-bold text-red-400">CV Optimisé</span>
                            </div>
                        </motion.div>

                    </motion.div>

                    {/* Glow behind dashboard */}
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-gradient-to-br from-red-500/10 via-yellow-500/10 to-green-500/10 rounded-full blur-3xl -z-10" />
                </div>
            </main>

            {/* Infinite Marquee */}
            <div className="absolute bottom-0 left-0 right-0 border-t border-white/5 bg-black/50 backdrop-blur-sm overflow-hidden py-4">
                <div className="flex w-max animate-scroll whitespace-nowrap">
                    {/* Duplicate array for seamless loop */}
                    {[...marqueeIcons, ...marqueeIcons, ...marqueeIcons].map((item, i) => (
                        <div key={i} className="mx-8 opacity-50 hover:opacity-100 transition-opacity">
                            <TechBadge icon={item.Icon} label={item.label} />
                        </div>
                    ))}
                </div>
                {/* CSS for scroll animation if not in tailwind config */}
                <style jsx>{`
            @keyframes scroll {
                0% { transform: translateX(0); }
                100% { transform: translateX(-33.33%); }
            }
            .animate-scroll {
                animation: scroll 30s linear infinite;
            }
        `}</style>
            </div>

        </div>
    );
}

// Simple Icon component for the dashboard placeholder
function BriefcaseIcon(props: any) {
    return (
        <svg
            {...props}
            xmlns="http://www.w3.org/2000/svg"
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
        >
            <rect width="20" height="14" x="2" y="7" rx="2" ry="2" />
            <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" />
        </svg>
    )
}
