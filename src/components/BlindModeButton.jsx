import React from 'react';
import useAccessibilityStore from '../store/useAccessibilityStore';
import { playSuccessSound } from '../utils/earcons';

/**
 * BlindModeButton — Large, high-contrast, tactile button
 * 110×110px, yellow/black, positioned top-left.
 * Works on /attract and /language pages.
 */
export default function BlindModeButton({ onActivate }) {
    const { isBlindMode, enableBlindMode } = useAccessibilityStore();

    const handleActivate = () => {
        if (isBlindMode) return;
        enableBlindMode();
        playSuccessSound();
        if (onActivate) onActivate();
    };

    if (isBlindMode) return null;

    return (
        <div className="absolute top-4 left-4 z-50 flex flex-col items-center gap-1">
            <button
                onClick={handleActivate}
                title="On real kiosk: Physical raised button with Braille label at left side of screen, height 900mm"
                aria-label="Activate Blind Mode / दृष्टिबाधित मोड"
                className="flex flex-col items-center justify-center bg-[#FFD700] text-black border-[3px] border-black rounded-2xl hover:brightness-110 active:scale-95 transition-transform shadow-lg"
                style={{ width: 110, height: 110 }}
            >
                <span className="text-[40px] leading-none" aria-hidden="true">👁️</span>
                <span className="text-xs font-extrabold mt-1 leading-tight">Blind Mode</span>
                <span className="text-[10px] font-bold leading-tight">दृष्टिबाधित</span>
            </button>
            {/* Decorative Braille dots pattern */}
            <div className="flex gap-[3px] opacity-40" aria-hidden="true">
                {[...Array(6)].map((_, i) => (
                    <div key={i} className="w-[5px] h-[5px] rounded-full bg-yellow-600" />
                ))}
            </div>
            <span className="text-[8px] text-white/40 text-center leading-tight max-w-[110px]">
                Physical Braille button on real kiosk
            </span>
        </div>
    );
}
