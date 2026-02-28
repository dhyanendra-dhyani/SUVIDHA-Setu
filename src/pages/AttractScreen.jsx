import React, { useState, useEffect, useRef, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import toast from 'react-hot-toast';
import BlindModeButton from '../components/BlindModeButton';

/* ─── 5 Government Scheme Ad Slides ─── */
const slides = [
    {
        id: 1,
        nameHi: 'किसान सम्मान निधि',
        nameEn: 'PM-KISAN',
        ministry: 'Ministry of Agriculture & Farmers Welfare',
        benefit: '₹6,000/year direct to your bank account',
        icon: '🌾',
        gradient: 'from-emerald-600 via-green-700 to-green-900',
        accent: '#22c55e',
    },
    {
        id: 2,
        nameHi: 'आयुष्मान भारत',
        nameEn: 'Ayushman Bharat',
        ministry: 'Ministry of Health & Family Welfare',
        benefit: '₹5 Lakh Free Health Cover per family',
        icon: '🏥',
        gradient: 'from-blue-600 via-blue-700 to-indigo-900',
        accent: '#3b82f6',
    },
    {
        id: 3,
        nameHi: 'हर घर नल से जल',
        nameEn: 'Jal Jeevan Mission',
        ministry: 'Ministry of Jal Shakti',
        benefit: 'Clean tap water to every household',
        icon: '💧',
        gradient: 'from-cyan-500 via-teal-600 to-teal-900',
        accent: '#06b6d4',
    },
    {
        id: 4,
        nameHi: 'प्रधानमंत्री उज्ज्वला योजना',
        nameEn: 'PM Ujjwala Yojana',
        ministry: 'Ministry of Petroleum & Natural Gas',
        benefit: 'Free LPG connection for every household',
        icon: '🔥',
        gradient: 'from-orange-500 via-orange-600 to-red-800',
        accent: '#f97316',
    },
    {
        id: 5,
        nameHi: 'डिजिटल इंडिया',
        nameEn: 'Digital India',
        ministry: 'Ministry of Electronics & IT (MeitY)',
        benefit: 'Empowering every citizen digitally',
        icon: '🇮🇳',
        gradient: 'from-[#1B3A6B] via-[#1e3a73] to-[#0f1f3d]',
        accent: '#FF9933',
    },
];

const notices = [
    '📢 SUVIDHA Kiosk services available 24×7 — No paperwork required',
    '🏛️ Aadhaar-linked instant verification now active — Complete your eKYC today',
    '💡 Pay electricity, water & gas bills in one place — Zero convenience fee',
    '📝 File grievances online — Track resolution in real-time via CPGRAMS',
    '🎯 Check eligibility for 200+ government schemes instantly',
];

export default function AttractScreen() {
    const navigate = useNavigate();
    const [current, setCurrent] = useState(0);
    const [clock, setClock] = useState(new Date());
    const [edgeGlow, setEdgeGlow] = useState(false);
    const hasInteracted = useRef(false);
    const intervalRef = useRef(null);

    /* ─── Auto-rotate carousel every 6s ─── */
    useEffect(() => {
        intervalRef.current = setInterval(() => {
            setCurrent((c) => (c + 1) % slides.length);
        }, 6000);
        return () => clearInterval(intervalRef.current);
    }, []);

    /* ─── Live clock every second ─── */
    useEffect(() => {
        const t = setInterval(() => setClock(new Date()), 1000);
        return () => clearInterval(t);
    }, []);

    /* ─── Touch / click / hover handler ─── */
    const handleInteraction = useCallback(() => {
        if (hasInteracted.current) return;
        hasInteracted.current = true;

        toast('👋 Namaskar! Welcome to SUVIDHA Kiosk', {
            duration: 2000,
            style: { background: '#1B3A6B', color: '#fff', fontWeight: 600 },
        });

        setEdgeGlow(true);
        setTimeout(() => setEdgeGlow(false), 1000);
        setTimeout(() => navigate('/language'), 1500);
    }, [navigate]);

    /* ─── Format clock ─── */
    const timeStr = clock.toLocaleTimeString('en-IN', { hour12: false });
    const dateStr = clock.toLocaleDateString('en-IN', {
        weekday: 'long',
        day: 'numeric',
        month: 'long',
        year: 'numeric',
    });

    return (
        <div
            className="fixed inset-0 overflow-hidden bg-black cursor-pointer select-none"
            onClick={handleInteraction}
            onMouseEnter={handleInteraction}
            onTouchStart={handleInteraction}
        >
            {/* ─── Blind Mode activation button ─── */}
            <BlindModeButton onActivate={() => {
                hasInteracted.current = true;
                navigate('/language');
            }} />

            {/* ─── Edge glow effect ─── */}
            <AnimatePresence>
                {edgeGlow && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="absolute inset-0 z-50 pointer-events-none"
                        style={{
                            boxShadow: 'inset 0 0 80px 30px rgba(255,153,51,0.6)',
                        }}
                    />
                )}
            </AnimatePresence>

            {/* ─── Full-screen carousel slides with crossfade + Ken Burns ─── */}
            <AnimatePresence mode="wait">
                <motion.div
                    key={slides[current].id}
                    initial={{ opacity: 0, scale: 1.0 }}
                    animate={{ opacity: 1, scale: 1.12 }}
                    exit={{ opacity: 0 }}
                    transition={{ opacity: { duration: 0.8 }, scale: { duration: 6, ease: 'easeOut' } }}
                    className={`absolute inset-0 bg-gradient-to-br ${slides[current].gradient} flex items-center justify-center`}
                >
                    {/* Decorative bg circles */}
                    <div className="absolute top-[-10%] right-[-5%] w-[500px] h-[500px] rounded-full bg-white/5" />
                    <div className="absolute bottom-[-15%] left-[-10%] w-[600px] h-[600px] rounded-full bg-black/10" />

                    {/* Slide content */}
                    <div className="relative z-10 text-center text-white px-8 max-w-[800px]">
                        <div className="text-[120px] leading-none mb-4 drop-shadow-lg">
                            {slides[current].icon}
                        </div>
                        <h1 className="text-[44px] font-black leading-tight mb-1 drop-shadow-md">
                            {slides[current].nameHi}
                        </h1>
                        <h2 className="text-[36px] font-bold opacity-90 mb-3">
                            {slides[current].nameEn}
                        </h2>
                        <p className="text-[20px] opacity-70 mb-6">
                            {slides[current].ministry}
                        </p>
                        <div className="inline-block bg-white/15 backdrop-blur-sm rounded-2xl px-8 py-4 mb-8">
                            <p className="text-[24px] font-bold tracking-wide">
                                {slides[current].benefit}
                            </p>
                        </div>
                        <div>
                            <button className="px-8 py-3 bg-white/20 hover:bg-white/30 backdrop-blur-sm rounded-full text-lg font-semibold transition-all border border-white/30">
                                जानें / Learn More →
                            </button>
                        </div>
                    </div>
                </motion.div>
            </AnimatePresence>

            {/* ─── Top bar overlay: SUVIDHA + C-DAC + MeitY ─── */}
            <div className="absolute top-0 left-0 right-0 z-30 bg-gradient-to-b from-black/60 to-transparent">
                <div className="flex items-center justify-between px-6 py-4">
                    <div className="flex items-center gap-4">
                        <div className="w-12 h-12 bg-white/20 backdrop-blur-sm rounded-xl flex items-center justify-center text-white font-black text-xl border border-white/20">
                            S
                        </div>
                        <div>
                            <h3 className="text-white font-bold text-xl tracking-wide">
                                SUVIDHA Setu
                            </h3>
                            <p className="text-white/60 text-xs">
                                Smart Urban Virtual Interactive Digital Helpdesk Assistant
                            </p>
                        </div>
                    </div>
                    <div className="flex items-center gap-6 text-white/70 text-xs">
                        <div className="flex items-center gap-1.5">
                            <span className="w-6 h-6 bg-white/10 rounded-md flex items-center justify-center text-[10px] font-bold">C</span>
                            <span>C-DAC</span>
                        </div>
                        <div className="flex items-center gap-1.5">
                            <span className="w-6 h-6 bg-white/10 rounded-md flex items-center justify-center text-[10px] font-bold">M</span>
                            <span>MeitY</span>
                        </div>
                        <div className="text-white/50">|</div>
                        <span>Smart City 2.0</span>
                    </div>
                </div>
            </div>

            {/* ─── Live clock pill — top right ─── */}
            <div className="absolute top-20 right-6 z-30 bg-black/40 backdrop-blur-sm rounded-2xl px-5 py-3 text-right border border-white/10">
                <p className="text-white text-2xl font-mono font-bold tracking-wider">
                    {timeStr}
                </p>
                <p className="text-white/60 text-xs mt-0.5">{dateStr}</p>
            </div>

            {/* ─── Dot indicators ─── */}
            <div className="absolute bottom-36 left-1/2 -translate-x-1/2 z-30 flex gap-2.5">
                {slides.map((_, i) => (
                    <button
                        key={i}
                        onClick={(e) => {
                            e.stopPropagation();
                            setCurrent(i);
                        }}
                        className={`rounded-full transition-all duration-500 ${i === current
                            ? 'w-8 h-3 bg-white'
                            : 'w-3 h-3 bg-white/40 hover:bg-white/60'
                            }`}
                    />
                ))}
            </div>

            {/* ─── Bottom: Touch CTA with breathing glow ─── */}
            <div className="absolute bottom-16 left-0 right-0 z-30 text-center">
                <motion.p
                    animate={{
                        opacity: [0.6, 1, 0.6], textShadow: [
                            '0 0 20px rgba(255,153,51,0.0)',
                            '0 0 40px rgba(255,153,51,0.8)',
                            '0 0 20px rgba(255,153,51,0.0)',
                        ]
                    }}
                    transition={{ duration: 2.5, repeat: Infinity, ease: 'easeInOut' }}
                    className="text-white text-2xl font-bold tracking-wide"
                >
                    TOUCH ANYWHERE TO START
                </motion.p>
                <motion.p
                    animate={{ opacity: [0.4, 0.9, 0.4] }}
                    transition={{ duration: 2.5, repeat: Infinity, ease: 'easeInOut' }}
                    className="text-white/80 text-xl mt-1 font-medium"
                >
                    छुएं और शुरू करें
                </motion.p>
            </div>

            {/* ─── Bottom ticker: scrolling government notices ─── */}
            <div className="absolute bottom-0 left-0 right-0 z-30 bg-black/50 backdrop-blur-sm py-2 overflow-hidden">
                <div className="flex items-center gap-2">
                    <span className="flex-shrink-0 px-3 py-0.5 bg-saffron text-white text-xs font-bold rounded-r-full">
                        NOTICES
                    </span>
                    <div className="flex-1 overflow-hidden">
                        <div className="whitespace-nowrap animate-marquee text-white/80 text-sm">
                            {notices.map((n, i) => (
                                <span key={i} className="mr-16">{n}</span>
                            ))}
                        </div>
                    </div>
                </div>
                {/* Indian tricolor bar */}
                <div className="flex h-[3px] mt-1">
                    <div className="flex-1 bg-saffron" />
                    <div className="flex-1 bg-white" />
                    <div className="flex-1 bg-green-600" />
                </div>
            </div>
        </div>
    );
}
