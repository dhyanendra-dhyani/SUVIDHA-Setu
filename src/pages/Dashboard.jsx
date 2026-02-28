import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { BarChart3, CreditCard, Cable, FileText, MessageSquare, Landmark, Download, Eye } from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, ResponsiveContainer, Tooltip } from 'recharts';
import useSessionStore from '../store/useSessionStore';
import StatusTimeline from '../components/StatusTimeline';
import bills from '../data/mock-bills.json';
import complaints from '../data/mock-complaints.json';
import transactions from '../data/mock-transactions.json';
import citizens from '../data/mock-citizens.json';
import schemes from '../data/mock-schemes.json';

const tabs = [
    { id: 'overview', icon: <BarChart3 size={16} />, key: 'overview' },
    { id: 'bills', icon: <CreditCard size={16} />, key: 'bills' },
    { id: 'connections', icon: <Cable size={16} />, key: 'connections' },
    { id: 'documents', icon: <FileText size={16} />, key: 'documents' },
    { id: 'complaints', icon: <MessageSquare size={16} />, key: 'complaints' },
    { id: 'schemes', icon: <Landmark size={16} />, key: 'schemes' },
];

const elecData = [{ m: 'Sep', v: 310 }, { m: 'Oct', v: 280 }, { m: 'Nov', v: 350 }, { m: 'Dec', v: 312 }, { m: 'Jan', v: 387 }, { m: 'Feb', v: 340 }];
const waterData = [{ m: 'Sep', v: 14 }, { m: 'Oct', v: 16 }, { m: 'Nov', v: 15 }, { m: 'Dec', v: 18 }, { m: 'Jan', v: 18 }, { m: 'Feb', v: 17 }];

const docs = [
    { name: 'Aadhaar Card', issuer: 'UIDAI', icon: '🪪' },
    { name: 'PAN Card', issuer: 'CBDT/IT Dept', icon: '💳' },
    { name: 'Property Document', issuer: 'Sub-Registrar', icon: '🏠' },
    { name: 'Ration Card', issuer: 'State Govt', icon: '🍱' },
    { name: 'Driving License', issuer: 'RTO', icon: '🚗' },
];

