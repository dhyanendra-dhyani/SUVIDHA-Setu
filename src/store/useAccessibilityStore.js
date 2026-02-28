import { create } from 'zustand';

const useAccessibilityStore = create((set) => ({
    highContrast: false,
    fontSize: 'normal',
    screenReaderMode: false,
    reducedMotion: false,

    /* ─── Blind Mode ─── */
    isBlindMode: false,
    headphoneMode: false,
    currentPageNarration: '',
    blindBuddyLog: [],   // live log of spoken text for demo panel

    toggleHighContrast: () => set((s) => {
        const next = !s.highContrast;
        if (next) document.body.classList.add('high-contrast');
        else document.body.classList.remove('high-contrast');
        return { highContrast: next };
    }),

    cycleFontSize: () => set((s) => {
        document.body.classList.remove('font-large', 'font-xl');
        let next;
        if (s.fontSize === 'normal') { next = 'large'; document.body.classList.add('font-large'); }
        else if (s.fontSize === 'large') { next = 'xl'; document.body.classList.add('font-xl'); }
        else { next = 'normal'; }
        return { fontSize: next };
    }),

    toggleScreenReader: () => set((s) => ({ screenReaderMode: !s.screenReaderMode })),
    toggleReducedMotion: () => set((s) => ({ reducedMotion: !s.reducedMotion })),

    /* ─── Blind mode setters ─── */
    enableBlindMode: () => set(() => {
        document.body.classList.add('blind-mode');
        return { isBlindMode: true };
    }),
    disableBlindMode: () => set(() => {
        document.body.classList.remove('blind-mode');
        return { isBlindMode: false, blindBuddyLog: [] };
    }),
    toggleHeadphoneMode: () => set((s) => ({ headphoneMode: !s.headphoneMode })),
    setCurrentPageNarration: (n) => set({ currentPageNarration: n }),
    addBlindBuddyLog: (text) => set((s) => ({
        blindBuddyLog: [{ time: new Date().toLocaleTimeString(), text }, ...s.blindBuddyLog].slice(0, 50),
    })),
}));

export default useAccessibilityStore;
