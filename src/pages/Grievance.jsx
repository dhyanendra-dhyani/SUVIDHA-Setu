import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Camera, Mic, CheckCircle } from 'lucide-react';
import toast from 'react-hot-toast';

const categories = [
    { label: 'No Power / Supply Outage', color: 'bg-red-500', icon: '🔴' },
    { label: 'Billing Dispute / Wrong Amount', color: 'bg-orange-500', icon: '🟠' },
    { label: 'Meter Fault / Tampering', color: 'bg-yellow-500', icon: '🟡' },
    { label: 'New Connection Delay', color: 'bg-green-500', icon: '🟢' },
    { label: 'Water Quality / Contamination', color: 'bg-blue-500', icon: '🔵' },
    { label: 'Corruption / Misconduct', color: 'bg-purple-500', icon: '🟣' },
    { label: 'Road / Drainage / Sewage', color: 'bg-amber-700', icon: '🟤' },
    { label: 'Street Light / Municipal', color: 'bg-gray-600', icon: '⚫' },
    { label: 'Other / General Feedback', color: 'bg-gray-300', icon: '⚪' },
];

export default function Grievance() {
    const navigate = useNavigate();
    const [category, setCategory] = useState(null);
    const [subject, setSubject] = useState('');
    const [desc, setDesc] = useState('');
    const [urgency, setUrgency] = useState('normal');
    const [submitted, setSubmitted] = useState(false);
    const cmpId = `SUVIDHA-CMP-202602-${String(Math.floor(Math.random() * 99999)).padStart(5, '0')}`;

    const handleVoice = () => {
        const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
        if (!SR) { toast.error('Speech not supported'); return; }
        const r = new SR(); r.lang = 'hi-IN'; r.onresult = (e) => setDesc(e.results[0][0].transcript); r.start();
        toast('🎙️ Listening...', { duration: 2000 });
    };

    if (submitted) {
        return (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="min-h-screen bg-surface flex items-center justify-center">
                <div className="max-w-md w-full mx-4 text-center">
                    <motion.div initial={{ scale: 0 }} animate={{ scale: [0, 1.2, 1] }} transition={{ type: 'spring', stiffness: 200 }} className="w-20 h-20 mx-auto mb-4 bg-success rounded-full flex items-center justify-center"><CheckCircle size={40} className="text-white" /></motion.div>
                    <h2 className="text-xl font-bold text-navy mb-2">Complaint Registered!</h2>
                    <div className="kiosk-card bg-white p-4 text-left text-sm mb-4 space-y-1">
                        <p><strong>ID:</strong> {cmpId}</p>
                        <p><strong>Category:</strong> {category}</p>
                        <p><strong>Priority:</strong> {urgency === 'emergency' ? 'HIGH' : urgency === 'urgent' ? 'MEDIUM' : 'NORMAL'}</p>
                        <p className="text-xs text-text-secondary mt-2">CPGRAMS Ref: PG/2026/{Math.floor(Math.random() * 99999)} (Prototype)</p>
                    </div>
                    <button onClick={() => navigate('/status')} className="kiosk-btn kiosk-btn-primary w-full">Track Status</button>
                    <button onClick={() => navigate('/home')} className="kiosk-btn kiosk-btn-outline w-full mt-2">Home</button>
                </div>
            </motion.div>
        );
    }

    return (
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="min-h-screen bg-surface">
            <div className="max-w-[1080px] mx-auto px-4 py-6">
                <h1 className="text-2xl font-bold text-navy text-center">शिकायत दर्ज करें / Register Complaint</h1>
                {!category ? (
                    <div className="grid grid-cols-3 gap-3 mt-6">
                        {categories.map(c => (
                            <motion.button key={c.label} whileTap={{ scale: 0.97 }} onClick={() => setCategory(c.label)}
                                className="kiosk-card bg-white p-4 text-center hover:shadow-kiosk-hover">
                                <span className="text-2xl block mb-2">{c.icon}</span>
                                <p className="text-sm font-medium text-navy">{c.label}</p>
                            </motion.button>
                        ))}
                    </div>
                ) : (
                    <div className="kiosk-card bg-white p-6 mt-6 space-y-4">
                        <div className="flex items-center gap-2">
                            <span className="px-3 py-1 bg-navy text-white rounded-full text-xs">{category}</span>
                            <button onClick={() => setCategory(null)} className="text-xs text-text-secondary hover:underline">Change</button>
                        </div>
                        <input className="w-full px-4 py-3 border-2 rounded-xl focus:border-navy outline-none" placeholder="Subject" value={subject} onChange={e => setSubject(e.target.value)} />
                        <div className="relative">
                            <textarea className="w-full px-4 py-3 border-2 rounded-xl focus:border-navy outline-none resize-none h-24" placeholder="Describe your issue (max 200 chars)" maxLength={200} value={desc} onChange={e => setDesc(e.target.value)} />
                            <div className="absolute bottom-2 right-2 flex items-center gap-2">
                                <span className="text-xs text-text-secondary">{desc.length}/200</span>
                                <button onClick={handleVoice} className="p-1.5 bg-navy-50 rounded-lg"><Mic size={14} className="text-navy" /></button>
                            </div>
                        </div>
                        <div><label className="text-sm font-medium text-navy block mb-2">Urgency</label>
                            <div className="flex gap-2">
                                {[{ k: 'normal', l: '🟢 Normal (5-7 days)' }, { k: 'urgent', l: '🟠 Urgent (48 hrs)' }, { k: 'emergency', l: '🔴 Emergency (4 hrs)' }].map(u => (
                                    <button key={u.k} onClick={() => setUrgency(u.k)} className={`flex-1 py-2 rounded-xl text-xs font-medium ${urgency === u.k ? 'bg-navy text-white' : 'bg-gray-100 text-gray-600'}`}>{u.l}</button>
                                ))}
                            </div>
                        </div>
                        <button className="flex items-center gap-2 px-4 py-2 border rounded-xl text-sm text-navy"><Camera size={16} /> Add Photo Evidence</button>
                        <button onClick={() => setSubmitted(true)} disabled={!subject} className={`kiosk-btn w-full ${subject ? 'kiosk-btn-primary' : 'bg-gray-200 text-gray-400'}`}>📝 SUBMIT COMPLAINT</button>
                    </div>
                )}
            </div>
        </motion.div>
    );
}
