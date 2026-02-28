import { useCallback, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import useSessionStore from '../store/useSessionStore';
import useAssistantStore from '../store/useAssistantStore';
import { searchKnowledgeBase } from '../utils/kbSearch';

const INTENT_PATTERNS = {
    CORRECTION: ['nahi', 'no wait', 'ruko', 'nahi nahi', 'galat', 'wrong', 'arrey', 'actually', 'sahi nahi'],
    CONFIRMATION: ['haan', 'yes', 'theek hai', 'correct', 'sahi', 'ok', 'bilkul', 'proceed'],
    NAVIGATION_BILL: ['bill', 'bijli', 'paani', 'gas', 'payment', 'pay', 'bharo', 'bhugtan'],
    NAVIGATION_COMPLAINT: ['shikayat', 'complaint', 'problem', 'issue', 'kharaab', 'naraj'],
    NAVIGATION_LOGIN: ['login', 'account', 'aadhaar', 'mera', 'history', 'purana'],
    NAVIGATION_HOME: ['home', 'wapis', 'back', 'shuru', 'menu'],
    CANCEL: ['band karo', 'cancel', 'stop', 'exit', 'chodo', 'nahi chahiye'],
};

function classifyIntent(text) {
    const lower = text.toLowerCase();
    for (const [type, patterns] of Object.entries(INTENT_PATTERNS)) {
        if (patterns.some(p => lower.includes(p))) return { type, confidence: 0.8 };
    }
    return { type: 'UNKNOWN', confidence: 0 };
}

export function useVoiceAssistant() {
    const navigate = useNavigate();
    const recognitionRef = useRef(null);
    const { language } = useSessionStore();
    const { setListening, setSpeaking, setAssistantState, setLiveTranscript, addMessage } = useAssistantStore();

    const langCodes = { hi: 'hi-IN', en: 'en-IN', mr: 'mr-IN', ta: 'ta-IN', te: 'te-IN', bn: 'bn-IN', gu: 'gu-IN', kn: 'kn-IN', ml: 'ml-IN', pa: 'pa-IN', ur: 'ur-IN' };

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
    }, [language]);

    const processUserInput = useCallback(async (text) => {
        addMessage('user', text);
        setAssistantState('thinking');

        const intent = classifyIntent(text);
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

        speak('क्षमा करें, मुझे यह समझ नहीं आया। कृपया दोबारा बोलें या टचस्क्रीन का उपयोग करें।');
    }, [language, navigate, speak]);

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

        recognition.onstart = () => setListening(true);
        recognition.onend = () => { setListening(false); setAssistantState('idle'); };
        recognition.onerror = () => { setListening(false); setAssistantState('idle'); };

        recognitionRef.current = recognition;
        recognition.start();
    }, [language]);

    const stopListening = useCallback(() => {
        recognitionRef.current?.abort();
        setListening(false);
        setAssistantState('idle');
    }, []);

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

    return { speak, startListening, stopListening, processUserInput, narratePage };
}
