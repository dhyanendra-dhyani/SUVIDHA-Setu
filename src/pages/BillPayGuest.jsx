import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { Search, Loader } from 'lucide-react';
import useSessionStore from '../store/useSessionStore';

const mockBill = {
    service: 'electricity', provider: 'BSES Rajdhani Power Ltd', consumerId: 'BSES8821',
    consumerName: 'Vi**k K***a*r', address: 'A-4**, Andheri W***, Mumbai — 400053',
    period: 'January 2026', units: 387, amount: 1247, arrears: 0, lateFee: 0,
    total: 1247, dueDate: '2026-03-07', status: 'pending', icon: '⚡',
};

export default function BillPayGuest() {
    const { t } = useTranslation();
    const navigate = useNavigate();
    const { setCurrentBill } = useSessionStore();
    const [tab, setTab] = useState('electricity');
    const [query, setQuery] = useState('');
    const [loading, setLoading] = useState(false);
    const [bill, setBill] = useState(null);

    const tabIcons = { electricity: '⚡', water: '💧', gas: '🔥', municipal: '🏙️', other: '📦' };
    const placeholders = {
        electricity: 'Enter Consumer Number (e.g. BSES123456)',
        water: 'Enter Water Account Number',
        gas: 'Enter Customer ID (e.g. MGL123456)',
        municipal: 'Enter Property Tax Account / Ref Number',
        other: 'Enter Bill Reference Number',
    };

    const fetchBill = () => {
        if (!query) return;
        setLoading(true);
        setTimeout(() => {
            const b = { ...mockBill, service: tab };
            setBill(b);
            setLoading(false);
        }, 1500);
    };

    const handlePay = () => {
        setCurrentBill(bill);
        navigate('/payment');
    };

    return (
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="min-h-screen bg-surface">
            <div className="max-w-[1080px] mx-auto px-4 py-6">
                <h1 className="text-kiosk-2xl font-bold text-navy text-center">{t('billPay.title')}</h1>
                <p className="text-center text-text-secondary mb-6">{t('billPay.subtitle')}</p>
                <div className="flex gap-2 mb-6 overflow-x-auto">
                    {Object.keys(tabIcons).map(k => (
                        <button key={k} onClick={() => { setTab(k); setBill(null); }}
                            className={`flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-sm font-medium whitespace-nowrap transition-all ${tab === k ? 'bg-navy text-white' : 'bg-white text-navy border border-gray-200'}`}>
                            {tabIcons[k]} {t(`billPay.tabs.${k}`)}
                        </button>
                    ))}
                </div>
                <div className="kiosk-card bg-white p-6 mb-4">
                    <div className="flex gap-2">
                        <input type="text" value={query} onChange={e => setQuery(e.target.value)} onKeyDown={e => e.key === 'Enter' && fetchBill()}
                            className="flex-1 px-4 py-3 border-2 border-gray-200 rounded-xl text-lg focus:border-navy outline-none" placeholder={placeholders[tab]} />
                        <button onClick={fetchBill} className="kiosk-btn kiosk-btn-primary px-6"><Search size={20} /> {t('billPay.fetch')}</button>
                    </div>
                </div>

                {loading && (
                    <div className="flex items-center justify-center py-12"><Loader size={32} className="animate-spin text-navy" /><span className="ml-3 text-navy font-medium">Fetching bill...</span></div>
                )}

                {bill && !loading && (
                    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="kiosk-card bg-white p-6">
                        <div className="flex items-center gap-2 mb-4">
                            <span className="text-2xl">{bill.icon}</span>
                            <div><h3 className="font-bold text-navy">{bill.provider}</h3><p className="text-xs text-text-secondary">{bill.consumerName} | #{bill.consumerId}</p></div>
                        </div>
                        <div className="bg-surface rounded-xl p-4 space-y-2 text-sm mb-4">
                            <div className="flex justify-between"><span className="text-text-secondary">Address</span><span>{bill.address}</span></div>
                            <div className="flex justify-between"><span className="text-text-secondary">Period</span><span>{bill.period}</span></div>
                            <div className="flex justify-between"><span className="text-text-secondary">Units</span><span>{bill.units} kWh</span></div>
                            <div className="flex justify-between"><span className="text-text-secondary">Bill Amount</span><span>₹{bill.amount.toLocaleString()}</span></div>
                            <div className="flex justify-between"><span className="text-text-secondary">Arrears</span><span>₹{bill.arrears}</span></div>
                            <div className="flex justify-between"><span className="text-text-secondary">Late Fee</span><span>₹{bill.lateFee}</span></div>
                            <hr />
                            <div className="flex justify-between text-lg font-bold text-navy"><span>TOTAL PAYABLE</span><span>₹{bill.total.toLocaleString()}</span></div>
                            <div className="flex justify-between"><span className="text-text-secondary">Due Date</span>
                                <span className="px-2 py-0.5 bg-orange-100 text-orange-700 rounded-full text-xs font-medium">DUE — {new Date(bill.dueDate).toLocaleDateString('en-IN')}</span>
                            </div>
                        </div>
                        <button onClick={handlePay} className="kiosk-btn kiosk-btn-primary w-full text-lg h-[70px]">💳 {t('billPay.payNow')} ₹{bill.total.toLocaleString()} →</button>
                        <p className="text-xs text-text-secondary text-center mt-3">{t('billPay.note')}</p>
                    </motion.div>
                )}
            </div>
        </motion.div>
    );
}
