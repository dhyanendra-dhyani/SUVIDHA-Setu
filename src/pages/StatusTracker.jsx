import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Search } from 'lucide-react';
import StatusTimeline from '../components/StatusTimeline';

const mockResult = {
    id: 'SUVIDHA-CMP-202601-04432', type: 'complaint', category: 'No Power / Supply Outage',
    steps: [
        { name: 'Submitted', done: true, date: '2026-02-28T14:32:00' },
        { name: 'Received', done: true, date: '2026-02-28T14:35:00' },
        { name: 'Assigned', done: true, date: '2026-02-28T15:10:00' },
        { name: 'In Progress', done: true, date: '2026-02-28T16:00:00' },
        { name: 'Resolved', done: false },
    ],
    timeline: [
        { date: '28-Feb-2026 14:32', action: 'Complaint registered via SUVIDHA Kiosk' },
        { date: '28-Feb-2026 14:35', action: 'Auto-acknowledged, ticket created in CRM' },
        { date: '28-Feb-2026 15:10', action: 'Assigned to Zone 3 Field Team (T-*34)' },
        { date: 'Expected: 01-Mar-2026', action: 'Field inspection scheduled' },
    ],
};

export default function StatusTracker() {
    const [query, setQuery] = useState('');
    const [result, setResult] = useState(null);

    const search = () => { if (query) setResult(mockResult); };

    return (
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="min-h-screen bg-surface">
            <div className="max-w-[1080px] mx-auto px-4 py-6">
                <h1 className="text-2xl font-bold text-navy text-center mb-6">Status Tracker</h1>
                <div className="flex gap-2 mb-6">
                    <input value={query} onChange={e => setQuery(e.target.value)} onKeyDown={e => e.key === 'Enter' && search()}
                        className="flex-1 px-4 py-3 border-2 rounded-xl focus:border-navy outline-none" placeholder="Enter Complaint ID / Application Number / Transaction ID" />
                    <button onClick={search} className="kiosk-btn kiosk-btn-primary px-6"><Search size={20} /></button>
                </div>
                {result && (
                    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
                        <div className="kiosk-card bg-white p-6 mb-4">
                            <div className="flex items-center justify-between mb-4">
                                <h3 className="font-bold text-navy">{result.id}</h3>
                                <span className="px-2 py-0.5 bg-orange-100 text-orange-700 rounded-full text-xs font-medium">In Progress</span>
                            </div>
                            <StatusTimeline steps={result.steps} />
                        </div>
                        <div className="kiosk-card bg-white p-6">
                            <h4 className="font-semibold text-navy mb-3">Timeline</h4>
                            {result.timeline.map((t, i) => (
                                <div key={i} className="flex gap-4 mb-3 last:mb-0">
                                    <div className="w-2 h-2 mt-2 bg-navy rounded-full flex-shrink-0" />
                                    <div><p className="text-xs text-text-secondary">{t.date}</p><p className="text-sm text-navy">{t.action}</p></div>
                                </div>
                            ))}
                        </div>
                    </motion.div>
                )}
            </div>
        </motion.div>
    );
}
