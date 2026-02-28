import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, ChevronDown } from 'lucide-react';
import schemesData from '../data/mock-schemes.json';

export default function Schemes() {
    const [filter, setFilter] = useState('all');
    const [search, setSearch] = useState('');
    const [modal, setModal] = useState(null);
    const [answers, setAnswers] = useState({});
    const [result, setResult] = useState(null);
    const [expanded, setExpanded] = useState(null);

    const filters = ['all', 'agriculture', 'health', 'housing', 'employment', 'education'];
    const filtered = schemesData.filter(s => (filter === 'all' || s.category === filter) && (s.name.toLowerCase().includes(search.toLowerCase()) || s.nameHi.includes(search)));

    const checkEligibility = () => {
        const yesCount = Object.values(answers).filter(Boolean).length;
        setResult(yesCount >= Math.ceil(modal.questions.length / 2));
    };

    return (
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="min-h-screen bg-surface">
            <div className="max-w-[1080px] mx-auto px-4 py-6">
                <h1 className="text-2xl font-bold text-navy text-center">सरकारी योजनाएं / Government Schemes</h1>
                <input value={search} onChange={e => setSearch(e.target.value)} className="w-full mt-4 px-4 py-3 border-2 rounded-xl focus:border-navy outline-none" placeholder="Search schemes / योजना खोजें" />
                <div className="flex gap-2 mt-3 mb-6 overflow-x-auto">
                    {filters.map(f => (
                        <button key={f} onClick={() => setFilter(f)} className={`px-3 py-1.5 rounded-full text-xs font-medium whitespace-nowrap ${filter === f ? 'bg-navy text-white' : 'bg-white border text-navy'}`}>{f.charAt(0).toUpperCase() + f.slice(1)}</button>
                    ))}
                </div>
                <div className="grid grid-cols-3 gap-3">
                    {filtered.map(s => (
                        <div key={s.id} className={`kiosk-card bg-gradient-to-br ${s.gradient} text-white p-4`}>
                            <h4 className="font-bold text-sm">{s.nameHi}</h4>
                            <p className="text-xs opacity-90">{s.name}</p>
                            <p className="text-[10px] mt-1 opacity-70">{s.ministry}</p>
                            <p className="text-xs mt-2 opacity-80">{s.brief.slice(0, 80)}...</p>
                            <div className="flex gap-1 mt-3">
                                <button onClick={() => { setModal(s); setAnswers({}); setResult(null); }} className="px-2 py-1 bg-white/20 rounded-lg text-[10px] font-medium">Check Eligibility</button>
                                <button onClick={() => setExpanded(expanded === s.id ? null : s.id)} className="px-2 py-1 bg-white/10 rounded-lg text-[10px]">Know More</button>
                            </div>
                            {expanded === s.id && <p className="text-xs mt-2 opacity-90">{s.brief}</p>}
                        </div>
                    ))}
                </div>
            </div>

            <AnimatePresence>
                {modal && (
                    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center" onClick={() => setModal(null)}>
                        <motion.div initial={{ scale: 0.8 }} animate={{ scale: 1 }} className="bg-white rounded-2xl p-6 max-w-md w-full mx-4" onClick={e => e.stopPropagation()}>
                            <h3 className="font-bold text-navy text-lg mb-4">{modal.name} — Eligibility Check</h3>
                            {!result && result !== false ? (
                                <div className="space-y-3">
                                    {modal.questions.map((q, i) => (
                                        <div key={i} className="flex items-center justify-between p-3 bg-surface rounded-xl">
                                            <span className="text-sm">{q.qHi || q.q}</span>
                                            <div className="flex gap-2">
                                                <button onClick={() => setAnswers({ ...answers, [i]: true })} className={`px-3 py-1 rounded-lg text-xs ${answers[i] === true ? 'bg-success text-white' : 'bg-gray-100'}`}>Yes</button>
                                                <button onClick={() => setAnswers({ ...answers, [i]: false })} className={`px-3 py-1 rounded-lg text-xs ${answers[i] === false ? 'bg-error text-white' : 'bg-gray-100'}`}>No</button>
                                            </div>
                                        </div>
                                    ))}
                                    <button onClick={checkEligibility} disabled={Object.keys(answers).length < modal.questions.length} className="kiosk-btn kiosk-btn-primary w-full mt-4">Check</button>
                                </div>
                            ) : (
                                <div className="text-center py-4">
                                    <span className="text-4xl">{result ? '✅' : '❌'}</span>
                                    <p className="text-lg font-bold text-navy mt-2">{result ? 'You may be eligible!' : 'You may not qualify currently'}</p>
                                    <button onClick={() => setModal(null)} className="kiosk-btn kiosk-btn-outline mt-4">Close</button>
                                </div>
                            )}
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </motion.div>
    );
}
