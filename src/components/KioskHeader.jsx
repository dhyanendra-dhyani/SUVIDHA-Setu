import React from 'react';
import { useTranslation } from 'react-i18next';
import { useNavigate, useLocation } from 'react-router-dom';
import { Sun, Type, Volume2, LogOut, Globe } from 'lucide-react';
import useSessionStore from '../store/useSessionStore';
import useAccessibilityStore from '../store/useAccessibilityStore';
import SessionTimer from './SessionTimer';

const NationalEmblem = () => (
    <svg viewBox="0 0 50 60" className="h-10 w-8" fill="#1B3A6B">
        <circle cx="25" cy="15" r="8" />
        <rect x="20" y="23" width="10" height="4" rx="1" />
        <rect x="18" y="27" width="14" height="3" rx="1" />
        <circle cx="25" cy="34" r="3" fill="none" stroke="#1B3A6B" strokeWidth="1.5" />
        <rect x="22" y="37" width="6" height="10" rx="1" />
        <rect x="16" y="47" width="18" height="3" rx="1" />
        <line x1="25" y1="31" x2="25" y2="28" stroke="#1B3A6B" strokeWidth="1" />
        <line x1="22" y1="34" x2="19" y2="34" stroke="#1B3A6B" strokeWidth="1" />
        <line x1="28" y1="34" x2="31" y2="34" stroke="#1B3A6B" strokeWidth="1" />
    </svg>
);

export default function KioskHeader() {
    const { t } = useTranslation();
    const navigate = useNavigate();
    const location = useLocation();
    const { language, isAuthenticated, citizenData, logout: doLogout } = useSessionStore();
    const { toggleHighContrast, cycleFontSize, fontSize } = useAccessibilityStore();

    const langMap = { en: 'English', hi: 'हिन्दी', mr: 'मराठी', ta: 'தமிழ்', te: 'తెలుగు', bn: 'বাংলা', gu: 'ગુજરાતી', kn: 'ಕನ್ನಡ', ml: 'മലയാളം', pa: 'ਪੰਜਾਬੀ', ur: 'اردو' };

    const handleLogout = () => {
        doLogout();
        navigate('/attract');
    };

    if (location.pathname === '/attract') return null;

    return (
        <header className="sticky top-0 z-50 bg-white shadow-sm">
            <div className="tricolor-bar" />
            <PrototypeBanner />
            <div className="flex items-center justify-between px-4 py-2 max-w-[1080px] mx-auto">
                <div className="flex items-center gap-3 cursor-pointer" onClick={() => navigate('/home')}>
                    <NationalEmblem />
                    <div>
                        <h1 className="text-xl font-bold text-navy tracking-wide">{t('app.title')}</h1>
                        <p className="text-xs text-text-secondary">{t('app.cdac')}</p>
                    </div>
                    {/* Consistent C-DAC + MeitY badges */}
                    <div className="hidden sm:flex items-center gap-2 ml-3 pl-3 border-l border-gray-200">
                        <div className="w-7 h-7 bg-navy-50 rounded-md flex items-center justify-center text-[10px] font-extrabold text-navy border border-navy/10">C</div>
                        <span className="text-xs text-text-secondary font-medium">C-DAC</span>
                        <div className="w-px h-5 bg-gray-200 mx-1" />
                        <div className="w-7 h-7 bg-saffron-50 rounded-md flex items-center justify-center text-[10px] font-extrabold text-saffron border border-saffron/10">M</div>
                        <span className="text-xs text-text-secondary font-medium">MeitY</span>
                    </div>
                </div>
                <div className="flex items-center gap-2">
                    <button onClick={() => navigate('/language')} className="flex items-center gap-1 px-2 py-1 rounded-lg border border-gray-200 text-sm hover:bg-gray-50 transition-colors" title="Change Language">
                        <Globe size={16} />
                        <span className="text-xs font-medium">{langMap[language] || language}</span>
                    </button>
                    <button onClick={toggleHighContrast} className="p-2 rounded-lg border border-gray-200 hover:bg-gray-50 transition-colors" title="Toggle High Contrast">
                        <Sun size={18} />
                    </button>
                    <button onClick={cycleFontSize} className="p-2 rounded-lg border border-gray-200 hover:bg-gray-50 transition-colors" title={`Font: ${fontSize}`}>
                        <Type size={18} />
                    </button>
                    <SessionTimer />
                    {isAuthenticated && (
                        <button onClick={handleLogout} className="flex items-center gap-1 px-3 py-2 rounded-lg bg-red-50 text-red-600 text-sm font-medium hover:bg-red-100 transition-colors" title="Logout">
                            <LogOut size={16} />
                            <span className="hidden sm:inline">{t('dashboard.logout')}</span>
                        </button>
                    )}
                </div>
            </div>
        </header>
    );
}

function PrototypeBanner() {
    return (
        <div className="h-7 bg-[#FFF3CD] border-b border-[#FFC107] overflow-hidden flex items-center">
            <div className="marquee-container w-full">
                <span className="marquee-text text-[11px] text-[#856404] font-medium">
                    ⚠️ PROTOTYPE MODE — This is a working demonstration. All Aadhaar numbers, OTPs, bill numbers, and payment transactions are simulated mock data. You may enter any value. Real BBPS, DigiLocker, and UIDAI connections shown as prototype integrations only. | Developed for C-DAC SUVIDHA Hackathon 2026 ⚠️
                </span>
            </div>
        </div>
    );
}
