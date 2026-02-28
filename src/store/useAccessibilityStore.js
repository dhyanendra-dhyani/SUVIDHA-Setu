import { create } from 'zustand';

const useAccessibilityStore = create((set) => ({
    highContrast: false,
    fontSize: 'normal',
    screenReaderMode: false,
    reducedMotion: false,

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
}));

export default useAccessibilityStore;
