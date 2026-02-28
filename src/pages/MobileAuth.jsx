import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import useSessionStore from '../store/useSessionStore';
import OTPInput from '../components/OTPInput';
import citizens from '../data/mock-citizens.json';

export default function MobileAuth() {
    const { t } = useTranslation();
    const navigate = useNavigate();
    const { setAuthenticated } = useSessionStore();
    const [step, setStep] = useState(1);
    const [mobile, setMobile] = useState('');
    const [otp, setOtp] = useState('');

    return (
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="min-h-screen bg-surface">
            <div className="max-w-[600px] mx-auto px-4 py-8">
                <h2 className="text-2xl font-bold text-navy text-center mb-6">{t('auth.mobile.title')}</h2>
                {step === 1 && (
                    <div className="kiosk-card bg-white p-6">
                        <label className="text-sm font-medium text-navy block mb-2">Mobile Number</label>
                        <div className="flex items-center gap-2 mb-6">
                            <span className="px-3 py-3 bg-gray-100 rounded-l-xl font-medium text-navy border border-gray-200">+91</span>
                            <input type="tel" maxLength={10} value={mobile} onChange={e => setMobile(e.target.value.replace(/\D/g, ''))}
                                className="flex-1 px-4 py-3 border-2 border-gray-200 rounded-r-xl text-lg font-mono focus:border-navy outline-none" placeholder="Enter 10-digit mobile" />
                        </div>
                        <button onClick={() => { if (mobile.length === 10) setStep(2); }} disabled={mobile.length < 10}
                            className={`kiosk-btn w-full ${mobile.length === 10 ? 'kiosk-btn-primary' : 'bg-gray-200 text-gray-400'}`}>Send OTP →</button>
                    </div>
                )}
                {step === 2 && (
                    <div className="kiosk-card bg-white p-6">
                        <p className="text-sm text-blue-700 bg-blue-50 p-3 rounded-xl mb-4">📱 OTP sent to +91 {mobile.slice(0, 2)}●●●●{mobile.slice(-4)}</p>
                        <OTPInput length={6} value={otp} onChange={setOtp} onComplete={() => {
                            setAuthenticated(true, 'mobile', { ...citizens[1], maskedName: 'Pr**a Sh***a' });
                            setTimeout(() => navigate('/dashboard'), 1000);
                        }} />
                        <button onClick={() => setStep(1)} className="text-sm text-navy mt-4 hover:underline">← Change Number</button>
                    </div>
                )}
            </div>
        </motion.div>
    );
}