export default function Dashboard() {
    const { t } = useTranslation();
    const navigate = useNavigate();
    const { citizenData } = useSessionStore();
    const [tab, setTab] = useState('overview');
    const citizen = citizenData || citizens[0];

    return (
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="min-h-screen bg-surface">
            <div className="max-w-[1080px] mx-auto px-4 py-4">
                {/* Profile Header */}
                <div className="kiosk-card bg-white p-4 mb-4">
                    <div className="flex items-center gap-4">
                        <div className="w-14 h-14 bg-navy-50 rounded-full flex items-center justify-center text-2xl">👤</div>
                        <div className="flex-1">
                            <h2 className="font-bold text-navy text-lg">{citizen.maskedName}</h2>
                            <div className="flex gap-2 mt-1">
                                <span className="px-2 py-0.5 bg-green-100 text-green-700 text-xs rounded-full">✓ Aadhaar Verified</span>
                                <span className="px-2 py-0.5 bg-blue-100 text-blue-700 text-xs rounded-full">🔗 DigiLocker</span>
                            </div>
                        </div>
                        <div className="flex gap-3 text-center">
                            <div className="px-3 py-1 bg-navy-50 rounded-lg"><p className="text-lg font-bold text-navy">3</p><p className="text-[10px] text-text-secondary">{t('dashboard.stats.connections')}</p></div>
                            <div className="px-3 py-1 bg-orange-50 rounded-lg"><p className="text-lg font-bold text-saffron">2</p><p className="text-[10px] text-text-secondary">{t('dashboard.stats.bills')}</p></div>
                            <div className="px-3 py-1 bg-green-50 rounded-lg"><p className="text-lg font-bold text-success">0</p><p className="text-[10px] text-text-secondary">{t('dashboard.stats.complaints')}</p></div>
                        </div>
                    </div>
                </div>

                {/* Tabs */}
                <div className="flex gap-1 overflow-x-auto mb-4 sticky top-[88px] bg-surface z-10 py-2">
                    {tabs.map(tb => (
                        <button key={tb.id} onClick={() => setTab(tb.id)}
                            className={`flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-sm font-medium whitespace-nowrap transition-all ${tab === tb.id ? 'bg-navy text-white' : 'bg-white text-navy border border-gray-200'}`}>
                            {tb.icon} {t(`dashboard.tabs.${tb.key}`)}
                        </button>
                    ))}
                </div>

                {/* Tab Content */}
                {tab === 'overview' && (
                    <div className="space-y-4">
                        <div className="grid grid-cols-2 gap-3">
                            {bills.filter(b => b.status === 'pending').slice(0, 2).map(b => (
                                <div key={b.id} className={`kiosk-card bg-white p-4 border-l-4 ${b.dueDate < '2026-03-05' ? 'border-l-saffron' : 'border-l-blue-400'}`}>
                                    <p className="text-sm text-text-secondary">{b.icon} {b.provider}</p>
                                    <p className="text-xl font-bold text-navy mt-1">₹{b.total.toLocaleString()}</p>
                                    <p className="text-xs text-text-secondary">Due: {new Date(b.dueDate).toLocaleDateString('en-IN')}</p>
                                    <button onClick={() => { navigate('/payment'); }} className="mt-2 px-4 py-1.5 bg-saffron text-white rounded-lg text-sm font-medium">Pay Now</button>
                                </div>
                            ))}
                        </div>
                        <div className="grid grid-cols-2 gap-3">
                            <div className="kiosk-card bg-white p-4">
                                <h4 className="text-sm font-semibold text-navy mb-2">⚡ Electricity (kWh)</h4>
                                <ResponsiveContainer width="100%" height={100}>
                                    <LineChart data={elecData}><XAxis dataKey="m" tick={{ fontSize: 10 }} /><YAxis hide /><Tooltip /><Line type="monotone" dataKey="v" stroke="#1B3A6B" strokeWidth={2} dot={false} /></LineChart>
                                </ResponsiveContainer>
                            </div>
                            <div className="kiosk-card bg-white p-4">
                                <h4 className="text-sm font-semibold text-navy mb-2">💧 Water (KL)</h4>
                                <ResponsiveContainer width="100%" height={100}>
                                    <LineChart data={waterData}><XAxis dataKey="m" tick={{ fontSize: 10 }} /><YAxis hide /><Tooltip /><Line type="monotone" dataKey="v" stroke="#0891B2" strokeWidth={2} dot={false} /></LineChart>
                                </ResponsiveContainer>
                            </div>
                        </div>
                        <div className="kiosk-card bg-white p-4">
                            <h4 className="text-sm font-semibold text-navy mb-3">Recent Activity</h4>
                            {transactions.slice(0, 5).map(tx => (
                                <div key={tx.id} className="flex items-center justify-between py-2 border-b last:border-0">
                                    <span className="text-sm">{tx.service === 'electricity' ? '⚡' : tx.service === 'water' ? '💧' : '🔥'} {tx.provider} — ₹{tx.amount}</span>
                                    <span className="text-xs text-success">✓ {tx.method}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                )}

                {tab === 'bills' && (
                    <div className="kiosk-card bg-white overflow-hidden">
                        <div className="overflow-x-auto">
                            <table className="w-full text-sm">
                                <thead className="bg-navy-50"><tr>
                                    <th className="p-3 text-left">Service</th><th className="p-3 text-left">Period</th>
                                    <th className="p-3 text-right">Amount</th><th className="p-3 text-center">Due</th>
                                    <th className="p-3 text-center">Status</th><th className="p-3 text-center">Action</th>
                                </tr></thead>
                                <tbody>{bills.map(b => (
                                    <tr key={b.id} className="border-b">
                                        <td className="p-3">{b.icon} {b.provider}</td>
                                        <td className="p-3">{b.period}</td>
                                        <td className="p-3 text-right font-medium">₹{b.total.toLocaleString()}</td>
                                        <td className="p-3 text-center text-xs">{new Date(b.dueDate).toLocaleDateString('en-IN')}</td>
                                        <td className="p-3 text-center">
                                            <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${b.status === 'paid' ? 'bg-green-100 text-green-700' : b.status === 'overdue' ? 'bg-red-100 text-red-700 animate-pulse' : 'bg-yellow-100 text-yellow-700'}`}>
                                                {b.status.toUpperCase()}
                                            </span>
                                        </td>
                                        <td className="p-3 text-center">
                                            {b.status !== 'paid' ? <button onClick={() => navigate('/payment')} className="px-3 py-1 bg-saffron text-white rounded-lg text-xs font-medium">PAY</button>
                                                : <Download size={16} className="mx-auto text-navy cursor-pointer" />}
                                        </td>
                                    </tr>
                                ))}</tbody>
                            </table>
                        </div>
                    </div>
                )}

                {tab === 'connections' && (
                    <div className="space-y-3">
                        {citizen.connections?.map((c, i) => (
                            <div key={i} className="kiosk-card bg-white p-4">
                                <div className="flex items-center justify-between mb-2">
                                    <h4 className="font-bold text-navy">{c.icon} {c.provider}</h4>
                                    <span className="px-2 py-0.5 bg-green-100 text-green-700 text-xs rounded-full">Active ✓</span>
                                </div>
                                <div className="grid grid-cols-2 gap-2 text-sm text-text-secondary">
                                    <p>Consumer: #{c.consumerId}</p><p>Type: Residential</p>
                                    <p>Meter: MTR-{Math.random().toString().slice(2, 8)}</p><p>Load: 3kW</p>
                                </div>
                                <div className="flex gap-2 mt-3">
                                    <button className="text-xs px-3 py-1.5 border border-navy text-navy rounded-lg">Name Change</button>
                                    <button className="text-xs px-3 py-1.5 border border-gray-300 text-gray-600 rounded-lg">View Tariff</button>
                                </div>
                            </div>
                        ))}
                        <button onClick={() => navigate('/new-connection')} className="kiosk-btn kiosk-btn-outline w-full">➕ Apply New Connection</button>
                    </div>
                )}

                {tab === 'documents' && (
                    <div>
                        <div className="bg-blue-50 border border-blue-200 rounded-xl p-3 mb-4 text-sm text-blue-700">
                            🔗 DigiLocker Integration (Prototype Demonstration)
                        </div>
                        <div className="grid grid-cols-2 gap-3">
                            {docs.map((d, i) => (
                                <div key={i} className="kiosk-card bg-white p-4">
                                    <span className="text-3xl">{d.icon}</span>
                                    <h4 className="font-semibold text-navy mt-2">{d.name}</h4>
                                    <p className="text-xs text-text-secondary">{d.issuer}</p>
                                    <div className="flex gap-2 mt-3">
                                        <button className="text-xs px-3 py-1.5 bg-navy text-white rounded-lg flex items-center gap-1"><Eye size={12} /> View</button>
                                        <button className="text-xs px-3 py-1.5 border border-navy text-navy rounded-lg">Share</button>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                )}

                {tab === 'complaints' && (
                    <div className="space-y-3">
                        {complaints.map(c => (
                            <div key={c.id} className="kiosk-card bg-white p-4">
                                <div className="flex items-center justify-between mb-2">
                                    <span className="text-xs font-mono text-text-secondary">{c.id}</span>
                                    <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${c.priority === 'HIGH' ? 'bg-red-100 text-red-700' : 'bg-yellow-100 text-yellow-700'}`}>{c.priority}</span>
                                </div>
                                <h4 className="font-semibold text-navy text-sm mb-1">{c.subject}</h4>
                                <StatusTimeline steps={c.steps} />
                                <p className="text-xs text-text-secondary mt-2">👤 {c.officer} | Expected: {c.expectedResolution}</p>
                            </div>
                        ))}
                        <button onClick={() => navigate('/grievance')} className="kiosk-btn kiosk-btn-primary w-full">➕ File New Complaint</button>
                    </div>
                )}

                {tab === 'schemes' && (
                    <div className="grid grid-cols-2 gap-3">
                        {schemes.slice(0, 6).map(s => (
                            <div key={s.id} className={`kiosk-card bg-gradient-to-br ${s.gradient} text-white p-4`}>
                                <h4 className="font-bold">{s.nameHi}</h4>
                                <p className="text-sm opacity-90">{s.name}</p>
                                <p className="text-xs mt-2 opacity-80">{s.brief.slice(0, 60)}...</p>
                                <button onClick={() => navigate('/schemes')} className="mt-2 px-3 py-1 bg-white/20 rounded-lg text-xs font-medium">Check Eligibility →</button>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </motion.div>
    );
}
