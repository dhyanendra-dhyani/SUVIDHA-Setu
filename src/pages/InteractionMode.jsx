import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { Mic, Hand } from 'lucide-react';
import useSessionStore from '../store/useSessionStore';

export default function InteractionMode() {
    const { t } = useTranslation();
    const navigate = useNavigate();
    const setVoiceMode = useSessionStore(s => s.setVoiceMode);
    const [countdown, setCountdown] = useState(15);

    useEffect(() => {
        if (window.speechSynthesis) {
            const u = new SpeechSynthesisUtterance(t('interaction.narration'));
            u.lang = 'hi-IN'; u.rate = 0.9;
            window.speechSynthesis.speak(u);
        }
    }, []);

    useEffect(() => {
        const timer = setInterval(() => {
            setCountdown(c => {
                if (c <= 1) { clearInterval(timer); setVoiceMode(false); navigate('/home'); return 0; }
                return c - 1;
            });
        }, 1000);
        return () => clearInterval(timer);
    }, []);

    const choose = (voice) => {
        setVoiceMode(voice);
        navigate('/home');
    };

    return (
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="min-h-screen bg-surface">
            <div className="max-w-[1080px] mx-auto px-4 py-8">
                <h1 className="text-kiosk-2xl font-bold text-navy text-center mb-2">{t('interaction.title')}</h1>
                <div className="grid grid-cols-2 gap-6 mt-8">
                    <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.97 }} onClick={() => choose(true)}
                        className="kiosk-card p-8 bg-gradient-to-br from-[#1B3A6B] to-blue-700 text-white text-left relative overflow-hidden">
                        <div className="relative z-10">
                            <Mic size={56} className="mb-4" />
                            <h2 className="text-2xl font-bold mb-1">{t('interaction.voice.title')}</h2>
                            <p className="text-lg opacity-90 mb-4">{t('interaction.voice.subtitle')}</p>
                            <ul className="space-y-2 text-sm opacity-90">
                                <li>✓ {t('interaction.voice.f1')}</li><li>✓ {t('interaction.voice.f2')}</li>
                                <li>✓ {t('interaction.voice.f3')}</li><li>✓ {t('interaction.voice.f4')}</li>
                            </ul>
                            <div className="mt-6 px-6 py-3 bg-white/20 rounded-xl text-center font-semibold text-lg backdrop-blur">🎙️ {t('interaction.voice.cta')}</div>
                        </div>
                        <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-white/10 rounded-full" />
                    </motion.button>

                    <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.97 }} onClick={() => choose(false)}
                        className="kiosk-card p-8 bg-gradient-to-br from-saffron to-orange-600 text-white text-left relative overflow-hidden">
                        <div className="relative z-10">
                            <Hand size={56} className="mb-4" />
                            <h2 className="text-2xl font-bold mb-1">{t('interaction.touch.title')}</h2>
                            <p className="text-lg opacity-90 mb-4">{t('interaction.touch.subtitle')}</p>
                            <ul className="space-y-2 text-sm opacity-90">
                                <li>✓ {t('interaction.touch.f1')}</li><li>✓ {t('interaction.touch.f2')}</li>
                                <li>✓ {t('interaction.touch.f3')}</li><li>✓ {t('interaction.touch.f4')}</li>
                            </ul>
                            <div className="mt-6 px-6 py-3 bg-white/20 rounded-xl text-center font-semibold text-lg backdrop-blur">👆 {t('interaction.touch.cta')}</div>
                        </div>
                        <div className="absolute top-4 right-4">
                            <svg className="w-16 h-16 -rotate-90" viewBox="0 0 60 60">
                                <circle cx="30" cy="30" r="26" fill="none" stroke="rgba(255,255,255,0.3)" strokeWidth="4" />
                                <circle cx="30" cy="30" r="26" fill="none" stroke="white" strokeWidth="4"
                                    strokeDasharray={163} strokeDashoffset={163 - (163 * countdown / 15)} strokeLinecap="round" className="transition-all duration-1000" />
                            </svg>
                            <span className="absolute inset-0 flex items-center justify-center text-sm font-bold">{countdown}s</span>
                        </div>
                        <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-white/10 rounded-full" />
                    </motion.button>
                </div>
                <p className="text-center text-text-secondary mt-4 text-sm">{t('interaction.auto')} {countdown}s</p>
            </div>
        </motion.div>
    );
}
