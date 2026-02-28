import React, { useRef, useEffect } from 'react';

export default function OTPInput({ length = 6, value = '', onChange, onComplete, error }) {
    const inputs = useRef([]);

    useEffect(() => {
        if (inputs.current[0]) inputs.current[0].focus();
    }, []);

    const handleChange = (index, e) => {
        const val = e.target.value.replace(/\D/g, '');
        if (!val) return;
        const newOtp = value.split('');
        newOtp[index] = val[val.length - 1];
        const result = newOtp.join('');
        onChange(result);
        if (index < length - 1 && val) {
            inputs.current[index + 1]?.focus();
        }
        if (result.length === length) {
            onComplete?.(result);
        }
    };

    const handleKeyDown = (index, e) => {
        if (e.key === 'Backspace') {
            const newOtp = value.split('');
            newOtp[index] = '';
            onChange(newOtp.join(''));
            if (index > 0) inputs.current[index - 1]?.focus();
        }
    };

    return (
        <div className={`flex gap-3 justify-center ${error ? 'animate-[shake_0.4s_ease-in-out]' : ''}`}>
            {Array.from({ length }).map((_, i) => (
                <input
                    key={i}
                    ref={(el) => (inputs.current[i] = el)}
                    type="text"
                    inputMode="numeric"
                    maxLength={1}
                    value={value[i] || ''}
                    onChange={(e) => handleChange(i, e)}
                    onKeyDown={(e) => handleKeyDown(i, e)}
                    className="otp-box"
                />
            ))}
            <style>{`@keyframes shake{0%,100%{transform:translateX(0)}20%,60%{transform:translateX(-8px)}40%,80%{transform:translateX(8px)}}`}</style>
        </div>
    );
}
