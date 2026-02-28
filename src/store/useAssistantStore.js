import { create } from 'zustand';

const useAssistantStore = create((set) => ({
    isListening: false,
    isSpeaking: false,
    isPanelOpen: false,
    assistantState: 'idle',
    liveTranscript: '',
    conversationHistory: [],
    lastIntent: null,
    currentKeyIndex: 0,

    setListening: (val) => set({ isListening: val, assistantState: val ? 'listening' : 'idle' }),
    setSpeaking: (val) => set({ isSpeaking: val, assistantState: val ? 'speaking' : 'idle' }),
    setAssistantState: (state) => set({ assistantState: state }),
    setLiveTranscript: (text) => set({ liveTranscript: text }),
    togglePanel: () => set((s) => ({ isPanelOpen: !s.isPanelOpen })),
    closePanel: () => set({ isPanelOpen: false }),
    openPanel: () => set({ isPanelOpen: true }),

    addMessage: (role, text) => set((state) => {
        const history = [...state.conversationHistory, { role, text, time: new Date().toLocaleTimeString() }];
        if (history.length > 8) history.shift();
        return { conversationHistory: history };
    }),

    setLastIntent: (intent) => set({ lastIntent: intent }),
    rotateKey: () => set((s) => ({ currentKeyIndex: (s.currentKeyIndex + 1) % 4 })),

    reset: () => set({
        isListening: false,
        isSpeaking: false,
        isPanelOpen: false,
        assistantState: 'idle',
        liveTranscript: '',
        conversationHistory: [],
        lastIntent: null,
    }),
}));

export default useAssistantStore;
