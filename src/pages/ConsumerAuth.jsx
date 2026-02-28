import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import useSessionStore from '../store/useSessionStore';
import citizens from '../data/mock-citizens.json';

export default function ConsumerAuth() {
    const navigate = useNavigate();
    const { setAuthenticated } = useSessionStore();
    const [consumerId, setConsumerId] = useState('');
    const [serviceType, setServiceType] = useState('electricity');
    const [dob, setDob] = useState('');

    const handleSubmit = () => {
        setAuthenticated(true, 'consumer', citizens[2]);
        setTimeout(() => navigate('/dashboard'), 800);
    };

    return (
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="min-h-screen bg-surface">
            <div className="max-w-[600px] mx-auto px-4 py-8">
                <h2 className="text-2xl font-bold text-navy text-center mb-6">Consumer ID Login</h2>
                <div className="kiosk-card bg-white p-6 space-y-4">
                    <div>
                        <label className="text-sm font-medium text-navy block mb-1">Service Type</label>
                        <div className="flex gap-2">
                            {['electricity', 'water', 'gas', 'municipal'].map(s => (
                                <button key={s} onClick={() => setServiceType(s)}
                                    className={`flex-1 py-2 rounded-xl text-sm font-medium transition-all ${serviceType === s ? 'bg-navy text-white' : 'bg-gray-100 text-gray-600'}`}>
                                    {s.charAt(0).toUpperCase() + s.slice(1)}
                                </button>
                            ))}
                        </div>
                    </div>
                    <div>
                        <label className="text-sm font-medium text-navy block mb-1">Consumer ID</label>
                        <input type="text" value={consumerId} onChange={e => setConsumerId(e.target.value)}
                            className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl text-lg focus:border-navy outline-none" placeholder="e.g. BSES123456" />
                    </div>
                    <div>
                        <label className="text-sm font-medium text-navy block mb-1">Date of Birth</label>
                        <input type="date" value={dob} onChange={e => setDob(e.target.value)}
                            className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-navy outline-none" />
                    </div>
                    <button onClick={handleSubmit} disabled={!consumerId || !dob}
                        className={`kiosk-btn w-full ${consumerId && dob ? 'kiosk-btn-primary' : 'bg-gray-200 text-gray-400'}`}>Login →</button>
                </div>
            </div>
        </motion.div>
    );
}
