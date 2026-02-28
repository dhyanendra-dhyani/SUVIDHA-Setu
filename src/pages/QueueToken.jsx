import React, { useState } from 'react';
import { motion } from 'framer-motion';
import toast from 'react-hot-toast';

const services = ['Electricity Billing', 'New Connection', 'Meter Reading', 'Water Supply', 'Gas', 'Municipal', 'General Inquiry'];

export default function QueueToken() {
    const [service, setService] = useState(null);
    const [token, setToken] = useState(null);

    const getToken = () => {
        const num = Math.floor(Math.random() * 20) + 40;
        setToken({ number: `B-${String(num).padStart(3, '0')}`, counter: Math.floor(Math.random() * 5) + 1, service, ahead: Math.floor(Math.random() * 6) + 1, wait: Math.floor(Math.random() * 15) + 5, serving: `B-${String(num - 4).padStart(3, '0')}` });
    };

    return (
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="min-h-screen bg-surface">
            <div className="max-w-[1080px] mx-auto px-4 py-6">
                <h1 className="text-2xl font-bold text-navy text-center">Queue Token / अपना नंबर लें</h1>
                {!token ? (
                    <div className="mt-6">
                        <p className="text-center text-text-secondary mb-4">Which service do you need at counter?</p>
                        <div className="grid grid-cols-2 gap-3">
                            {services.map(s => (
                                <motion.button key={s} whileTap={{ scale: 0.97 }} onClick={() => setService(s)}
                                    className={`kiosk-card bg-white p-4 text-center ${service === s ? 'border-2 border-saffron' : ''}`}>
                                    <p className="text-sm font-medium text-navy">{s}</p>
                                </motion.button>
                            ))}
                        </div>
                        {service && <button onClick={getToken} className="kiosk-btn kiosk-btn-primary w-full mt-6">Get Token</button>}
                    </div>
                ) : (
                    <div className="mt-6">
                        <motion.div initial={{ scale: 0 }} animate={{ scale: [0, 1.1, 1] }} transition={{ type: 'spring', stiffness: 200 }}
                            className="kiosk-card bg-gradient-to-br from-navy to-blue-700 text-white p-8 text-center mx-auto max-w-sm mb-6">
                            <p className="text-sm opacity-80 mb-2">YOUR TOKEN</p>
                            <p className="text-5xl font-black tracking-wider mb-4">{token.number}</p>
                            <div className="grid grid-cols-2 gap-4 text-sm">
                                <div><p className="opacity-70">Counter</p><p className="font-bold text-lg">{token.counter}</p></div>
                                <div><p className="opacity-70">Service</p><p className="font-bold">{token.service}</p></div>
                                <div><p className="opacity-70">Ahead</p><p className="font-bold">{token.ahead}</p></div>
                                <div><p className="opacity-70">Est. Wait</p><p className="font-bold">~{token.wait}min</p></div>
                            </div>
                        </motion.div>
                        <button onClick={() => toast.success('SMS sent to your mobile!')} className="kiosk-btn kiosk-btn-outline w-full max-w-sm mx-auto block mb-6">📱 SMS this token to my mobile</button>
                        <div className="kiosk-card bg-white p-4">
                            <h4 className="font-semibold text-navy mb-3">Live Queue Board</h4>
                            <div className="flex flex-wrap gap-2">
                                {Array.from({ length: 16 }, (_, i) => {
                                    const n = `B-${String(parseInt(token.number.slice(2)) - 8 + i).padStart(3, '0')}`;
                                    const isServing = n === token.serving;
                                    const isYours = n === token.number;
                                    return (
                                        <div key={n} className={`px-3 py-2 rounded-xl text-sm font-mono font-medium text-center min-w-[70px]
                      ${isServing ? 'bg-success text-white animate-pulse' : isYours ? 'bg-saffron text-white' : 'bg-gray-100 text-gray-600'}`}>
                                            {n}
                                            {isServing && <p className="text-[8px] font-sans">NOW SERVING</p>}
                                            {isYours && <p className="text-[8px] font-sans">YOU</p>}
                                        </div>
                                    );
                                })}
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </motion.div>
    );
}
