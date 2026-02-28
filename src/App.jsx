import React, { useEffect } from 'react';
import { BrowserRouter, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import { Toaster } from 'react-hot-toast';
import './i18n';

import KioskHeader from './components/KioskHeader';
import KioskFooter from './components/KioskFooter';
import AssistantFAB, { AssistantPanel } from './components/AssistantFAB';
import InactivityModal from './components/InactivityModal';
import BlindModeListeningBar from './components/BlindModeListeningBar';
import BlindBuddyPanel from './components/BlindBuddyPanel';
import useAccessibilityStore from './store/useAccessibilityStore';

import AttractScreen from './pages/AttractScreen';
import LanguageSelect from './pages/LanguageSelect';
import InteractionMode from './pages/InteractionMode';
import Home from './pages/Home';
import AuthSelect from './pages/AuthSelect';
import AadhaarAuth from './pages/AadhaarAuth';
import MobileAuth from './pages/MobileAuth';
import ConsumerAuth from './pages/ConsumerAuth';
import Dashboard from './pages/Dashboard';
import BillPayGuest from './pages/BillPayGuest';
import Payment from './pages/Payment';
import PaymentSuccess from './pages/PaymentSuccess';
import NewConnection from './pages/NewConnection';
import Grievance from './pages/Grievance';
import StatusTracker from './pages/StatusTracker';
import Schemes from './pages/Schemes';
import QueueToken from './pages/QueueToken';

import { useVoiceAssistant } from './hooks/useVoiceAssistant';
import { playNavigationSound } from './utils/earcons';

/* ─── Auto-narration wrapper for blind mode ─── */
function BlindModeNavigationHandler() {
    const location = useLocation();
    const { isBlindMode } = useAccessibilityStore();
    const { narratePageBlind, startListening } = useVoiceAssistant();

    useEffect(() => {
        if (isBlindMode) {
            playNavigationSound();
            // Narrate the new page after a short delay
            const timer = setTimeout(() => narratePageBlind(location.pathname), 500);
            return () => clearTimeout(timer);
        }
    }, [location.pathname, isBlindMode]);

    // Auto-start mic in blind mode
    useEffect(() => {
        if (isBlindMode) {
            const timer = setTimeout(() => startListening(), 1500);
            return () => clearTimeout(timer);
        }
    }, [isBlindMode]);

    return null;
}

function AppRoutes() {
    const location = useLocation();
    const isAttract = location.pathname === '/attract' || location.pathname === '/';
    const { isBlindMode } = useAccessibilityStore();

    return (
        <div className={`flex flex-col min-h-screen ${!isAttract ? 'kiosk-body' : ''} ${isBlindMode ? 'pr-[300px]' : ''}`}>
            {/* Blind mode navigation handler */}
            <BlindModeNavigationHandler />

            {/* Blind mode exit button at top */}
            {isBlindMode && !isAttract && (
                <div className="bg-red-800 text-white text-center py-1.5 text-sm font-bold z-50">
                    🔵 Blind Mode Active — Say "NORMAL MODE" to exit |
                    <button
                        onClick={() => useAccessibilityStore.getState().disableBlindMode()}
                        className="!bg-white !text-red-800 px-3 py-0.5 rounded ml-2 text-xs font-bold !border-none"
                    >
                        Exit Blind Mode ✕
                    </button>
                </div>
            )}

            {!isAttract && <KioskHeader />}
            <main className="flex-1">
                <AnimatePresence mode="wait">
                    <Routes location={location} key={location.pathname}>
                        <Route path="/" element={<Navigate to="/attract" replace />} />
                        <Route path="/attract" element={<AttractScreen />} />
                        <Route path="/language" element={<LanguageSelect />} />
                        <Route path="/interaction-mode" element={<InteractionMode />} />
                        <Route path="/home" element={<Home />} />
                        <Route path="/auth" element={<AuthSelect />} />
                        <Route path="/auth/aadhaar" element={<AadhaarAuth />} />
                        <Route path="/auth/mobile" element={<MobileAuth />} />
                        <Route path="/auth/consumer" element={<ConsumerAuth />} />
                        <Route path="/dashboard" element={<Dashboard />} />
                        <Route path="/bill-pay-guest" element={<BillPayGuest />} />
                        <Route path="/payment" element={<Payment />} />
                        <Route path="/payment/success" element={<PaymentSuccess />} />
                        <Route path="/new-connection" element={<NewConnection />} />
                        <Route path="/grievance" element={<Grievance />} />
                        <Route path="/status" element={<StatusTracker />} />
                        <Route path="/schemes" element={<Schemes />} />
                        <Route path="/queue" element={<QueueToken />} />
                        <Route path="*" element={<Navigate to="/attract" replace />} />
                    </Routes>
                </AnimatePresence>
            </main>
            {!isAttract && <KioskFooter />}

            {/* Voice assistant: FAB in normal mode, listening bar in blind mode */}
            {!isAttract && !isBlindMode && <AssistantFAB />}
            {!isAttract && !isBlindMode && <AssistantPanel />}
            {!isAttract && <InactivityModal />}

            {/* Blind mode overlays */}
            <BlindModeListeningBar />
            <BlindBuddyPanel />

            <Toaster position="top-center" toastOptions={{ style: { borderRadius: '12px', padding: '12px 16px', fontSize: '14px' } }} />
        </div>
    );
}

function AccessibilityWrapper({ children }) {
    const { highContrast, fontSize, reducedMotion, isBlindMode } = useAccessibilityStore();

    useEffect(() => {
        document.documentElement.classList.toggle('high-contrast', highContrast);
        document.documentElement.classList.toggle('reduce-motion', reducedMotion);
        document.body.classList.toggle('blind-mode', isBlindMode);
        document.documentElement.style.setProperty('--font-scale', fontSize === 'large' ? '1.15' : fontSize === 'xl' ? '1.3' : '1');
    }, [highContrast, fontSize, reducedMotion, isBlindMode]);

    return <>{children}</>;
}

export default function App() {
    return (
        <BrowserRouter>
            <AccessibilityWrapper>
                <AppRoutes />
            </AccessibilityWrapper>
        </BrowserRouter>
    );
}
