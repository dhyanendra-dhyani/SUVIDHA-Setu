import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { Smartphone, CreditCard, Banknote, Loader, Lock } from 'lucide-react';
import useSessionStore from '../store/useSessionStore';

export default function Payment() {
    const { t } = useTranslation();
    const navigate = useNavigate();
    const { currentBill } = useSessionStore();
    const [method, setMethod] = useState(null);
    const [processing, setProcessing] = useState(false);
    const [cashAmount, setCashAmount] = useState(0);
    const [qrTimer, setQrTimer] = useState(300);
    const amount = currentBill?.total || 1247;

    useEffect(() => {
        if (method === 'upi') {
            const t = setInterval(() => setQrTimer(c => Math.max(0, c - 1)), 1000);
            return () => clearInterval(t);
        }
    }, [method]);

    const processPayment = () => {
        setProcessing(true);
        setTimeout(() => navigate('/payment/success'), 2000);
    };

    return (
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="min-h-screen bg-surface">
            <div className="max-w-[1080px] mx-auto px-4 py-6">
                <div className="kiosk-card bg-navy text-white p-4 mb-6 flex items-center justify-between">
                    <div className="flex items-center gap-3"><span className="text-2xl">⚡</span><div><p className="text-sm opacity-80">Bill Payment</p><p className="text-xs opacity-60">Consumer: ●●●●●●8821</p></div></div>
                    <div className="text-right"><p className="text-2xl font-bold">₹{amount.toLocaleString()}</p><p className="text-xs opacity-70">Due: 07-Mar-2026</p></div>
                </div>

                <h2 className="text-xl font-bold text-navy mb-4">{t('payment.title')}</h2>

                {/* UPI */}
                <div className="kiosk-card bg-white mb-3 overflow-hidden">
                    <button onClick={() => setMethod(method === 'upi' ? null : 'upi')} data-blind-option="1" aria-label="UPI Payment" className="w-full p-4 flex items-center justify-between text-left">
                        <div className="flex items-center gap-3"><Smartphone size={24} className="text-navy" /><div><h3 className="font-bold text-navy">{t('payment.upi.title')}</h3><p className="text-xs text-text-secondary">{t('payment.upi.recommended')}</p></div></div>
                        <span className="px-2 py-0.5 bg-green-100 text-green-700 text-xs font-medium rounded-full">Recommended</span>
                    </button>
                    {method === 'upi' && (
                        <div className="px-4 pb-4 border-t border-gray-100 pt-4">
                            <div className="bg-white border-2 border-dashed border-gray-200 rounded-xl p-6 text-center mb-4">
                                <div className="w-48 h-48 mx-auto bg-gray-100 rounded-xl flex items-center justify-center text-6xl mb-3">📱</div>
                                <p className="text-sm text-navy font-medium">suvidha.pay@cdac</p>
                                <p className="text-xs text-text-secondary mt-1">{t('payment.upi.qrExpiry')} {Math.floor(qrTimer / 60)}:{String(qrTimer % 60).padStart(2, '0')}</p>
                            </div>
                            <div className="flex gap-2 justify-center mb-4 flex-wrap">{['GPay', 'PhonePe', 'Paytm', 'BHIM', 'Amazon'].map(a => (<span key={a} className="px-3 py-1 bg-gray-100 rounded-full text-xs font-medium">{a}</span>))}</div>
                            <button onClick={processPayment} className="kiosk-btn w-full bg-amber-500 text-white py-3">✓ {t('payment.upi.simulate')}</button>
                            <p className="text-xs text-center text-text-secondary mt-1">{t('payment.upi.simNote')}</p>
                        </div>
                    )}
                </div>

                {/* Card */}
                <div className="kiosk-card bg-white mb-3 overflow-hidden">
                    <button onClick={() => setMethod(method === 'card' ? null : 'card')} data-blind-option="2" aria-label="Card Payment" className="w-full p-4 flex items-center gap-3 text-left">
                        <CreditCard size={24} className="text-navy" /><div><h3 className="font-bold text-navy">{t('payment.card.title')}</h3><p className="text-xs text-text-secondary">Visa • Mastercard • RuPay</p></div>
                    </button>
                    {method === 'card' && (
                        <div className="px-4 pb-4 border-t border-gray-100 pt-4 space-y-3">
                            <input type="text" placeholder="Card Number" className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-navy outline-none" maxLength={19} />
                            <div className="flex gap-3">
                                <input type="text" placeholder="MM/YY" className="flex-1 px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-navy outline-none" maxLength={5} />
                                <input type="password" placeholder="CVV" className="w-24 px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-navy outline-none" maxLength={3} />
                            </div>
                            <input type="text" placeholder="Cardholder Name" className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-navy outline-none" />
                            <button onClick={processPayment} className="kiosk-btn kiosk-btn-navy w-full"><Lock size={16} /> {t('payment.card.paySecure')} ₹{amount.toLocaleString()}</button>
                            <div className="flex gap-3 justify-center text-xs text-text-secondary"><span>🔒 PCI DSS</span><span>🔐 256-bit SSL</span><span>🛡️ 3D Secure</span></div>
                        </div>
                    )}
                </div>

                {/* Cash */}
                <div className="kiosk-card bg-white mb-3 overflow-hidden">
                    <button onClick={() => setMethod(method === 'cash' ? null : 'cash')} data-blind-option="3" aria-label="Cash Payment" className="w-full p-4 flex items-center gap-3 text-left">
                        <Banknote size={24} className="text-navy" /><div><h3 className="font-bold text-navy">{t('payment.cash.title')}</h3><p className="text-xs text-text-secondary">{t('payment.cash.instructions')}</p></div>
                    </button>
                    {method === 'cash' && (
                        <div className="px-4 pb-4 border-t border-gray-100 pt-4">
                            <div className="flex gap-2 justify-center mb-4 flex-wrap">
                                {[100, 200, 500, 2000].map(d => (
                                    <button key={d} onClick={() => setCashAmount(c => c + d)} className="px-4 py-2 bg-green-50 border border-green-200 rounded-xl text-sm font-medium text-green-700 hover:bg-green-100">+₹{d}</button>
                                ))}
                            </div>
                            <div className="bg-surface rounded-xl p-4 space-y-2 text-sm mb-4">
                                <div className="flex justify-between"><span>{t('payment.cash.inserted')}:</span><span className="font-bold text-navy">₹{cashAmount}</span></div>
                                <div className="flex justify-between"><span>{t('payment.cash.change')}:</span><span className="font-bold text-success">₹{Math.max(0, cashAmount - amount)}</span></div>
                            </div>
                            <button onClick={processPayment} disabled={cashAmount < amount}
                                className={`kiosk-btn w-full ${cashAmount >= amount ? 'kiosk-btn-primary' : 'bg-gray-200 text-gray-400'}`}>✓ {t('payment.cash.confirm')}</button>
                        </div>
                    )}
                </div>

                {processing && (
                    <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center">
                        <div className="bg-white rounded-2xl p-8 text-center"><Loader size={40} className="animate-spin text-navy mx-auto mb-4" /><p className="font-medium text-navy">Processing payment...</p></div>
                    </div>
                )}
            </div>
        </motion.div>
    );
}
