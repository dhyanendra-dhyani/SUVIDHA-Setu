import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { Globe, ChevronDown } from 'lucide-react';
import useSessionStore from '../store/useSessionStore';
import i18n from '../i18n';
import BlindModeButton from '../components/BlindModeButton';

const topLangs = [
    { code: 'en', name: 'English', native: 'English' },
    { code: 'hi', name: 'Hindi', native: 'हिन्दी' },
    { code: 'mr', name: 'Marathi', native: 'मराठी' },
    { code: 'ur', name: 'Urdu', native: 'اردو' },
    { code: 'ta', name: 'Tamil', native: 'தமிழ்' },
];
const moreLangs = [
    { code: 'bn', native: 'বাংলা', name: 'Bengali' }, { code: 'te', native: 'తెలుగు', name: 'Telugu' },
    { code: 'gu', native: 'ગુજરાતી', name: 'Gujarati' }, { code: 'kn', native: 'ಕನ್ನಡ', name: 'Kannada' },
    { code: 'ml', native: 'മലയാളം', name: 'Malayalam' }, { code: 'pa', native: 'ਪੰਜਾਬੀ', name: 'Punjabi' },
    { code: 'or', native: 'ଓଡ଼ିଆ', name: 'Odia' }, { code: 'as', native: 'অসমীয়া', name: 'Assamese' },
    { code: 'sa', native: 'संस्कृत', name: 'Sanskrit' }, { code: 'sd', native: 'سنڌي', name: 'Sindhi' },
    { code: 'kok', native: 'कोंकणी', name: 'Konkani' }, { code: 'mni', native: 'মণিপুরী', name: 'Manipuri' },
    { code: 'ne', native: 'नेपाली', name: 'Nepali' }, { code: 'doi', native: 'डोगरी', name: 'Dogri' },
    { code: 'brx', native: 'बोडो', name: 'Bodo' }, { code: 'sat', native: 'ᱥᱟᱱᱛᱟᱲᱤ', name: 'Santali' },
    { code: 'ks', native: 'कश्मीरी', name: 'Kashmiri' },
];

export default function LanguageSelect() {
    const navigate = useNavigate();
    const { t } = useTranslation();
    const setLanguage = useSessionStore(s => s.setLanguage);
    const [selected, setSelected] = useState(null);
    const [showMore, setShowMore] = useState(false);

    const pick = (lang) => {
        setSelected(lang.code);
        setLanguage(lang.code);
        i18n.changeLanguage(lang.code === 'hi' || lang.code === 'mr' || lang.code === 'en' ? lang.code : 'hi');
        if (window.speechSynthesis) {
            const u = new SpeechSynthesisUtterance(`${lang.native} selected. Aage badhein.`);
            u.lang = 'hi-IN';
            window.speechSynthesis.speak(u);
        }
        setTimeout(() => navigate('/interaction-mode'), 800);
    };

    return (
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="min-h-screen bg-surface relative">
            {/* Blind Mode activation button */}
            <BlindModeButton onActivate={() => navigate('/language')} />

            <div className="max-w-[1080px] mx-auto px-4 py-8">
                <div className="text-center mb-8">
                    <Globe size={48} className="mx-auto text-navy mb-4" />
                    <h1 className="text-kiosk-2xl font-bold text-navy">{t('language.title')}</h1>
                    <p className="text-kiosk-lg text-text-secondary">{t('language.subtitle')}</p>
                </div>
                <div className="bg-blue-50 rounded-xl p-3 mb-6 text-center text-sm text-navy">📍 {t('language.detected')}</div>
                <div className="grid grid-cols-2 gap-4 mb-4">
                    {topLangs.slice(0, 2).map(l => (
                        <motion.button key={l.code} whileTap={{ scale: 0.97 }} onClick={() => pick(l)}
                            data-blind-option={topLangs.indexOf(l) + 1}
                            aria-label={`${l.name} - ${l.native}`}
                            className={`p-6 rounded-2xl border-2 text-center transition-all min-h-[120px] ${selected === l.code ? 'border-saffron bg-saffron/10' : 'border-navy/20 bg-white hover:border-saffron'}`}>
                            <p className="text-2xl font-bold text-navy">{l.native}</p>
                            <p className="text-sm text-text-secondary mt-1">{l.name}</p>
                            {selected === l.code && <span className="text-success text-xl mt-2 block">✓</span>}
                        </motion.button>
                    ))}
                </div>
                <div className="grid grid-cols-3 gap-3 mb-6">
                    {topLangs.slice(2).map(l => (
                        <motion.button key={l.code} whileTap={{ scale: 0.97 }} onClick={() => pick(l)}
                            className={`p-4 rounded-2xl border-2 text-center transition-all min-h-[100px] ${selected === l.code ? 'border-saffron bg-saffron/10' : 'border-navy/20 bg-white hover:border-saffron'}`}>
                            <p className="text-xl font-bold text-navy">{l.native}</p>
                            <p className="text-xs text-text-secondary mt-1">{l.name}</p>
                            {selected === l.code && <span className="text-success">✓</span>}
                        </motion.button>
                    ))}
                </div>
                <button onClick={() => setShowMore(!showMore)} className="w-full py-3 text-center text-navy font-semibold flex items-center justify-center gap-2 hover:bg-navy-50 rounded-xl transition-colors">
                    🌍 {t('language.more')} <ChevronDown size={20} className={`transition-transform ${showMore ? 'rotate-180' : ''}`} />
                </button>
                {showMore && (
                    <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} className="grid grid-cols-4 gap-2 mt-4">
                        {moreLangs.map(l => (
                            <button key={l.code} onClick={() => pick(l)}
                                className={`p-3 rounded-xl border text-center transition-all ${selected === l.code ? 'border-saffron bg-saffron/10' : 'border-gray-200 bg-white hover:border-saffron'}`}>
                                <p className="text-sm font-bold text-navy">{l.native}</p>
                                <p className="text-[10px] text-text-secondary">{l.name}</p>
                            </button>
                        ))}
                    </motion.div>
                )}
            </div>
        </motion.div>
    );
}
