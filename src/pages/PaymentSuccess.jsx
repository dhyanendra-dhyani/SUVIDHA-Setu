import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { CheckCircle, Download, Home } from 'lucide-react';
import toast from 'react-hot-toast';

export default function PaymentSuccess() {
    const { t } = useTranslation();
    const navigate = useNavigate();
    const [countdown, setCountdown] = useState(30);
    const txId = `SV${new Date().getFullYear()}${String(new Date().getMonth() + 1).padStart(2, '0')}${String(new Date().getDate()).padStart(2, '0')}${String(Math.floor(Math.random() * 100)).padStart(2, '0')}`;

    useEffect(() => {
        setTimeout(() => toast('📱 SMS confirmation sent to ●●●●●●7834', { duration: 4000 }), 1000);
        setTimeout(() => toast('📧 Email receipt sent (if registered)', { duration: 4000 }), 2000);
        const timer = setInterval(() => {
            setCountdown(c => { if (c <= 1) { navigate('/attract'); return 0; } return c - 1; });
        }, 1000);
        return () => clearInterval(timer);
    }, []);

    const downloadPDF = async () => {
        const el = document.getElementById('receipt-card');
        if (!el) return;
        try {
            const html2pdf = (await import('html2pdf.js')).default;
            html2pdf().set({ margin: 10, filename: `SUVIDHA-Receipt-${txId}.pdf`, image: { type: 'jpeg', quality: 0.98 }, html2canvas: { scale: 2 }, jsPDF: { unit: 'mm', format: 'a5' } }).from(el).save();
        } catch { toast.error('PDF generation failed'); }
    };

    return (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="min-h-screen bg-white flex items-center justify-center">
            <div className="max-w-md w-full mx-4 text-center">
                <motion.div initial={{ scale: 0 }} animate={{ scale: [0, 1.2, 1] }} transition={{ type: 'spring', stiffness: 200 }}
                    className="w-24 h-24 mx-auto mb-6 bg-success rounded-full flex items-center justify-center">
                    <CheckCircle size={48} className="text-white" />
                </motion.div>
                <h1 className="text-2xl font-bold text-navy mb-1">✓ {t('paymentSuccess.titleHi')}</h1>
                <h2 className="text-lg text-success mb-6">{t('paymentSuccess.title')}</h2>

                <div id="receipt-card" className="kiosk-card bg-white border-2 border-gray-100 p-6 text-left text-sm mb-6">
                    <div className="text-center mb-4">
                        <h3 className="font-bold text-navy text-lg">SUVIDHA KIOSK RECEIPT</h3>
                        <p className="text-xs text-text-secondary">C-DAC | MeitY</p>
                        <hr className="my-3" />
                    </div>
                    <div className="space-y-2">
                        <div className="flex justify-between"><span className="text-text-secondary">Transaction ID</span><span className="font-mono font-medium">{txId}</span></div>
                        <div className="flex justify-between"><span className="text-text-secondary">BBPS Ref</span><span className="font-mono">BBPS7834910 (Mock)</span></div>
                        <div className="flex justify-between"><span className="text-text-secondary">Date</span><span>{new Date().toLocaleString('en-IN')}</span></div>
                        <div className="flex justify-between"><span className="text-text-secondary">Service</span><span>Electricity — BSES</span></div>
                        <div className="flex justify-between"><span className="text-text-secondary">Consumer</span><span>Vi**k K***a*r</span></div>
                        <div className="flex justify-between"><span className="text-text-secondary">Period</span><span>January 2026</span></div>
                        <div className="flex justify-between text-lg font-bold text-navy"><span>Amount Paid</span><span>₹1,247.00</span></div>
                        <div className="flex justify-between"><span className="text-text-secondary">Payment Mode</span><span>UPI</span></div>
                        <div className="flex justify-between"><span className="text-text-secondary">Status</span><span className="text-success font-medium">✓ SUCCESS</span></div>
                    </div>
                    <hr className="my-3" />
                    <p className="text-center text-xs text-text-secondary italic">Thank you for using SUVIDHA</p>
                </div>

                <div className="flex gap-3 mb-6">
                    <button onClick={downloadPDF} className="kiosk-btn kiosk-btn-primary flex-1"><Download size={18} /> {t('paymentSuccess.download')}</button>
                    <button onClick={() => navigate('/home')} className="kiosk-btn kiosk-btn-outline flex-1"><Home size={18} /> {t('paymentSuccess.home')}</button>
                </div>
                <p className="text-sm text-text-secondary">{t('paymentSuccess.autoLogout')} ({countdown}s)</p>
            </div>
        </motion.div>
    );
}
