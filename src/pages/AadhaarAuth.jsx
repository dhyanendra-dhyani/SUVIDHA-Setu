import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { Shield, Lock, CheckCircle, Loader } from 'lucide-react';
import useSessionStore from '../store/useSessionStore';
import NumericKeypad from '../components/NumericKeypad';
import OTPInput from '../components/OTPInput';
import citizens from '../data/mock-citizens.json';

export default function AadhaarAuth() {
    const { t } = useTranslation();
    const navigate = useNavigate();
    const { setAuthenticated } = useSessionStore();
    const [step, setStep] = useState(1);
    const [aadhaar, setAadhaar] = useState('');
    const [consent, setConsent] = useState(false);
    const [otp, setOtp] = useState('');
    const [otpError, setOtpError] = useState(false);
    const [resendTimer, setResendTimer] = useState(30);
    const [loading, setLoading] = useState(false);
    const [linksLoaded, setLinksLoaded] = useState(false);
    const [digiDone, setDigiDone] = useState(false);

    useEffect(() => {
        if (step === 2) {
            const t = setInterval(() => setResendTimer(c => Math.max(0, c - 1)), 1000);
            return () => clearInterval(t);
        }
    }, [step]);

    useEffect(() => {
        if (step === 3) {
            setTimeout(() => setLinksLoaded(true), 1500);
            setTimeout(() => setDigiDone(true), 2500);
            setTimeout(() => {
                setAuthenticated(true, 'aadhaar', citizens[0]);
                navigate('/dashboard');
            }, 4000);
        }
    }, [step]);

    const formatAadhaar = (v) => v.replace(/(\d{4})(?=\d)/g, '$1 ').trim();
    const handleKeyInput = (k) => { if (aadhaar.length < 12) setAadhaar(aadhaar + k); };
    const handleDelete = () => setAadhaar(aadhaar.slice(0, -1));
    const handleSendOtp = () => { if (aadhaar.length === 12 && consent) { setStep(2); } };
    const handleOtpComplete = (val) => { if (val.length === 6) { setLoading(true); setTimeout(() => { setLoading(false); setStep(3); }, 1500); } };
    const citizen = citizens[0];

    if (step === 3) {
        return (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="min-h-screen bg-surface flex items-center justify-center">
                <div className="max-w-md w-full mx-4 text-center">
                    <motion.div initial={{ scale: 0 }} animate={{ scale: [0, 1.2, 1] }} transition={{ type: 'spring', stiffness: 200 }}
                        className="w-24 h-24 mx-auto mb-6 bg-success rounded-full flex items-center justify-center">
                        <CheckCircle size={48} className="text-white" />
                    </motion.div>
                    <h2 className="text-2xl font-bold text-navy mb-1">{t('aadhaarAuth.verifiedTitle')}</h2>
                    <p className="text-text-secondary mb-6">{t('aadhaarAuth.verifiedSub')}</p>
                    <div className="kiosk-card bg-white p-6 text-left mb-4">
                        <div className="flex items-center gap-4 mb-4">
                            <div className="w-14 h-14 bg-navy-50 rounded-full flex items-center justify-center text-2xl">👤</div>
                            <div><p className="font-bold text-navy">{citizen.maskedName}</p><p className="text-xs text-text-secondary">DOB: {citizen.dob}</p></div>
                        </div>
                        <p className="text-sm text-text-secondary">📍 {citizen.address}</p>
                        <p className="text-sm text-text-secondary">🆔 {citizen.maskedAadhaar}</p>
                        <p className="text-sm text-success font-medium mt-2">✓ UIDAI eKYC Verified (Prototype)</p>
                    </div>
                    <div className="kiosk-card bg-white p-4 text-left mb-4">
                        <h4 className="font-semibold text-navy mb-3">Linked Accounts</h4>
                        {!linksLoaded ? (
                            <div className="flex items-center gap-2 text-text-secondary"><Loader size={16} className="animate-spin" /> Loading accounts...</div>
                        ) : citizen.connections.map((c, i) => (
                            <div key={i} className="flex items-center justify-between py-2 border-b last:border-0">
                                <span className="text-sm">{c.icon} {c.provider} — #{c.consumerId}</span>
                                <span className="text-xs text-success font-medium">Active ✓</span>
                            </div>
                        ))}
                    </div>
                    <div className="kiosk-card bg-white p-4 text-left">
                        <p className="text-sm">{digiDone ? '✓ DigiLocker: 5 documents available' : '🔗 DigiLocker: Linking...'}</p>
                    </div>
                    <p className="text-sm text-text-secondary mt-4">{t('aadhaarAuth.continueIn')}...</p>
                </div>
            </motion.div>
        );
    }

    return (
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="min-h-screen bg-surface">
            <div className="max-w-[600px] mx-auto px-4 py-6">
                <div className="flex items-center gap-4 mb-8">
                    {[1, 2, 3].map(s => (
                        <div key={s} className="flex-1 flex items-center gap-2">
                            <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold ${step >= s ? 'bg-navy text-white' : 'bg-gray-200 text-gray-500'}`}>{s}</div>
                            <span className={`text-xs ${step >= s ? 'text-navy font-medium' : 'text-gray-400'}`}>{t(`aadhaarAuth.step${s}`)}</span>
                            {s < 3 && <div className={`flex-1 h-0.5 ${step > s ? 'bg-navy' : 'bg-gray-200'}`} />}
                        </div>
                    ))}
                </div>

                {step === 1 && (
                    <div>
                        <div className="kiosk-card bg-white p-6 mb-6">
                            <div className="text-center mb-4">
                                <Shield size={32} className="mx-auto text-navy mb-2" />
                                <div className="text-3xl font-mono font-bold text-navy tracking-[0.3em] mb-4 min-h-[48px]">
                                    {aadhaar.length > 0 ? formatAadhaar('●'.repeat(Math.max(0, aadhaar.length - 4)) + aadhaar.slice(-4)) : '●●●● ●●●● ●●●●'}
                                </div>
                            </div>
                            <NumericKeypad onInput={handleKeyInput} onDelete={handleDelete} onSubmit={handleSendOtp} />
                        </div>
                        <label className="flex items-start gap-3 mb-4 cursor-pointer">
                            <input type="checkbox" checked={consent} onChange={e => setConsent(e.target.checked)} className="mt-1 w-5 h-5 accent-navy" />
                            <span className="text-sm text-text-secondary">{t('aadhaarAuth.consent')}</span>
                        </label>
                        <div className="flex items-center gap-2 text-sm text-text-secondary mb-4"><Lock size={14} /> {t('aadhaarAuth.security')}</div>
                        <button onClick={handleSendOtp} disabled={aadhaar.length < 12 || !consent}
                            className={`kiosk-btn w-full ${aadhaar.length >= 12 && consent ? 'kiosk-btn-primary' : 'bg-gray-200 text-gray-400 cursor-not-allowed'}`}>
                            {t('aadhaarAuth.sendOtp')} →
                        </button>
                    </div>
                )}

                {step === 2 && (
                    <div>
                        <div className="kiosk-card bg-blue-50 p-4 mb-6 border border-blue-100">
                            <p className="text-sm text-blue-700">📱 {t('aadhaarAuth.otpSent')} ●●●●●●7834</p>
                            <p className="text-xs text-blue-500 mt-1">{t('aadhaarAuth.otpNote')}</p>
                        </div>
                        <div className="kiosk-card bg-white p-6 mb-6">
                            <OTPInput length={6} value={otp} onChange={setOtp} onComplete={handleOtpComplete} error={otpError} />
                            {loading && <div className="flex items-center justify-center gap-2 mt-4 text-navy"><Loader size={20} className="animate-spin" /> Verifying...</div>}
                        </div>
                        <div className="flex items-center justify-between">
                            <button onClick={() => setStep(1)} className="text-sm text-navy hover:underline">← {t('aadhaarAuth.changeAadhaar')}</button>
                            <button disabled={resendTimer > 0} onClick={() => setResendTimer(30)} className={`text-sm ${resendTimer > 0 ? 'text-gray-400' : 'text-saffron font-medium'}`}>
                                {resendTimer > 0 ? `${t('aadhaarAuth.resend')} (${resendTimer}s)` : t('aadhaarAuth.resend')}
                            </button>
                        </div>
                    </div>
                )}
            </div>
        </motion.div>
    );
}
