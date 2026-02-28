import React from 'react';
import { motion } from 'framer-motion';

export default function ServiceCard({ icon, title, subtitle, gradient, onClick }) {
    return (
        <motion.button
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            onClick={onClick}
            className="relative overflow-hidden p-6 text-left text-white cursor-pointer touch-ripple w-full rounded-2xl"
            style={{
                background: `linear-gradient(135deg, ${gradient[0]}cc, ${gradient[1]}cc)`,
                backdropFilter: 'blur(12px)',
                WebkitBackdropFilter: 'blur(12px)',
                border: '1px solid rgba(255, 255, 255, 0.20)',
                boxShadow: '0 8px 32px rgba(31, 38, 135, 0.15)',
            }}
        >
            {/* Glassmorphism inner glow */}
            <div className="absolute inset-0 rounded-2xl pointer-events-none"
                style={{ background: 'rgba(255, 255, 255, 0.15)' }} />
            <div className="relative z-10">
                <span className="text-3xl mb-3 block">{icon}</span>
                <h3 className="text-lg font-bold mb-1">{title}</h3>
                <p className="text-sm opacity-90">{subtitle}</p>
            </div>
            <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/2" />
        </motion.button>
    );
}

