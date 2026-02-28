import { useCallback, useRef, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import useSessionStore from '../store/useSessionStore';
import useAssistantStore from '../store/useAssistantStore';
import useAccessibilityStore from '../store/useAccessibilityStore';
import { searchKnowledgeBase } from '../utils/kbSearch';
import { getNarration } from '../utils/pageNarrations';
import {
    playChime,
    playNavigationSound,
    playListeningSound,
    playSuccessSound,
    playErrorSound,
    playProcessingSound,
} from '../utils/earcons';

const INTENT_PATTERNS = {
    CORRECTION: ['nahi', 'no wait', 'ruko', 'nahi nahi', 'galat', 'wrong', 'arrey', 'actually', 'sahi nahi'],
    CONFIRMATION: ['haan', 'yes', 'theek hai', 'correct', 'sahi', 'ok', 'bilkul', 'proceed'],
    NAVIGATION_BILL: ['bill', 'bijli', 'paani', 'gas', 'payment', 'pay', 'bharo', 'bhugtan'],
    NAVIGATION_COMPLAINT: ['shikayat', 'complaint', 'problem', 'issue', 'kharaab', 'naraj'],
    NAVIGATION_LOGIN: ['login', 'account', 'aadhaar', 'mera', 'history', 'purana'],
    NAVIGATION_HOME: ['home', 'wapis', 'back', 'shuru', 'menu'],
    CANCEL: ['band karo', 'cancel', 'stop', 'exit', 'chodo', 'nahi chahiye'],
    /* ── Blind mode specials ── */
    BLIND_HELP: ['help', 'madad', 'kya hai', 'samajh nahi'],
    BLIND_BACK: ['wapis', 'back', 'peeche', 'pichla'],
    BLIND_NORMAL_MODE: ['normal mode', 'sadharan mode', 'blind band', 'normal'],
};

function classifyIntent(text) {
    const lower = text.toLowerCase().trim();
    // Number detection for blind mode (1-9)
    const numMatch = lower.match(/^(\d)$/);
    if (numMatch) return { type: 'NUMBER_SELECT', number: parseInt(numMatch[1]), confidence: 0.95 };

    for (const [type, patterns] of Object.entries(INTENT_PATTERNS)) {
        if (patterns.some(p => lower.includes(p))) return { type, confidence: 0.8 };
    }
    return { type: 'UNKNOWN', confidence: 0 };
}

export function useVoiceAssistant() {
    const navigate = useNavigate();
    const location = useLocation();
    const recognitionRef = useRef(null);
    const failCountRef = useRef(0);
    const { language, collectedData, setCollectedData } = useSessionStore();
    const { setListening, setSpeaking, setAssistantState, setLiveTranscript, addMessage } = useAssistantStore();
    const { isBlindMode, disableBlindMode, addBlindBuddyLog, setCurrentPageNarration } = useAccessibilityStore();

    const langCodes = { hi: 'hi-IN', en: 'en-IN', mr: 'mr-IN', ta: 'ta-IN', te: 'te-IN', bn: 'bn-IN', gu: 'gu-IN', kn: 'kn-IN', ml: 'ml-IN', pa: 'pa-IN', ur: 'ur-IN' };

    /* ─── Speak with blind buddy logging ─── */
    const speak = useCallback((text) => {
        if (!window.speechSynthesis) return;
        window.speechSynthesis.cancel();
        const utt = new SpeechSynthesisUtterance(text);
        utt.lang = langCodes[language] || 'hi-IN';
        utt.rate = 0.9;
        utt.onstart = () => setSpeaking(true);
        utt.onend = () => { setSpeaking(false); setAssistantState('idle'); };
        window.speechSynthesis.speak(utt);
        setAssistantState('speaking');
        addMessage('assistant', text);
        // Log to Blind Buddy panel
        if (isBlindMode) addBlindBuddyLog(text);
    }, [language, isBlindMode]);

    /* ─── Narrate a page (blind mode) ─── */
    const narratePageBlind = useCallback((path) => {
        const narration = getNarration(path, language || 'hi');
        if (!narration) return;
        setCurrentPageNarration(narration);
        playChime();
        setTimeout(() => speak(narration), 300);
    }, [language, speak]);

    /* ─── Handle number selection (blind mode) ─── */
    const handleNumberSelect = useCallback((num) => {
        const options = document.querySelectorAll('[data-blind-option]');
        const sorted = Array.from(options).sort((a, b) => {
            const aNum = parseInt(a.getAttribute('data-blind-option'));
            const bNum = parseInt(b.getAttribute('data-blind-option'));
            return aNum - bNum;
        });
        const target = sorted.find(el => parseInt(el.getAttribute('data-blind-option')) === num);
        if (target) {
            const label = target.getAttribute('aria-label') || target.textContent?.trim() || `Option ${num}`;
            playProcessingSound();
            speak(`आपने ${label} चुना। पुष्टि के लिए हां बोलें।`);
            // Store pending action
            window.__blindPendingAction = { element: target, label };
        } else {
            playErrorSound();
            speak(`विकल्प ${num} उपलब्ध नहीं है। कृपया सही नंबर बोलें।`);
        }
    }, [speak]);

    /* ─── Process user input ─── */
    const processUserInput = useCallback(async (text) => {
        addMessage('user', text);
        setAssistantState('thinking');

        const intent = classifyIntent(text);

        /* ── Blind mode: confirmation for pending action ── */
        if (isBlindMode && window.__blindPendingAction) {
            const pending = window.__blindPendingAction;
            if (intent.type === 'CONFIRMATION') {
                playSuccessSound();
                speak(`${pending.label} चुना गया।`);
                window.__blindPendingAction = null;
                pending.element.click();
                return;
            } else {
                window.__blindPendingAction = null;
                speak('रद्द किया गया। कृपया दोबारा नंबर बोलें।');
                return;
            }
        }

        /* ── Blind mode: number selection ── */
        if (isBlindMode && intent.type === 'NUMBER_SELECT') {
            failCountRef.current = 0;
            handleNumberSelect(intent.number);
            return;
        }

        /* ── Blind mode: help ── */
        if (isBlindMode && intent.type === 'BLIND_HELP') {
            failCountRef.current = 0;
            narratePageBlind(location.pathname);
            return;
        }

        /* ── Blind mode: back ── */
        if (isBlindMode && intent.type === 'BLIND_BACK') {
            failCountRef.current = 0;
            playNavigationSound();
            navigate(-1);
            return;
        }

        /* ── Blind mode: exit to normal ── */
        if (intent.type === 'BLIND_NORMAL_MODE') {
            playSuccessSound();
            speak('सामान्य मोड पर वापस आ रहे हैं।');
            disableBlindMode();
            return;
        }

        /* ── CORRECTION detection ── */
        if (intent.type === 'CORRECTION') {
            const lower = text.toLowerCase();
            // Extract all numbers from the transcript
            const numbers = text.match(/\d+/g);

            if (numbers && numbers.length > 0) {
                // Take the LAST number (user corrects "nahi 500 nahi 5000" → use 5000)
                const correctedValue = numbers[numbers.length - 1];

                // Infer which field is being corrected from context keywords
                let fieldName = collectedData.lastField || 'amount';
                if (lower.includes('bill') || lower.includes('consumer') || lower.includes('number'))
                    fieldName = 'billNumber';
                else if (lower.includes('rupee') || lower.includes('rupay') || lower.includes('paisa') || lower.includes('amount') || lower.includes('rashi'))
                    fieldName = 'amount';
                else if (lower.includes('otp') || lower.includes('code'))
                    fieldName = 'otp';
                else if (lower.includes('aadhaar') || lower.includes('aadhar'))
                    fieldName = 'aadhaarNumber';
                else if (lower.includes('mobile') || lower.includes('phone'))
                    fieldName = 'mobileNumber';

                // Update the store
                const updatePayload = { [fieldName]: fieldName === 'amount' ? parseInt(correctedValue) : correctedValue, lastField: fieldName };
                setCollectedData(updatePayload);

                // Speak digit-by-digit for numbers
                const digits = correctedValue.split('').join('... ');
                const fieldLabels = {
                    billNumber: 'बिल नंबर',
                    amount: 'राशि',
                    otp: 'OTP',
                    aadhaarNumber: 'आधार नंबर',
                    mobileNumber: 'मोबाइल नंबर',
                    serviceType: 'सेवा प्रकार',
                    paymentMethod: 'भुगतान विधि',
                };
                const label = fieldLabels[fieldName] || fieldName;

                playProcessingSound();
                if (fieldName === 'amount') {
                    speak(`ठीक है, ${label} सुधार किया गया। नई राशि: ${correctedValue} रुपये। क्या यह सही है?`);
                } else {
                    speak(`ठीक है, ${label} सुधार किया गया: ${digits}। क्या यह सही है?`);
                }
                addMessage('assistant', `[Correction] ${fieldName} → ${correctedValue}`);
                return;
            } else {
                // No number found in correction — ask what to correct
                speak('क्या सुधारना है? कृपया सही संख्या बोलें।');
                return;
            }
        }

        /* ── Standard intents ── */
        if (intent.type === 'CANCEL') { speak('ठीक है, बंद कर रहा हूं।'); return; }
        if (intent.type === 'NAVIGATION_HOME') { navigate('/home'); speak('होम पेज पर वापस आ गए।'); return; }
        if (intent.type === 'NAVIGATION_BILL') { navigate('/bill-pay-guest'); speak('बिल भुगतान पेज खोल रहा हूं।'); return; }
        if (intent.type === 'NAVIGATION_COMPLAINT') { navigate('/grievance'); speak('शिकायत पेज खोल रहा हूं।'); return; }
        if (intent.type === 'NAVIGATION_LOGIN') { navigate('/auth'); speak('लॉगिन पेज खोल रहा हूं।'); return; }

        const kbResult = searchKnowledgeBase(text);
        if (kbResult && kbResult.score > 0.6) {
            const answer = kbResult.answer[language] || kbResult.answer.hi || kbResult.answer.en;
            speak(answer);
            if (kbResult.navigateTo) setTimeout(() => navigate(kbResult.navigateTo), 1500);
            return;
        }

        /* ── Failed recognition ── */
        failCountRef.current += 1;
        if (isBlindMode && failCountRef.current >= 3) {
            playErrorSound();
            speak('माफ़ करें, समझ नहीं पाया। आपको सहायता से जोड़ रहा हूं। कृपया प्रतीक्षा करें।');
            failCountRef.current = 0;
            return;
        }
        if (isBlindMode && failCountRef.current >= 2) {
            playErrorSound();
            speak('माफ़ करें, समझ नहीं आया। विकल्प दोबारा सुनें।');
            setTimeout(() => narratePageBlind(location.pathname), 1500);
            return;
        }

        playErrorSound();
        speak('क्षमा करें, मुझे यह समझ नहीं आया। कृपया दोबारा बोलें या टचस्क्रीन का उपयोग करें।');
    }, [language, navigate, speak, isBlindMode, handleNumberSelect, narratePageBlind, location.pathname]);

    /* ─── Start listening ─── */
    const startListening = useCallback(() => {
        const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
        if (!SpeechRecognition) return;

        if (recognitionRef.current) recognitionRef.current.abort();

        const recognition = new SpeechRecognition();
        recognition.continuous = true;
        recognition.interimResults = true;
        recognition.lang = langCodes[language] || 'hi-IN';

        recognition.onresult = (event) => {
            const transcript = Array.from(event.results).map(r => r[0].transcript).join('');
            setLiveTranscript(transcript);

            if (event.results[event.results.length - 1].isFinal) {
                const finalText = event.results[event.results.length - 1][0].transcript;
                setLiveTranscript('');
                processUserInput(finalText);
            }
        };

        recognition.onstart = () => {
            setListening(true);
            if (isBlindMode) playListeningSound();
        };
        recognition.onend = () => {
            setListening(false);
            setAssistantState('idle');
            // Auto-restart in blind mode (always-on mic)
            if (isBlindMode) {
                setTimeout(() => {
                    try { recognition.start(); } catch (e) { }
                }, 300);
            }
        };
        recognition.onerror = (e) => {
            if (e.error === 'no-speech' && isBlindMode) {
                // Silently restart in blind mode
                setTimeout(() => {
                    try { recognition.start(); } catch (e) { }
                }, 500);
                return;
            }
            setListening(false);
            setAssistantState('idle');
        };

        recognitionRef.current = recognition;
        recognition.start();
    }, [language, isBlindMode, processUserInput]);

    /* ─── Stop listening ─── */
    const stopListening = useCallback(() => {
        recognitionRef.current?.abort();
        setListening(false);
        setAssistantState('idle');
    }, []);

    /* ─── Narrate page (legacy, non-blind) ─── */
    const narratePage = useCallback((pageName) => {
        const narrations = {
            '/home': language === 'hi' ? 'सुविधा में आपका स्वागत है। आप बिल भुगतान, नया कनेक्शन, शिकायत दर्ज, या सरकारी योजनाएं देख सकते हैं।' : 'Welcome to SUVIDHA. You can pay bills, apply for connections, file complaints, or browse government schemes.',
            '/auth': language === 'hi' ? 'लॉगिन करने का तरीका चुनें। आधार सबसे सुरक्षित है।' : 'Choose how to log in. Aadhaar is most secure.',
            '/bill-pay-guest': language === 'hi' ? 'बिल नंबर डालकर बिल भरें। लॉगिन ज़रूरी नहीं।' : 'Enter your bill number to pay. No login required.',
            '/payment': language === 'hi' ? 'भुगतान का तरीका चुनें। UPI सबसे तेज़ है।' : 'Choose payment method. UPI is fastest.',
            '/dashboard': language === 'hi' ? 'यहां आपके सभी बिल, कनेक्शन और दस्तावेज़ हैं।' : 'Here are all your bills, connections and documents.',
            '/grievance': language === 'hi' ? 'शिकायत दर्ज करें। श्रेणी चुनें और विवरण दें।' : 'File a complaint. Select category and provide details.',
            '/schemes': language === 'hi' ? 'सरकारी योजनाएं देखें और पात्रता जांचें।' : 'Browse government schemes and check eligibility.',
            '/queue': language === 'hi' ? 'काउंटर सेवा के लिए टोकन लें।' : 'Take a token for counter service.',
        };
        const narration = narrations[pageName];
        if (narration) speak(narration);
    }, [language, speak]);

    return { speak, startListening, stopListening, processUserInput, narratePage, narratePageBlind };
}
