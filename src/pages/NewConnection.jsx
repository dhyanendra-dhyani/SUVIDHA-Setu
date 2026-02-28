import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Zap, Flame, Droplets, Upload, Link, CheckCircle } from 'lucide-react';
import toast from 'react-hot-toast';

const steps = ['Applicant Details', 'Property Details', 'Document Upload', 'Review & Submit'];

export default function NewConnection() {
    const navigate = useNavigate();
    const [step, setStep] = useState(0);
    const [service, setService] = useState('electricity');
    const [connType, setConnType] = useState('residential');
    const [form, setForm] = useState({ name: '', mobile: '', email: '', aadhaar: '', address: '', city: 'Mumbai', pincode: '', propertyType: 'owned', area: '', load: '', floor: '', building: '' });
    const [docs, setDocs] = useState([false, false, false, false]);
    const [declared, setDeclared] = useState(false);
    const [submitted, setSubmitted] = useState(false);

    const up = (k, v) => setForm({ ...form, [k]: v });
    const refId = `SUVIDHA-NC-2026-${Date.now().toString().slice(-6)}`;

    if (submitted) {
        return (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="min-h-screen bg-surface flex items-center justify-center">
                <div className="max-w-md w-full mx-4 text-center">
                    <motion.div initial={{ scale: 0 }} animate={{ scale: [0, 1.2, 1] }} transition={{ type: 'spring', stiffness: 200 }} className="w-20 h-20 mx-auto mb-4 bg-success rounded-full flex items-center justify-center"><CheckCircle size={40} className="text-white" /></motion.div>
                    <h2 className="text-xl font-bold text-navy mb-2">Application Submitted!</h2>
                    <div className="kiosk-card bg-white p-4 text-left text-sm mb-4">
                        <p><strong>Reference:</strong> {refId}</p>
                        <p><strong>Service:</strong> {service}</p>
                        <p><strong>Expected:</strong> 15-20 working days</p>
                    </div>
                    <button onClick={() => navigate('/status')} className="kiosk-btn kiosk-btn-primary w-full">Track Status</button>
                    <button onClick={() => navigate('/home')} className="kiosk-btn kiosk-btn-outline w-full mt-2">Home</button>
                </div>
            </motion.div>
        );
    }

    return (
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="min-h-screen bg-surface">
            <div className="max-w-[800px] mx-auto px-4 py-6">
                <h1 className="text-2xl font-bold text-navy text-center mb-4">New Connection Application</h1>
                <div className="flex gap-2 mb-4 justify-center">
                    {[{ k: 'electricity', i: <Zap size={18} /> }, { k: 'gas', i: <Flame size={18} /> }, { k: 'water', i: <Droplets size={18} /> }].map(s => (
                        <button key={s.k} onClick={() => setService(s.k)} className={`flex items-center gap-1 px-4 py-2 rounded-xl text-sm font-medium ${service === s.k ? 'bg-navy text-white' : 'bg-white border text-navy'}`}>{s.i} {s.k}</button>
                    ))}
                </div>
                <div className="flex items-center gap-1 mb-6 justify-center">
                    {steps.map((s, i) => (
                        <React.Fragment key={i}>
                            <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold ${step >= i ? 'bg-navy text-white' : 'bg-gray-200 text-gray-500'}`}>{i + 1}</div>
                            <span className={`text-xs mx-1 ${step >= i ? 'text-navy font-medium' : 'text-gray-400'}`}>{s}</span>
                            {i < 3 && <div className={`w-8 h-0.5 ${step > i ? 'bg-navy' : 'bg-gray-200'}`} />}
                        </React.Fragment>
                    ))}
                </div>
                <div className="kiosk-card bg-white p-6">
                    {step === 0 && (
                        <div className="space-y-3">
                            <input className="w-full px-4 py-3 border-2 rounded-xl focus:border-navy outline-none" placeholder="Full Name" value={form.name} onChange={e => up('name', e.target.value)} />
                            <input className="w-full px-4 py-3 border-2 rounded-xl focus:border-navy outline-none" placeholder="Mobile Number" value={form.mobile} onChange={e => up('mobile', e.target.value)} />
                            <input className="w-full px-4 py-3 border-2 rounded-xl focus:border-navy outline-none" placeholder="Email (optional)" value={form.email} onChange={e => up('email', e.target.value)} />
                            <input className="w-full px-4 py-3 border-2 rounded-xl focus:border-navy outline-none" placeholder="Aadhaar (optional)" value={form.aadhaar} onChange={e => up('aadhaar', e.target.value)} />
                        </div>
                    )}
                    {step === 1 && (
                        <div className="space-y-3">
                            <input className="w-full px-4 py-3 border-2 rounded-xl focus:border-navy outline-none" placeholder="Full Address" value={form.address} onChange={e => up('address', e.target.value)} />
                            <div className="flex gap-3">
                                <input className="flex-1 px-4 py-3 border-2 rounded-xl focus:border-navy outline-none" placeholder="Pincode" value={form.pincode} onChange={e => up('pincode', e.target.value)} />
                                <input className="flex-1 px-4 py-3 border-2 rounded-xl focus:border-navy outline-none" placeholder="City" value={form.city} onChange={e => up('city', e.target.value)} />
                            </div>
                            <select className="w-full px-4 py-3 border-2 rounded-xl" value={form.propertyType} onChange={e => up('propertyType', e.target.value)}>
                                <option value="owned">Owned</option><option value="rented">Rented</option><option value="construction">Under Construction</option>
                            </select>
                            <input className="w-full px-4 py-3 border-2 rounded-xl focus:border-navy outline-none" placeholder="Plot Area (sq ft)" value={form.area} onChange={e => up('area', e.target.value)} />
                            <input className="w-full px-4 py-3 border-2 rounded-xl focus:border-navy outline-none" placeholder="Required Load/Capacity" value={form.load} onChange={e => up('load', e.target.value)} />
                        </div>
                    )}
                    {step === 2 && (
                        <div className="space-y-3">
                            {['Identity Proof', 'Address Proof', 'Property Document', 'NOC (if rented)'].map((d, i) => (
                                <div key={i} className="flex items-center justify-between p-3 border rounded-xl">
                                    <span className="text-sm text-navy">{d}</span>
                                    <div className="flex gap-2">
                                        <button onClick={() => { const nd = [...docs]; nd[i] = true; setDocs(nd); toast.success('File uploaded'); }} className="px-3 py-1.5 border rounded-lg text-xs flex items-center gap-1"><Upload size={12} /> Upload</button>
                                        <button onClick={() => { const nd = [...docs]; nd[i] = true; setDocs(nd); toast.success(`${d} fetched from DigiLocker`); }} className="px-3 py-1.5 bg-blue-50 border border-blue-200 rounded-lg text-xs flex items-center gap-1 text-blue-700"><Link size={12} /> DigiLocker</button>
                                    </div>
                                    {docs[i] && <CheckCircle size={16} className="text-success ml-2" />}
                                </div>
                            ))}
                        </div>
                    )}
                    {step === 3 && (
                        <div className="space-y-3 text-sm">
                            <div className="bg-surface rounded-xl p-4 space-y-1">
                                <p><strong>Name:</strong> {form.name || '-'}</p><p><strong>Mobile:</strong> {form.mobile || '-'}</p>
                                <p><strong>Address:</strong> {form.address || '-'}, {form.city}</p><p><strong>Service:</strong> {service} ({connType})</p>
                            </div>
                            <label className="flex items-start gap-2 cursor-pointer">
                                <input type="checkbox" checked={declared} onChange={e => setDeclared(e.target.checked)} className="mt-1 w-5 h-5 accent-navy" />
                                <span className="text-xs text-text-secondary">I declare all information provided is true and correct. I consent to inspection of premises by authorized officials.</span>
                            </label>
                        </div>
                    )}
                    <div className="flex gap-3 mt-6">
                        {step > 0 && <button onClick={() => setStep(step - 1)} className="kiosk-btn kiosk-btn-outline flex-1">← Back</button>}
                        {step < 3 ? (
                            <button onClick={() => setStep(step + 1)} className="kiosk-btn kiosk-btn-primary flex-1">Next →</button>
                        ) : (
                            <button onClick={() => setSubmitted(true)} disabled={!declared} className={`kiosk-btn flex-1 ${declared ? 'kiosk-btn-primary' : 'bg-gray-200 text-gray-400'}`}>✅ Submit Application</button>
                        )}
                    </div>
                </div>
            </div>
        </motion.div>
    );
}
