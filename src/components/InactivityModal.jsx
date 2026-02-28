import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import useSessionStore from '../store/useSessionStore';
import { useTranslation } from 'react-i18next';

export default function InactivityModal() {
    const { t } = useTranslation();
    const navigate = useNavigate();
    const { lastInteractionTime, updateInteraction, resetSession } = useSessionStore();
    const [showWarning, setShowWarning] = useState(false);
    const [countdown, setCountdown] = useState(30);

    useEffect(() => {
        const check = setInterval(() => {
            const idle = (Date.now() - lastInteractionTime) / 1000;
            if (idle >= 90 && !showWarning) {
                setShowWarning(true);
                setCountdown(30);
            }
            if (idle >= 120) {
                setShowWarning(false);
                resetSession();
                navigate('/attract');
            }
        }, 1000);
        return () => clearInterval(check);
    }, [lastInteractionTime, showWarning]);

    useEffect(() => {
        if (!showWarning) return;
        const timer = setInterval(() => setCountdown(c => Math.max(0, c - 1)), 1000);
        return () => clearInterval(timer);
    }, [showWarning]);

    const dismiss = () => {
        setShowWarning(false);
        updateInteraction();
    };

    useEffect(() => {
        const handler = () => updateInteraction();
        window.addEventListener('click', handler);
        window.addEventListener('touchstart', handler);
        window.addEventListener('keydown', handler);
        return () => {
            window.removeEventListener('click', handler);
            window.removeEventListener('touchstart', handler);
            window.removeEventListener('keydown', handler);
        };
    }, []);

    return (
        <AnimatePresence>
            {showWarning && (
                <motion.div
                    initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                    className="fixed inset-0 z-[100] bg-black/60 flex items-center justify-center"
                    onClick={dismiss}
                >
                    <motion.div
                        initial={{ scale: 0.8 }} animate={{ scale: 1 }}
                        className="bg-white rounded-2xl p-8 max-w-md text-center shadow-2xl"
                        onClick={e => e.stopPropagation()}
                    >
                        <div className="text-5xl mb-4">⏰</div>
                        <h2 className="text-xl font-bold text-navy mb-2">{t('session.warning')}</h2>
                        <div className="relative w-20 h-20 mx-auto my-4">
                            <svg className="w-20 h-20 -rotate-90" viewBox="0 0 80 80">
                                <circle cx="40" cy="40" r="35" fill="none" stroke="#E5E7EB" strokeWidth="6" />
                                <circle cx="40" cy="40" r="35" fill="none" stroke="#FF6B00" strokeWidth="6"
                                    strokeDasharray={220} strokeDashoffset={220 - (220 * countdown / 30)}
                                    strokeLinecap="round" className="transition-all duration-1000" />
                            </svg>
                            <span className="absolute inset-0 flex items-center justify-center text-2xl font-bold text-saffron">{countdown}</span>
                        </div>
                        <button onClick={dismiss} className="kiosk-btn kiosk-btn-primary w-full mt-4">Continue Session</button>
                    </motion.div>
                </motion.div>
            )}
        </AnimatePresence>
    );
}
