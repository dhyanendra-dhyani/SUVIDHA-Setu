import React from 'react';
import useAccessibilityStore from '../store/useAccessibilityStore';
import useAssistantStore from '../store/useAssistantStore';

/**
 * BlindModeListeningBar — full-width bottom bar when blind mode is active.
 * Shows "SUVIDHA is listening..." with animated pulse dot.
 * Also shows exit button and headphone toggle.
 */
export default function BlindModeListeningBar() {
    const { isBlindMode, disableBlindMode, headphoneMode, toggleHeadphoneMode } = useAccessibilityStore();
    const { isListening, liveTranscript } = useAssistantStore();

    if (!isBlindMode) return null;

    return (
        <div className="fixed bottom-0 left-0 right-0 z-[999] bg-[#FFD700] text-black border-t-4 border-black">
            {/* Main listening indicator */}
            <div className="flex items-center justify-between px-6 py-3">
                <div className="flex items-center gap-3">
                    <span className="text-3xl">🎙️</span>
                    <div>
                        <p className="text-lg font-extrabold">
                            {isListening ? 'SUVIDHA is listening...' : 'Processing...'}
                        </p>
                        <p className="text-sm font-bold opacity-80">
                            {isListening ? 'सुन रहा हूं...' : 'प्रसंस्करण...'}
                        </p>
                    </div>
                    {isListening && (
                        <div className="flex items-center gap-1 ml-3">
                            {[0, 1, 2].map((i) => (
                                <div
                                    key={i}
                                    className="w-3 h-3 rounded-full bg-red-600 blind-listening-pulse"
                                    style={{ animationDelay: `${i * 0.3}s` }}
                                />
                            ))}
                        </div>
                    )}
                </div>

                <div className="flex items-center gap-2">
                    {/* Headphone toggle */}
                    <button
                        onClick={toggleHeadphoneMode}
                        className="!bg-black !text-[#FFD700] px-3 py-1.5 rounded-lg text-sm font-bold !border-2 !border-[#FFD700]"
                    >
                        🎧 {headphoneMode ? 'Headphones ON' : 'Headphones'}
                    </button>

                    {/* Exit blind mode */}
                    <button
                        onClick={disableBlindMode}
                        className="!bg-red-700 !text-white px-3 py-1.5 rounded-lg text-sm font-bold !border-2 !border-white"
                    >
                        ✕ Exit Blind Mode
                    </button>
                </div>
            </div>

            {/* Live transcript */}
            {liveTranscript && (
                <div className="px-6 py-2 bg-black/10 text-sm font-medium">
                    🗣️ "{liveTranscript}"
                </div>
            )}

            {/* Headphone mode info */}
            {headphoneMode && (
                <div className="px-6 py-2 bg-black/10 text-xs">
                    🎧 <strong>Headphone mode active.</strong> On this prototype, audio plays through device speakers.
                    On the real SUVIDHA kiosk, audio would play privately through the 3.5mm headphone jack
                    on the left side at arm height (900mm). Your account details are kept private.
                </div>
            )}
        </div>
    );
}
