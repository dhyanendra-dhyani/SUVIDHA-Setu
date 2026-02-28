import React from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { Zap, Droplets, Flame, Building2, Cable, AlertTriangle, BarChart3, Search, FileText, Landmark, Ticket, UserCircle } from 'lucide-react';
import useSessionStore from '../store/useSessionStore';
import ServiceCard from '../components/ServiceCard';

const services = [
    { icon: '⚡', key: 'electricity', gradient: ['#1B3A6B', '#2563EB'], route: '/bill-pay-guest' },
    { icon: '💧', key: 'water', gradient: ['#0891B2', '#06B6D4'], route: '/bill-pay-guest' },
    { icon: '🔥', key: 'gas', gradient: ['#EA580C', '#F97316'], route: '/bill-pay-guest' },
    { icon: '🏙️', key: 'municipal', gradient: ['#16A34A', '#22C55E'], route: '/bill-pay-guest' },
    { icon: '📋', key: 'connections', gradient: ['#7C3AED', '#A855F7'], route: '/new-connection' },
    { icon: '🆘', key: 'complaints', gradient: ['#DC2626', '#EF4444'], route: '/grievance' },
];

const quickActions = [
    { icon: <BarChart3 size={18} />, key: 'billStatus', route: '/status' },
    { icon: <Search size={18} />, key: 'trackRequest', route: '/status' },
    { icon: <FileText size={18} />, key: 'downloadReceipt', route: '/dashboard' },
    { icon: <Landmark size={18} />, key: 'govtSchemes', route: '/schemes' },
    { icon: <Ticket size={18} />, key: 'queueToken', route: '/queue' },
    { icon: <UserCircle size={18} />, key: 'login', route: '/auth' },
];

export default function Home() {
    const { t } = useTranslation();
    const navigate = useNavigate();
    const { isAuthenticated, citizenData } = useSessionStore();

    return (
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="min-h-screen bg-surface">
            <div className="max-w-[1080px] mx-auto px-4 py-6">
                <div className="flex items-center justify-between mb-6">
                    <h1 className="text-kiosk-xl font-bold text-navy">{t('home.welcome')}</h1>
                    <span className={`px-4 py-2 rounded-full text-sm font-medium ${isAuthenticated ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-600'}`}>
                        {isAuthenticated ? `✓ ${t('home.verified')}: ${citizenData?.maskedName}` : `👤 ${t('home.guest')}`}
                    </span>
                </div>
                <div className="grid grid-cols-2 gap-4 mb-6">
                    {services.map((s, i) => (
                        <motion.div key={s.key} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }}
                            data-blind-option={i + 1}
                            aria-label={t(`home.services.${s.key}.title`)}>
                            <ServiceCard icon={s.icon} title={t(`home.services.${s.key}.title`)} subtitle={t(`home.services.${s.key}.sub`)} gradient={s.gradient} onClick={() => navigate(s.route)} />
                        </motion.div>
                    ))}
                </div>
                <div className="flex gap-2 overflow-x-auto pb-2 mb-4">
                    {quickActions.map(a => (
                        <button key={a.key} onClick={() => navigate(a.route)}
                            className="flex items-center gap-2 px-4 py-3 border-2 border-navy/20 rounded-full text-navy text-sm font-medium whitespace-nowrap hover:border-saffron hover:bg-saffron/5 transition-colors min-h-[50px]">
                            {a.icon} {t(`home.quick.${a.key}`)}
                        </button>
                    ))}
                </div>
                <div className="news-ticker rounded-xl overflow-hidden">
                    <span className="news-ticker-text text-sm">
                        📢 NEW: Apply for PM Awas Yojana at nearest ULB office | ⚡ Scheduled maintenance: Zone 4 power cut on 02-Mar 10AM-2PM | 💧 Water supply disruption in Andheri West — expected restoration 6PM | 📋 BBPS now supports 20,000+ billers across India
                    </span>
                </div>
            </div>
        </motion.div>
    );
}
