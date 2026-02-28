import React from 'react';
import useAccessibilityStore from '../store/useAccessibilityStore';

/**
 * BlindBuddyPanel — Demo-only panel showing live log of all speech output.
 * Appears on the right side (300px) when blind mode is active.
 * For judges/evaluators — labeled as "DEMO VIEW ONLY".
 */
export default function BlindBuddyPanel() {
    const { isBlindMode, blindBuddyLog } = useAccessibilityStore();

    if (!isBlindMode) return null;

    return (
        <div className="fixed top-0 right-0 bottom-16 w-[300px] z-[998] bg-black/80 border-l-2 border-yellow-500/30 flex flex-col overflow-hidden">
            {/* Header */}
            <div className="p-3 border-b border-yellow-500/20">
                <p className="text-yellow-400 text-xs font-bold flex items-center gap-1.5">
                    🎧 What blind user hears:
                </p>
                <p className="text-[10px] text-red-400 font-bold mt-1 uppercase tracking-wider">
                    ⚠ Demo View Only — Not visible to actual blind user
                </p>
            </div>

            {/* Log entries */}
            <div className="flex-1 overflow-y-auto p-3 space-y-2">
                {blindBuddyLog.length === 0 && (
                    <p className="text-gray-500 text-xs italic">
                        Waiting for speech output...
                    </p>
                )}
                {blindBuddyLog.map((entry, i) => (
                    <div key={i} className="text-xs">
                        <span className="text-yellow-500/60 font-mono text-[10px]">
                            {entry.time}
                        </span>
                        <p className="text-gray-300 italic leading-snug mt-0.5">
                            "{entry.text}"
                        </p>
                    </div>
                ))}
            </div>

            {/* Footer info */}
            <div className="p-2 border-t border-yellow-500/20 text-[9px] text-gray-500 text-center">
                Live TTS output log • For evaluation purposes only
            </div>
        </div>
    );
}
