import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import toast from 'react-hot-toast';

const slides = [
    { title: 'PM-KISAN', titleHi: 'पीएम-किसान', desc: '₹6000/year for farmers', gradient: 'from-green-700 to-green-500', icon: '🌾', ministry: 'Ministry of Agriculture' },
    { title: 'Ayushman Bharat', titleHi: 'आयुष्मान भारत', desc: '₹5 Lakh health coverage free', gradient: 'from-blue-700 to-blue-500', icon: '🏥', ministry: 'Ministry of Health' },
    { title: 'Digital India', titleHi: 'डिजिटल इंडिया', desc: '1 billion+ digital transactions daily', gradient: 'from-[#1B3A6B] to-blue-600', icon: '💻', ministry: 'MeitY' },
    { title: 'Jal Jeevan Mission', titleHi: 'जल जीवन मिशन', desc: 'Clean water for every home', gradient: 'from-cyan-700 to-cyan-500', icon: '💧', ministry: 'Ministry of Jal Shakti' },
    { title: 'PM Ujjwala Yojana', titleHi: 'पीएम उज्ज्वला योजना', desc: 'Free LPG connection for BPL', gradient: 'from-orange-600 to-saffron', icon: '🔥', ministry: 'Ministry of Petroleum' },
];

export default function AttractScreen() {
    const navigate = useNavigate();
    const [current, setCurrent] = useState(0);
    const [now, setNow] = useState(new Date());

    useEffect(() => {
        const timer = setInterval(() => setCurrent(c => (c + 1) % slides.length), 6000);
        const clock = setInterval(() => setNow(new Date()), 1000);
        return () => { clearInterval(timer); clearInterval(clock); };
    }, []);

    const handleInteraction = () => {
        toast('👋 Namaskar! Welcome to SUVIDHA', { icon: '🙏', style: { background: '#1B3A6B', color: '#fff' } });
        setTimeout(() => navigate('/language'), 1500);
    };

    const s = slides[current];
    return (
        <div className="h-screen w-full relative overflow-hidden cursor-pointer select-none" onMouseEnter={handleInteraction} onTouchStart={handleInteraction} onClick={handleInteraction}>
            <div className="tricolor-bar" />
            <motion.div key={current} initial={{ opacity: 0, scale: 1 }} animate={{ opacity: 1, scale: 1.05 }} exit={{ opacity: 0 }} transition={{ duration: 1 }}
                className={`absolute inset-0 bg-gradient-to-br ${s.gradient} flex flex-col items-center justify-center text-white`}>
                <div className="absolute top-4 left-0 right-0 flex items-center justify-between px-6">
                    <div className="flex items-center gap-3"><span className="text-2xl font-bold tracking-wider">SUVIDHA</span><span className="text-xs opacity-70">C-DAC | MeitY</span></div>
                    <div className="text-right"><p className="text-2xl font-mono font-bold">{now.toLocaleTimeString('en-IN')}</p><p className="text-xs opacity-80">{now.toLocaleDateString('en-IN', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })}</p></div>
                </div>
                <span className="text-8xl mb-6">{s.icon}</span>
                <h2 className="text-4xl font-bold mb-1">{s.titleHi}</h2>
                <h3 className="text-2xl font-semibold mb-2">{s.title}</h3>
                <p className="text-xl opacity-90 mb-2">{s.desc}</p>
                <p className="text-sm opacity-70">{s.ministry}</p>
                <button className="mt-6 px-8 py-3 bg-white/20 backdrop-blur rounded-xl text-lg font-semibold border border-white/30 hover:bg-white/30 transition-colors">
                    जानें और आवेदन करें / Learn & Apply
                </button>
            </motion.div>
            <div className="absolute bottom-20 left-0 right-0 flex justify-center gap-2 z-10">
                {slides.map((_, i) => (
                    <button key={i} onClick={(e) => { e.stopPropagation(); setCurrent(i); }}
                        className={`w-3 h-3 rounded-full transition-all ${i === current ? 'bg-white w-8' : 'bg-white/50'}`} />
                ))}
            </div>
            <div className="absolute bottom-6 left-0 right-0 text-center z-10">
                <p className="text-white text-xl font-semibold breathing-glow">TOUCH ANYWHERE TO START / शुरू करने के लिए छुएं</p>
            </div>
            <div className="absolute bottom-0 left-0 right-0 news-ticker z-10">
                <span className="news-ticker-text text-sm">📢 NOTICE: Office timings 9AM-5PM Mon-Sat | Helpline: 1912 (Electricity) | 1800-11-4477 (Water) | 1906 (Gas Emergency) | New: Apply for PM Awas Yojana online</span>
            </div>
        </div>
    );
}
