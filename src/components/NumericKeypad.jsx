import React from 'react';
import { Delete, Check } from 'lucide-react';

export default function NumericKeypad({ onInput, onDelete, onSubmit }) {
    const keys = ['1', '2', '3', '4', '5', '6', '7', '8', '9'];
    return (
        <div className="grid grid-cols-3 gap-3 max-w-xs mx-auto">
            {keys.map((k) => (
                <button key={k} onClick={() => onInput(k)} className="keypad-key hover:bg-navy-50 active:bg-navy-100">{k}</button>
            ))}
            <button onClick={onDelete} className="keypad-key hover:bg-red-50 active:bg-red-100 text-red-500">
                <Delete size={24} />
            </button>
            <button onClick={() => onInput('0')} className="keypad-key hover:bg-navy-50 active:bg-navy-100">0</button>
            <button onClick={onSubmit} className="keypad-key bg-success text-white hover:bg-green-700">
                <Check size={24} />
            </button>
        </div>
    );
}
