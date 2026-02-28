import { create } from 'zustand';

const useSessionStore = create((set, get) => ({
    language: 'hi',
    isAuthenticated: false,
    authMethod: null,
    citizenData: null,
    activeFlow: null,
    collectedData: {
        billNumber: '',
        serviceType: '',
        amount: 0,
        paymentMethod: '',
        lastField: '',
    },
    sessionId: `SV-${Date.now()}`,
    sessionStartTime: Date.now(),
    isVoiceMode: false,
    lastInteractionTime: Date.now(),
    currentBill: null,

    setLanguage: (lang) => set({ language: lang }),
    setAuthenticated: (auth, method, data) => set({
        isAuthenticated: auth,
        authMethod: method,
        citizenData: data,
    }),
    setActiveFlow: (flow) => set({ activeFlow: flow }),
    setCollectedData: (data) => set((state) => ({
        collectedData: { ...state.collectedData, ...data },
    })),
    setVoiceMode: (mode) => set({ isVoiceMode: mode }),
    updateInteraction: () => set({ lastInteractionTime: Date.now() }),
    setCurrentBill: (bill) => set({ currentBill: bill }),

    logout: () => set({
        isAuthenticated: false,
        authMethod: null,
        citizenData: null,
        activeFlow: null,
        collectedData: {
            billNumber: '',
            serviceType: '',
            amount: 0,
            paymentMethod: '',
            lastField: '',
        },
        currentBill: null,
        sessionId: `SV-${Date.now()}`,
        sessionStartTime: Date.now(),
    }),

    resetSession: () => set({
        isAuthenticated: false,
        authMethod: null,
        citizenData: null,
        activeFlow: null,
        collectedData: {
            billNumber: '',
            serviceType: '',
            amount: 0,
            paymentMethod: '',
            lastField: '',
        },
        currentBill: null,
        isVoiceMode: false,
        sessionId: `SV-${Date.now()}`,
        sessionStartTime: Date.now(),
        lastInteractionTime: Date.now(),
    }),
}));

export default useSessionStore;
