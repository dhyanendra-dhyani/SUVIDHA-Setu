import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import useAssistantStore from '../store/useAssistantStore';
import { Mic, MicOff, X, Keyboard, Square } from 'lucide-react';

export default function AssistantFAB() {
    const { assistantState, isPanelOpen, togglePanel, liveTranscript } = useAssistantStore();

    const stateColors = {
        idle: 'from-saffron to-orange-600',
        listening: 'from-blue-500 to-cyan-500',
        thinking: 'from-purple-500 to-indigo-500',
        speaking: 'from-green-500 to-emerald-500',
    };

    return (
        <>
            {liveTranscript && !isPanelOpen && (
                <div className="fixed bottom-24 right-4 z-50 max-w-[250px] bg-white rounded-xl shadow-lg p-3 text-sm text-navy border border-gray-100">
                    <p className="truncate italic text-text-secondary">{liveTranscript.slice(-60)}</p>
                </div>
            )}
            <motion.button
                onClick={togglePanel}
                className={`fixed bottom-6 right-6 z-50 w-[76px] h-[76px] rounded-full bg-gradient-to-br ${stateColors[assistantState]} text-white shadow-xl flex items-center justify-center`}
                animate={assistantState === 'idle' ? { scale: [1, 1.05, 1] } : {}}
                transition={assistantState === 'idle' ? { repeat: Infinity, duration: 3 } : {}}
            >
                {assistantState === 'listening' && (
                    <>
                        <span className="absolute inset-0 rounded-full bg-blue-400 animate-ping opacity-30" />
                        <span className="absolute inset-[-8px] rounded-full border-2 border-blue-300 animate-ripple" />
                    </>
                )}
                {assistantState === 'speaking' && (
                    <div className="flex items-end gap-0.5 h-6">
                        {[1, 2, 3, 4, 5].map(i => (
                            <motion.div key={i} className="w-1 bg-white rounded-full" animate={{ height: [8, 20, 8] }} transition={{ repeat: Infinity, duration: 0.8, delay: i * 0.1 }} />
                        ))}
                    </div>
                )}
                {assistantState === 'thinking' && (
                    <div className="flex gap-1">
                        {[0, 1, 2].map(i => (
                            <motion.div key={i} className="w-2 h-2 bg-white rounded-full" animate={{ y: [0, -6, 0] }} transition={{ repeat: Infinity, duration: 0.6, delay: i * 0.15 }} />
                        ))}
                    </div>
                )}
                {assistantState === 'idle' && (
                    <div className="text-2xl">🤖</div>
                )}
            </motion.button>
        </>
    );
}

export function AssistantPanel() {
    const { isPanelOpen, closePanel, conversationHistory, assistantState, liveTranscript } = useAssistantStore();

    return (
        <AnimatePresence>
            {isPanelOpen && (
                <motion.div
                    initial={{ y: '100%' }}
                    animate={{ y: 0 }}
                    exit={{ y: '100%' }}
                    transition={{ type: 'spring', damping: 30, stiffness: 300 }}
                    className="fixed bottom-0 left-0 right-0 z-[60] bg-white rounded-t-3xl shadow-2xl"
                    style={{ height: '45vh' }}
                >
                    <div className="flex items-center justify-between px-4 py-3 border-b border-gray-100">
                        <div className="flex items-center gap-2">
                            <span className="text-xl">🤖</span>
                            <span className="font-bold text-navy">SUVIDHA AI</span>
                            <span className="px-2 py-0.5 bg-green-100 text-green-700 text-xs rounded-full font-medium">● LIVE</span>
                            <span className="px-2 py-0.5 bg-blue-50 text-blue-600 text-xs rounded-full">Gemini 2.0 Flash</span>
                        </div>
                        <button onClick={closePanel} className="p-2 hover:bg-gray-100 rounded-full"><X size={20} /></button>
                    </div>
                    <div className="flex-1 overflow-y-auto p-4 space-y-3" style={{ height: 'calc(45vh - 120px)' }}>
                        {conversationHistory.map((msg, i) => (
                            <div key={i} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                                <div className={`max-w-[80%] px-4 py-2 rounded-2xl text-sm ${msg.role === 'user' ? 'bg-navy text-white' : 'bg-gray-100 text-gray-800'}`}>
                                    <p>{msg.text}</p>
                                    <p className={`text-[10px] mt-1 ${msg.role === 'user' ? 'text-blue-200' : 'text-gray-400'}`}>{msg.time}</p>
                                </div>
                            </div>
                        ))}
                        {assistantState === 'listening' && <p className="text-sm text-blue-500 italic animate-pulse">SUVIDHA is listening...</p>}
                        {assistantState === 'thinking' && <p className="text-sm text-purple-500 italic animate-pulse">SUVIDHA is thinking...</p>}
                        {assistantState === 'speaking' && <p className="text-sm text-green-500 italic animate-pulse">SUVIDHA is speaking...</p>}
                        {liveTranscript && <p className="text-sm text-gray-400 italic">{liveTranscript}</p>}
                    </div>
                    <div className="flex items-center gap-2 px-4 py-2 border-t border-gray-100">
                        <button className="kiosk-btn kiosk-btn-primary flex-1 text-sm h-10"><Mic size={16} /> Tap to Speak</button>
                        <button className="p-2 border rounded-lg hover:bg-gray-50"><Square size={16} /></button>
                        <button className="p-2 border rounded-lg hover:bg-gray-50"><Keyboard size={16} /></button>
                    </div>
                </motion.div>
            )}
        </AnimatePresence>
    );
}
