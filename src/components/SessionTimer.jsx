import React, { useState, useEffect } from 'react';
import useSessionStore from '../store/useSessionStore';

export default function SessionTimer() {
    const { sessionStartTime } = useSessionStore();
    const [elapsed, setElapsed] = useState(0);

    useEffect(() => {
        const interval = setInterval(() => {
            setElapsed(Math.floor((Date.now() - sessionStartTime) / 1000));
        }, 1000);
        return () => clearInterval(interval);
    }, [sessionStartTime]);

    const mins = Math.floor(elapsed / 60);
    const secs = elapsed % 60;

    return (
        <div className="flex items-center gap-1 px-2 py-1 rounded-lg bg-navy-50 text-navy text-xs font-mono">
            <span>⏱</span>
            <span>{String(mins).padStart(2, '0')}:{String(secs).padStart(2, '0')}</span>
        </div>
    );
}
