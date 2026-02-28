import React from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { Shield, Smartphone, Hash, ArrowRight } from 'lucide-react';
import useSessionStore from '../store/useSessionStore';

export default function AuthSelect() {
    const { t } = useTranslation();
    const navigate = useNavigate();

    const methods = [
        { key: 'aadhaar', icon: <Shield size={32} />, badge: t('auth.aadhaar.badge'), badgeColor: 'bg-green-100 text-green-700', route: '/auth/aadhaar' },
        { key: 'mobile', icon: <Smartphone size={32} />, badge: t('auth.mobile.badge'), badgeColor: 'bg-blue-100 text-blue-700', route: '/auth/mobile' },
        { key: 'consumer', icon: <Hash size={32} />, badge: t('auth.consumer.badge'), badgeColor: 'bg-gray-100 text-gray-600', route: '/auth/consumer' },
    ];

    return (
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="min-h-screen bg-surface">
            <div className="max-w-[1080px] mx-auto px-4 py-8">
                <h1 className="text-kiosk-2xl font-bold text-navy text-center">{t('auth.title')}</h1>
                <p className="text-center text-text-secondary mt-2 mb-8">{t('auth.subtitle')}</p>
                <div className="space-y-4">
                    {methods.map(m => (
                        <motion.button key={m.key} whileHover={{ scale: 1.01 }} whileTap={{ scale: 0.98 }}
                            onClick={() => navigate(m.route)}
                            data-blind-option={methods.indexOf(m) + 1}
                            aria-label={t(`auth.${m.key}.title`)}
                            className="w-full kiosk-card bg-white p-6 flex items-center gap-4 text-left">
                            <div className="p-3 bg-navy-50 rounded-xl text-navy">{m.icon}</div>
                            <div className="flex-1">
                                <div className="flex items-center gap-2 mb-1">
                                    <h3 className="text-lg font-bold text-navy">{t(`auth.${m.key}.title`)}</h3>
                                    <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${m.badgeColor}`}>{m.badge}</span>
                                </div>
                                <p className="text-sm text-text-secondary">{t(`auth.${m.key}.desc`)}</p>
                            </div>
                            <ArrowRight size={24} className="text-navy" />
                        </motion.button>
                    ))}
                </div>
                <div className="flex items-center gap-4 my-6"><div className="flex-1 h-px bg-gray-200" /><span className="text-text-secondary text-sm">OR</span><div className="flex-1 h-px bg-gray-200" /></div>
                <button onClick={() => navigate('/home')} data-blind-option="4" aria-label="Continue as guest" className="w-full text-center text-text-secondary hover:text-navy py-3 text-sm">
                    👤 {t('auth.guest')} →
                    <br /><span className="text-xs">{t('auth.guestNote')}</span>
                </button>
            </div>
        </motion.div>
    );
}
